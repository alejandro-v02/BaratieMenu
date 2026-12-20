// Orden de la carta tal como lo pasó el cliente:
// Entradas, Hamburguesas, Hot Dogs, Otras Delicias, Especiales, Bebidas (Limonadas, Sodas,
// Granizados, Malteadas), Helados y cierre.
const entradas = {
  title: 'Entradas',
  char: 1,
  charPeek: true,
  charMembers: [
    {
      name: 'Luffy',
      top: 0,
      height: 33,
      messages: ['¡Quiero carne!', '¡Quiero otra hamburguesa!', '¡Voy a ser el Rey de los Piratas... y el rey del menú!'],
    },
    {
      name: 'Zoro',
      top: 33,
      height: 31,
      messages: ['Esto está bueno... ¿pero dónde está la salida?', '¿Alguien vio mi cerveza?', '¡No me perdí, la mesa se movió!'],
    },
    {
      name: 'Sanji',
      top: 64,
      height: 36,
      messages: ['¡La cocina del Baratie es mía!', '¡Aquí nadie desperdicia comida!', '¡Una dama merece lo mejor del menú!'],
    },
  ],
  noBadge: true,
  icon: 'empanada',
  quote: 'Toda gran aventura comienza con un bocado',
  items: [
    { name: 'Empanadas del Going Merry x6', price: '15.000' },
    { name: 'Nachos del Botín Pirata', price: '15.000' },
  ],
}

const hamburguesas = {
  title: 'Hamburguesas',
  photo: '/personajes/hamburguesas.webp',
  group: {
    src: '/personajes/tripulacion.webp',
    members: [
      { name: 'Luffy', left: 0, width: 15, align: 'left', messages: ['¡Quiero carne!', '¡Voy a ser el Rey de los Piratas!', '¡Sanji, tengo hambre!'] },
      { name: 'Zoro', left: 15, width: 12.5, align: 'left', messages: ['No me perdí... ¡el camino se movió!', '¿Hay sake por aquí?', 'Nada de esto me da miedo.'] },
      { name: 'Nami', left: 27.5, width: 12.5, align: 'center', messages: ['¡Eso les costará dinero!', '¡Nadie se pasa de la cuenta!', 'Las naranjas y los mapas son míos.'] },
      { name: 'Usopp', left: 40, width: 10.5, align: 'center', messages: ['¡Una vez me comí mil hamburguesas yo solo!', '¡Soy el valiente capitán Usopp!', 'Me da miedo... ¡pero no importa!'] },
      { name: 'Sanji', left: 50.5, width: 11.5, align: 'center', messages: ['¡Un cocinero cocina con amor!', 'Nadie desperdicia mi comida.', '¡Nami-swan, Robin-chwan!'] },
      { name: 'Chopper', left: 62, width: 14.5, align: 'center', messages: ['¡No me hace feliz, idiota!', '¡Soy un doctor, no una mascota!', '¡Quiero algodón de azúcar!'] },
      { name: 'Robin', left: 76.5, width: 11.5, align: 'right', messages: ['Qué plato tan interesante... fufufu.', '¿Me traen un café, por favor?', 'Me gusta este lugar.'] },
      { name: 'Franky', left: 88, width: 12, align: 'right', messages: ['¡SUUUPER!', '¡Esta carta es súper!', '¡Necesito una cola!'] },
    ],
  },
  icon: 'burger',
  quote: 'Rangos de poder',
  items: [
    { tag: 'Nivel 1', name: 'Baratie Sencilla', desc: 'Pan artesanal, 180 gr de carne, cebolla caramelizada, queso, vegetales, salsa de la casa.', price: '18.000' },
    { tag: 'Nivel 2', name: 'Nakama Doble', desc: 'Pan artesanal, 380 gr de carne, cebolla caramelizada, queso, vegetales, salsa de la casa, papa criolla', price: '26.000' },
    { tag: 'Nivel 3', name: 'Luffy Burger', desc: 'Pan artesanal, 200 gr de carne, tortilla de huevo, queso, vegetales, jamón, salsa de la casa', price: '26.000' },
    { tag: 'Nivel 4', name: 'Monkey D. Queso', desc: 'Pan artesanal, 200 gr de carne, queso gratinado, vegetales, jamón, salsa de la casa', price: '28.000' },
  ],
}

