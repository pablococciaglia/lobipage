const Areas = {
  area1: '1. ÁREA COGNITIVA/INTELECTUAL',
  area2: '2. CREATIVIDAD Y PENSAMIENTO DIVERGENTE',
  area3: '3. LENGUAJE Y COMUNICACIÓN',
  area4: '4. MOTIVACION Y PERSEVERANCIA',
  area5: '5. EMOCIONAL Y SOCIAL',
  area6: '6. METACOGNITIVAS',
  area7: '7. YENDO UN POCO MÁS ATRÁS...A LA INFANCIA',
};

export const questions = [
  // ÁREA COGNITIVA/INTELECTUAL
  {
    text: Areas.area1,
  },
  {
    id: 'question1',
    text: 'Aprendo nuevos temas más rápido que la mayoría de las personas de mi edad',
  },
  {
    id: 'question2',
    text: 'Siento curiosidad intensa por muchos temas distintos',
  },
  {
    id: 'question3',
    text: 'Suelo encontrar soluciones originales a los problemas',
  },
  {
    id: 'question4',
    text: 'Me aburro fácilmente cuando algo me resulta demasiado fácil o repetitivo',
  },
  {
    id: 'question5',
    text: 'Tengo facilidad para entender conceptos abstractos o complejos',
  },
  { id: 'question6', text: 'Tengo recuerdos desde muy temprano' },
  {
    id: 'question7',
    text: 'En algún momento evaluaron mi CI y obtuve un resultado superior a los 115 puntos',
  },
  // CREATIVIDAD Y PENSAMIENTO DIVERGENTE
  {
    text: Areas.area2,
  },
  {
    id: 'question8',
    text: 'Me gusta inventar historias, juegos o soluciones poco comunes',
  },
  {
    id: 'question9',
    text: 'Tiendo a ver conexiones entre cosas que otros no relacionan (filosofía y arte, matemáticas e historia, piezas musicales con matemáticas, biología con psicología, etc.)',
  },
  {
    id: 'question10',
    text: 'Disfruto experimentar nuevas formas de hacer las cosas',
  },
  {
    id: 'question11',
    text: 'Cuando estoy haciendo alguna actividad ligada a la creatividad (dibujar, escribir, pintar, tocar un instrumento, tejer, coser, etc.), es el único momento en que mi mente puede parar.',
  },
  // LENGUAJE Y COMUNICACIÓN
  {
    text: Areas.area3,
  },
  {
    id: 'question12',
    text: 'Tengo un vocabulario amplio o los demás lo perciben de ese modo.',
  },
  { id: 'question13', text: 'Me gusta leer o escribir por placer.' },
  {
    id: 'question14',
    text: 'Cuestiono todo, es algo que casi no puedo evitar.',
  },
  // MOTIVACION Y PERSEVERANCIA
  {
    text: Areas.area4,
  },
  {
    id: 'question15',
    text: 'Siento una fuerte necesidad de profundizar en los temas que me interesan.',
  },
  // EMOCIONAL Y SOCIAL
  {
    text: Areas.area5,
  },
  {
    id: 'question16',
    text: 'Me cuesta encontrar personas con intereses similares.',
  },
  {
    id: 'question17',
    text: 'Pienso, contra mi voluntad, que la mayoría de las personas son mediocres o no sienten pasión por lo que hacen.',
  },
  {
    id: 'question18',
    text: 'Soy mi peor villano. Me autocritico todo el tiempo. Llevo el perfeccionismo a otro nivel.',
  },
  {
    id: 'question19',
    text: 'Soy muy sensible a lo que ocurre a mi alrededor (problemas climáticos, sociales, injusticias, etc)',
  },
  {
    id: 'question20',
    text: 'Puedo tener problemas de ira, impaciencia o frustración extrema ante la "lentitud" ajena',
  },
  {
    id: 'question21',
    text: 'Me cuesta mucho entender que los demás no se hagan preguntas profundas',
  },
  // METACOGNITIVAS
  {
    text: Areas.area6,
  },
  {
    id: 'question22',
    text: 'Todo el tiempo reflexiono sobre cómo pienso o aprendo',
  },
  {
    id: 'question23',
    text: 'Busco mejorarme todo el tiempo, identificando mis errores.',
  },
  {
    id: 'question24',
    text: 'Disfruto pensando sobre ideas o dilemas complejos, incluso sin respuesta clara.',
  },
  // YENDO UN POCO MÁS ATRÁS...A LA INFANCIA
  {
    text: Areas.area7,
  },
  { id: 'question25', text: 'Aprendí a leer antes de los 4 años.' },
  {
    id: 'question26',
    text: 'Comencé a tener pensamiento elaborado y abstracto desde muy temprano (5/8 años o antes) sobre temas filosóficos, éticos o morales (la religión, las guerras, veganismo, etc).',
  },
  {
    id: 'question27',
    text: 'Buscaba hablar con adultos a la par o a su nivel.',
  },
];
export const options = [
  { label: 'Definitivamente de acuerdo', value: 5 },
  { label: 'Ligeramente de acuerdo', value: 4 },
  { label: 'Ni de acuerdo ni en desacuerdo', value: 3 },
  { label: 'Ligeramente en desacuerdo', value: 2 },
  { label: 'Definitivamente en desacuerdo', value: 1 },
];
