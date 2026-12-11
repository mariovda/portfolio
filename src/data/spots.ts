export interface Spot { x:number; y:number; label:string; target:string }
export const spots: Record<string, Spot[]> = {
  'sobre-mi': [
    {x:12,y:59,label:'Tocadiscos · Música',target:'musica'},
    {x:42,y:40,label:'Cuadros · Padova',target:'padova'},
    {x:75,y:67,label:'Ajedrez · Estrategia',target:'estrategia'},
    {x:19,y:34,label:'Libros · Curiosidad',target:'curiosidad'},
    {x:80,y:49,label:'Portátil · Tecnología',target:'tecnologia'},
  ],
  formacion: [
    {x:31,y:30,label:'Estantería · Áreas académicas',target:'areas'},
    {x:64,y:67,label:'Mesa · Trayectoria',target:'trayectoria'},
  ],
  proyectos: [
    {x:28,y:47,label:'Monitores · Calculadora distribuida',target:'calculadora'},
    {x:78,y:61,label:'Planificación · Inside My Mind',target:'portfolio'},
  ],
  laboratorio: [
    {x:61,y:56,label:'Cubo fractal · Sierpiński',target:'fractal'},
    {x:41,y:55,label:'Grafo · Recorridos',target:'grafos'},
    {x:48,y:67,label:'Cuaderno · Teoría de juegos',target:'juego'},
  ],
};
