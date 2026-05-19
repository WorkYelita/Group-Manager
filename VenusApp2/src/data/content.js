// src/data/content.js
// Datos base de Venus · Tributo a Mecano
// Este archivo se puede ampliar importando archivos .md o .txt desde la app

export const REMINDERS = [
  { id: 'r1',  day: 3,  hour: 18, minute: 0,  title: 'Post de presentación o novedades', type: 'Post',          color: '#ec4899' },
  { id: 'r2',  day: 7,  hour: 19, minute: 0,  title: 'Historia interactiva — encuesta o pregunta', type: 'Historia',      color: '#3b82f6' },
  { id: 'r3',  day: 10, hour: 19, minute: 30, title: 'Reel de concierto (30–60 seg)', type: 'Reel',          color: '#a855f7' },
  { id: 'r4',  day: 14, hour: 18, minute: 0,  title: 'Detrás de cámaras / ensayo', type: 'Historia',      color: '#3b82f6' },
  { id: 'r5',  day: 17, hour: 18, minute: 30, title: 'Post temático Mecano — curiosidad o aniversario', type: 'Post',          color: '#ec4899' },
  { id: 'r6',  day: 21, hour: 19, minute: 0,  title: 'Segundo Reel del mes', type: 'Reel',          color: '#a855f7' },
  { id: 'r7',  day: 24, hour: 18, minute: 0,  title: 'Anuncio del próximo concierto', type: 'Post + Historia', color: '#f59e0b' },
  { id: 'r8',  day: 28, hour: 19, minute: 0,  title: 'Resumen del mes en historias', type: 'Historia',      color: '#3b82f6' },
];

export const IDEAS = [
  {
    id: 'i1',
    type: 'Reel',
    typeColor: '#a855f7',
    title: 'Momento álgido de concierto',
    desc: 'Corta un clip de 30–60 seg con la reacción del público visible. Usa "Me cuesta tanto olvidarte" o "Hijo de la Luna" — canciones que siempre emocionan.',
    tips: ['Subtítula el nombre de la canción en el vídeo', 'Usa el audio original en baja al fondo si la ley lo permite', 'Muestra el público, no solo el escenario'],
  },
  {
    id: 'i2',
    type: 'Post',
    typeColor: '#ec4899',
    title: 'Presentación del grupo',
    desc: 'Foto de las tres en escena o posando juntas. Texto: quiénes sois, de dónde venís, por qué Mecano. Sin florituras, cercano y real.',
    tips: ['Foto en escena con iluminación de concierto', 'Texto en primera persona, como si hablarais directamente', 'Menciona que sois de Sevilla'],
  },
  {
    id: 'i3',
    type: 'Historia',
    typeColor: '#3b82f6',
    title: 'Encuesta: ¿Tu canción favorita?',
    desc: 'Usa la función de encuesta de Instagram. Opciones: "Hijo de la Luna" vs "Me cuesta tanto olvidarte". Genera interacción fácil.',
    tips: ['Publica el resultado al día siguiente', 'Usa la canción ganadora en el próximo Reel', 'Añade un gif de micrófono o música'],
  },
  {
    id: 'i4',
    type: 'Historia',
    typeColor: '#3b82f6',
    title: 'Detrás de las cámaras',
    desc: 'Ensayo, prueba de sonido o montaje del escenario. Lo imperfecto humaniza. Un clip de 15 seg preparando el micrófono vale más que mil fotos de estudio.',
    tips: ['No hace falta editar, que sea espontáneo', 'Mostrad las risas y los momentos entre vosotras', 'Texto en pantalla: "Antes del concierto..."'],
  },
  {
    id: 'i5',
    type: 'Post',
    typeColor: '#ec4899',
    title: 'Curiosidad sobre Mecano',
    desc: '¿Sabías que "Hijo de la Luna" estuvo prohibida en algunos países? Publica una curiosidad con foto de las tres. Engancha a fans nostálgicos.',
    tips: ['Formato pregunta en el pie: "¿Lo sabías?"', 'Etiquetar fans conocidos del grupo si los tenéis', 'Carrusel: curiosidad + canción relacionada'],
  },
  {
    id: 'i6',
    type: 'Reel',
    typeColor: '#a855f7',
    title: 'Comparativa: original vs Venus',
    desc: 'Parte del audio del original de Mecano y corta al vuestro en directo. Formato "antes/después" que funciona muy bien en el algoritmo.',
    tips: ['Transición en el cambio de audio', 'Elige el punto más potente de la canción', 'Texto: "El original... y nuestra versión"'],
  },
  {
    id: 'i7',
    type: 'Post',
    typeColor: '#ec4899',
    title: 'Anuncio de concierto',
    desc: 'Imagen sencilla con fecha, lugar y hora. Publicar 2 semanas antes y etiquetar el local — suelen compartirlo.',
    tips: ['Diseña con Canva, plantilla oscura y elegante', 'Etiquetar siempre el local (@nombre)', 'Añadir link en bio para más info'],
  },
  {
    id: 'i8',
    type: 'Historia',
    typeColor: '#3b82f6',
    title: 'Pregunta abierta a los seguidores',
    desc: '"¿Con qué canción de Mecano creciste?" — las respuestas en DM os dan material para el setlist y crean conexión directa.',
    tips: ['Responder a cada DM aunque sea con un emoji', 'Guarda en Destacados si el tema es recurrente', 'Usa las respuestas para el setlist del siguiente concierto'],
  },
];

