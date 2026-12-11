type Strategy = 'cooperate'|'defect'|'mirror'|'random';
function move(strategy:Strategy,previousOpponent:boolean) {
  switch(strategy) {
    case 'cooperate': return true;
    case 'defect': return false;
    case 'mirror': return previousOpponent;
    case 'random': return Math.random()<.5;
  }
}
export function simulate(a:Strategy,b:Strategy,rounds:number) {
  let prevA=true, prevB=true, scoreA=0, scoreB=0;
  return Array.from({length:rounds},(_,i)=>{
    const choiceA=move(a,prevB), choiceB=move(b,prevA);
    scoreA+=choiceA?(choiceB?3:0):(choiceB?5:1);
    scoreB+=choiceB?(choiceA?3:0):(choiceA?5:1);
    prevA=choiceA; prevB=choiceB;
    return {round:i+1,choiceA,choiceB,scoreA,scoreB};
  });
}
export function mountGame() {
  const form=document.querySelector<HTMLFormElement>('#game-form')!;
  function run() {
    const data=new FormData(form);
    const rows=simulate(data.get('A') as Strategy,data.get('B') as Strategy,Number(data.get('rounds')));
    const final=rows[rows.length-1];
    document.querySelector('#score')!.textContent=`Resultado tras ${rows.length} rondas · A: ${final.scoreA} · B: ${final.scoreB}`;
    const table=document.createElement('table');
    table.innerHTML='<caption>Evolución por ronda</caption><thead><tr><th>Ronda</th><th>A</th><th>B</th><th>Total A</th><th>Total B</th></tr></thead>';
    const body=table.createTBody();
    for(const row of rows) {
      const tr=body.insertRow();
      for(const value of [row.round,row.choiceA?'Coopera':'Traiciona',row.choiceB?'Coopera':'Traiciona',row.scoreA,row.scoreB]) tr.insertCell().textContent=String(value);
    }
    document.querySelector('#rounds')!.replaceChildren(table);
  }
  form.addEventListener('submit',e=>{e.preventDefault();run()});
  run();
}