const hotdogs = {
  title: 'Hot Dogs',
  photo: '/personajes/hot-dogs.webp',
  icon: 'hotdog',
  quote: 'Cazadores Legendarios',
  items: [
    { rank: ['Luna', '1'], name: 'Kimetsu Clásico', desc: 'Pan artesanal, salchicha americana, ripio de papa, queso, cebolla caramelizada, salsa de la casa', price: '15.000' },
    { rank: ['Luna', '2'], name: 'Pilar de la Brasa', desc: 'Pan artesanal, chorizo, ripio de papa, queso gratinado, cebolla caramelizada, salsa de la casa', price: '18.000' },
    { rank: ['Luna', '3'], name: 'Especial Luna Superior', desc: 'Pan artesanal, salchicha americana, ripio de papa, huevo, cebolla caramelizada, queso gratinado, salsa de la casa', price: '22.000' },
  ],
}

const otras = {
  title: 'Otras Delicias',
  photo: '/personajes/otras-delicias.webp',
  char: 2,
  charWide: true,
  charRock: true,
  stretchFirst: 2,
  icon: 'chest',
  quote: 'Sabores de otro mundo',
  items: [
    { name: 'Picada banquete pirata', desc: 'Res, cerdo, pollo, maduro, papa a la francesa y salsa de guacamole', price: '38.000' },
    { name: 'Choripapa Rey Pirata', desc: 'Chorizo, papa a la francesa, carne desmechada, queso gratinado y salsa de la casa', price: '25.000' },
    { name: 'Papas la Gran Ruta', desc: 'Porción de papas a la francesa, carne desmechada, salchicha, huevo frito y salsa de guacamole', price: '25.000' },
  ],
}

const especiales = {
  title: 'Especiales',
  photo: '/personajes/especiales.webp',
  char: 3,
  stretchFirst: true,
  charBubble: 'top',
  charMessages: [
    '¡Itadakimasu!',
    '¡Este ramen está buenísimo!',
    '¡Tengo hambre otra vez!',
    '¿Me regalas otro tazón?',
  ],
  icon: 'gem',
  quote: 'El Botín oculto que solo verdaderos piratas se atreven a probar',
  items: [
    { name: 'Tenders Esfera Sagrada del Dragón', desc: 'Lomitos de pollo crispy acompañada de porción de papa amarilla y salsa de la casa', price: '26.000' },
    { name: 'Electro Costillas Pikachu', desc: '350 gr de costilla al horno con porción de papa a la francesa y acompañada de salsa BBQ', price: '35.000' },
    { name: 'Ramen Ichiracku', desc: 'Plato con fideos japoneses acompañado de lomo de cerdo, salsa de soya, verduras y huevo', price: '28.000' },
  ],
}

const limonadas = {
  title: 'Limonadas',
  noBadge: true,
  icon: 'lemonade',
  quote: 'La frescura del mar y los viajes piratas',
  items: [
    { name: 'Luffy', tag: 'Sandía', price: '15.000' },
    { name: 'Nami', tag: 'Mandarina', price: '15.000' },
    { name: 'Chopper', tag: 'Cereza', price: '15.000' },
    { name: 'Nico Robin', tag: 'Coco', price: '15.000' },
  ],
}

const sodas = {
  title: 'Sodas Saborizadas',
  photo: '/personajes/sodas-saborizadas.webp',
  char: 4,
  charBubble: 'top',
  charShout: true,
  stretchFirst: 2,
  charMessages: [
    '¡QUIERO UNA SODA!',
    '¡SOY UN RENO, NO UN MAPACHE!',
    '¡NO ME HAGAS FELIZ, IDIOTA!',
    '¡SOY EL DOCTOR... Y TENGO SED!',
  ],
  icon: 'soda',
  quote: 'Burbujas con el poder de una fruta del diablo',
  items: [
    { name: 'Capitán Shanks', tag: 'Fresa', price: '15.000' },
    { name: 'Sanji', tag: 'Maracuyá', price: '15.000' },
    { name: 'Zoro', tag: 'Mango biche', price: '15.000' },
    { name: 'Franky', tag: 'Blueberry', price: '15.000' },
  ],
}

