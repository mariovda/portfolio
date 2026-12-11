export function mountFractal(){
  const control = document.querySelector<HTMLInputElement>('#depth')!;
  const drawing = document.querySelector('#gasket path')!;
  const result = document.querySelector<HTMLOutputElement>('.experiment output')!;
  const format = new Intl.NumberFormat('es-ES',{maximumFractionDigits:2});
  function render() {
    const n = control.valueAsNumber;
    const paths: string[] = [];
    function subdivide(x:number,y:number,width:number,height:number,level:number) {
      if (!level) {
        paths.push(`M${x} ${y}l${-width/2} ${height}h${width}Z`);
        return;
      }
      subdivide(x,y,width/2,height/2,level-1);
      subdivide(x-width/4,y+height/2,width/2,height/2,level-1);
      subdivide(x+width/4,y+height/2,width/2,height/2,level-1);
    }
    subdivide(160,4,312,270,n);
    drawing.setAttribute('d',paths.join(''));
    result.value = `${n} ${n===1?'iteración':'iteraciones'} · ${3**n} ${n?'triángulos':'triángulo'} · ${format.format(100*(3/4)**n)} % del área inicial`;
  }
  control.disabled=false;
  control.addEventListener('input',render);
  render();
}
