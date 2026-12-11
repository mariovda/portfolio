export function traverse(nodes:string[],edges:string[],start:string,algorithm:'BFS'|'DFS') {
  const seen=new Set<string>(), order:string[]=[];
  const neighbors=(n:string)=>nodes.filter(m=>edges.includes([m,n].sort().join('')));
  function visit(n:string) {
    seen.add(n);order.push(n);
    for(const next of neighbors(n)) if(!seen.has(next)) visit(next);
  }
  if(algorithm==='DFS') visit(start);
  else {
    const queue=[start];seen.add(start);
    for(let i=0;i<queue.length;i++) {
      const n=queue[i];order.push(n);
      for(const next of neighbors(n)) if(!seen.has(next)){seen.add(next);queue.push(next);}
    }
  }
  return order;
}
export function mountGraph(){
  const initial=['AB','AC','BD','CE','DE'];
  let nodes=Array.from('ABCDE'),edges=[...initial],order:string[]=[],step=0;
  const root=document.querySelector<HTMLElement>('#graph-tools')!;
  const selects=Array.from(root.querySelectorAll('select'));
  const [from,to,start]=selects;
  const message=root.querySelector('#walk')!;
  const svg=root.querySelector('svg')!;
  function choices(){
    selects.forEach((select,index)=>{
      const previous=select.value;
      select.replaceChildren(...nodes.map(n=>new Option(n,n)));
      select.value=nodes.includes(previous)?previous:nodes[index===1?1:0];
    });
  }
  function draw(){
    const coords=nodes.map((_,i)=>({x:180+133*Math.sin(2*Math.PI*i/nodes.length),y:130-96*Math.cos(2*Math.PI*i/nodes.length)}));
    const lines=edges.map(edge=>{
      const a=coords[nodes.indexOf(edge[0])],b=coords[nodes.indexOf(edge[1])];
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#88848a" stroke-width="2"/>`;
    });
    const circles=nodes.map((n,i)=>{
      const {x,y}=coords[i],visited=order.slice(0,step).includes(n);
      return `<g><circle cx="${x}" cy="${y}" r="16" stroke="#e8e6e1" fill="${visited?'#aa253d':'#242427'}"/><text x="${x}" y="${y+5}" fill="white" text-anchor="middle">${n}</text></g>`;
    });
    svg.innerHTML=[...lines,...circles].join('');
    svg.setAttribute('aria-label','Conexiones: '+(edges.join(', ')||'ninguna'));
    root.querySelector<HTMLButtonElement>('[data-action="node"]')!.disabled=nodes.length===10;
    root.querySelector<HTMLButtonElement>('[data-action="step"]')!.disabled=step>=order.length;
  }
  function clearWalk(text:string){order=[];step=0;message.textContent=text;draw();}
  root.addEventListener('click',event=>{
    const action=event.target instanceof HTMLElement && event.target.closest('button')?.dataset.action;
    if(!action)return;
    if(action==='node'){nodes.push(String.fromCharCode(65+nodes.length));choices();clearWalk('Nodo añadido.');}
    if(action==='reset'){nodes=Array.from('ABCDE');edges=[...initial];selects.forEach(s=>s.selectedIndex=-1);choices();clearWalk('Grafo inicial restablecido.');}
    if(action==='edge'){
      if(from.value===to.value){message.textContent='Selecciona dos nodos distintos.';return;}
      const edge=[from.value,to.value].sort().join('');
      const remove=edges.includes(edge);
      edges=remove?edges.filter(e=>e!==edge):[...edges,edge];
      clearWalk('Conexión '+edge+(remove?' eliminada.':' añadida.'));
    }
    if(action==='BFS'||action==='DFS'){order=traverse(nodes,edges,start.value,action);step=1;}
    if(action==='step')step=Math.min(step+1,order.length);
    if(action==='step'||action==='BFS'||action==='DFS'){
      message.textContent='Orden: '+order.join(' → ')+'. Visita actual: '+order[step-1]+' ('+step+'/'+order.length+').';draw();
    }
  });
  start.addEventListener('change',()=>clearWalk('Inicio seleccionado: '+start.value));
  choices();draw();
}