const granizados = {
  title: 'Granizados',
  photo: '/personajes/granizados.webp',
  group: {
    src: '/personajes/personaje-5.webp',
    members: [
      {
        name: 'Inosuke',
        left: 0,
        width: 31,
        align: 'left',
        messages: ['¡Tráiganme comida o los reto a un duelo!', '¡Yo pedí primero!', '¡Soy el rey de la montaña... y de la carta!'],
      },
      {
        name: 'Tanjiro',
        left: 31,
        width: 25,
        align: 'center',
        messages: ['¡Gracias por la comida!', '¡Con esfuerzo todo sabe más rico!', '¡Un granizado para recuperar fuerzas!'],
      },
      {
        name: 'Nezuko',
        left: 56,
        width: 17,
        align: 'center',
        messages: ['¡Mmh! ¡Mmmh!', '¡Mmh mmh mmh!'],
      },
      {
        name: 'Zenitsu',
        left: 73,
        width: 27,
        align: 'right',
        messages: ['¡Quiero un granizado, ya!', '¡Tengo miedo... pero tengo hambre!', '¡Con esto sí me hago fuerte!'],
      },
    ],
  },
  icon: 'ice',
  quote: 'Primera postura, concentración total para tu sed',
  items: [
    { name: 'Tanjiro', tag: 'Frutos rojos', price: '15.000' },
    { name: 'Zenitsu', tag: 'Maracuyá', price: '15.000' },
    { name: 'Inosuke', tag: 'Mango biche', price: '15.000' },
    { name: 'Adicional licor', price: '+3.000' },
  ],
}

const malteadas = {
  title: 'Malteadas',
  photo: '/personajes/malteadas.webp',
  char: 6,
  charDuo: {
    obanai: { src: '/personajes/obanai.webp', messages: ['...Mitsuri.', '¡Cuidado! ¡Te vas a caer!', 'Qué torpe... pero qué tierna.'] },
    mitsuri: { src: '/personajes/mitsuri.webp', messages: ['¡Kyaa! ¡Me caigooo!', '¡Obanai-san, sálvame!', '¡Esta malteada me hizo volar!'] },
  },
  icon: 'shake',
  quote: 'Ricas y cremosas, preparadas por el gremio de cazadores',
  items: [
    { name: 'Encanto de Nezuko', tag: 'Frutos Rojos', price: '16.000' },
    { name: 'Tentación de Obanai', tag: 'Chocolate', price: '16.000' },
    { name: 'Dulce Mitsuri', tag: 'Arequipe', price: '16.000' },
  ],
}

const helados = {
  title: 'Helados',
  photo: '/personajes/helados.webp',
  icon: 'icecream',
  quote: 'Sabores para pasar el rato',
  chips: {
    label: 'Cono',
    price: '5.000',
    flavors: [
      { name: 'Chocolate', color: '#6b3a1e' },
      { name: 'Fresa', color: '#f08aa5' },
      { name: 'Maracuyá', color: '#f5c542' },
      { name: 'Brownie', color: '#4a2a17', chunks: true },
      { name: 'Veteado de mora', color: '#f3e6ff', swirl: '#7b4b9b' },
    ],
  },
}

// Cofre flotante: siempre visible abajo; al tocarlo abre el modal con lo que trae la cajita
export const mysteryBox = {
  price: '25.000',
  tagline: 'Pequeños piratas, grandes aventuras',
  hint: 'Toca cada carta para descubrir qué trae',
  messages: ['¡Cajita sorpresa!', '¿Qué traerá?', '¡Ábrela!', '¡Misterio por ฿25.000!'],
  items: [
    { icon: 'burger', name: 'Mini hamburguesa' },
    { icon: 'lemonade', name: 'Bebida' },
    { icon: 'gift', name: 'Sorpresa', secret: '¡Es un secreto!' },
    { icon: 'cards', name: 'Sobre de cartas' },
  ],
}

export const pages = [
  { id: 'p1', fx: 'ドン!', sections: [entradas, hamburguesas] },
  { id: 'p2', fx: 'ゴゴゴ', sections: [hotdogs, otras, especiales] },
  {
    id: 'p3',
    fx: 'ザブン!',
    title: 'Bebidas',
    icon: 'lemonade',
    photo: '/personajes/bebidas.webp',
    subtitle: 'El tesoro más refrescante de los siete mares',
    sections: [limonadas, sodas, granizados],
  },
  {
    id: 'p4',
    fx: 'ワクワク',
    sections: [malteadas, helados],
    footer: ['Pequeños antojos y grandes sabores', '¡La combinación perfecta para tu aventura!'],
  },
]