export const HASHTAGS = {
  alto: [
    '#Mecano', '#TributoMecano', '#MusicaEspanola', '#PopEspanol',
    '#AnaToronja', '#MusicaEnDirecto', '#BandaTributo', '#Concierto',
  ],
  nicho: [
    '#VenusTributoMecano', '#HerosDeMecano', '#GrupoMusicalEspanol',
    '#MecanoForever', '#TributoBand', '#80sEspana',
    '#NostalgiaMusicaEspanola', '#MecanoCover',
  ],
  local: [
    '#SevillaMusica', '#OcioSevilla', '#PlanSevillaHoy',
    '#ConciertosAndalucia', '#AgendaSevillana',
  ],
};

export const TASKS = {
  urgente: [
    { id: 'u1', text: 'Crear cuenta de empresa en Instagram' },
    { id: 'u2', text: 'Escribir la bio del perfil (máx 150 caracteres)' },
    { id: 'u3', text: 'Subir foto de perfil (logo o foto en escena)' },
    { id: 'u4', text: 'Primera publicación: presentación del grupo' },
  ],
  mes: [
    { id: 'm1', text: 'Revisar y seleccionar los mejores vídeos (10–15 clips)' },
    { id: 'm2', text: 'Crear cuenta en Meta Business Suite' },
    { id: 'm3', text: 'Diseñar 3 plantillas en Canva para anuncios' },
    { id: 'm4', text: 'Publicar primer Reel con vídeo de concierto' },
    { id: 'm5', text: 'Seguir 20 cuentas afines (tributos, salas, fans)' },
    { id: 'm6', text: 'Añadir enlace de contacto en la bio' },
  ],
  rutina: [
    { id: 'ru1', text: 'Publicar 8–12 contenidos este mes' },
    { id: 'ru2', text: 'Revisar estadísticas de Instagram' },
    { id: 'ru3', text: 'Responder comentarios y DMs (primeras 2 horas)' },
    { id: 'ru4', text: 'Anunciar concierto con 2 semanas de antelación' },
    { id: 'ru5', text: 'Guardar historias de conciertos en Destacados' },
  ],
};

export const TIPS = [
  'Responde comentarios en las primeras 2 horas tras publicar — mejora mucho el alcance.',
  'Etiqueta siempre el local donde tocáis — suelen compartirlo.',
  'Los Reels con reacción del público visible funcionan mejor que los planos solos.',
  'Un vídeo de concierto puede generar: un Reel, una historia y un post.',
  'Hashtags en el primer comentario, no en el pie de foto.',
  'El contenido detrás de cámaras humaniza el grupo y fideliza seguidores.',
  'Publicad martes, miércoles o viernes entre las 18:00 y las 20:00.',
  'Guardad en Destacados cada historia de concierto.',
];
