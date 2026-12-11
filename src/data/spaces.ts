import resources from '../../RECURSOS.json';

const ids = ['sobre-mi', 'formacion', 'proyectos', 'laboratorio', 'contacto'];
const descriptions = [
  'Salón con ajedrez, manta carmín y ventanal arqueado.',
  'Biblioteca de doble altura con escalera y mesa de estudio.',
  'Despacho con pantallas, pizarra y mesa de planificación.',
  'Mesa de laboratorio con un péndulo, un grafo y un cubo fractal.',
  'Mirador al atardecer con árbol carmín y escritorio de piedra.',
];

export const spaces = resources.filter(item => item.tipo === 'miniatura').map((thumb, index) => {
  const room = resources.find(item => item.apartado === thumb.apartado && item.tipo === 'interior')!;
  return {
    id: ids[index], name: thumb.apartado, alt: descriptions[index],
    thumb, room, number: String(index + 1).padStart(2, '0'),
  };
});

export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^public\//, '');
