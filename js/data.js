const productos = [

/* =========================
   BOTANAS NORMALES
========================= */

{nombre:"Sopa Azteca", categoria:"caldo", precio:35},
{nombre:"Caldo de Camarón", categoria:"caldo", precio:35},
{nombre:"Caldo de Mantarraya", categoria:"caldo", precio:35},
{nombre:"Caldo Rojo", categoria:"caldo", precio:35},

{nombre:"Tostadas de Carne Tártara (2pz)", categoria:"tostada", precio:35},
{nombre:"Tostadas de Pata (2pz)", categoria:"tostada", precio:35},
{nombre:"Tostadas Mixtas", categoria:"tostada", precio:35},
{nombre:"Tostada de Aguachile Negro", categoria:"tostada", precio:35},
{nombre:"Tostada de Ceviche Peruano", categoria:"tostada", precio:35},
{nombre:"Tostada Chicharrón de Pulpo", categoria:"tostada", precio:35},

{nombre:"Mixiote Botanero", categoria:"antojo", precio:35},
{nombre:"Volcán de Arrachera", categoria:"antojo", precio:35},
{nombre:"Jalapeños Poppers", categoria:"antojo", precio:35},
{nombre:"Jalapeños con Tocino", categoria:"antojo", precio:35},
{nombre:"Tacos de Arrachera", categoria:"antojo", precio:35},
{nombre:"Chimichanga de Arrachera", categoria:"antojo", precio:35},

/* =========================
   BOTANA ESPECIAL
========================= */

{nombre:"Mojarra Botanera Frita 250g", categoria:"especial", precio:75},
{nombre:"Mojarra Botanera Zarandeada 250g", categoria:"especial", precio:75},
{nombre:"Mojarra Botanera en Caldo 250g", categoria:"especial", precio:75},
{nombre:"Mojarra Botanera Empapelada 250g", categoria:"especial", precio:75},
{nombre:"Mojarra Botanera a la Diabla 250g", categoria:"especial", precio:75},
{nombre:"Mojarra Botanera al Mojo de Ajo 250g", categoria:"especial", precio:75},
{nombre:"Mojarra Botanera Chile Ajo 250g", categoria:"especial", precio:75},

{nombre:"Camarones Louisiana 5pz", categoria:"especial", precio:75},
{nombre:"Camarones Cucaracha 5pz", categoria:"especial", precio:75},
{nombre:"Chimichanga de Camarón", categoria:"especial", precio:75},

/* =========================
   EXTRAS
========================= */

{nombre:"Totopos Extra", categoria:"extra", precio:10},
{nombre:"1/2 Pulpo", categoria:"extra", precio:90},
{nombre:"Vaso LyS", categoria:"extra", precio:10},
{nombre:"Vaso Cubano", categoria:"extra", precio:15},
{nombre:"Vaso Clamato", categoria:"extra", precio:20},
/* =========================
   BEBIDAS
========================= */
{nombre:"Corona 355ml", categoria:"bebida", precio:29},
{nombre:"Victoria 355ml", categoria:"bebida", precio:29},
{nombre:"Cerveza cero", categoria:"bebida", precio:29},
{nombre:"Agua natural", categoria:"bebida", precio:29},
{nombre:"Clamato preparado", categoria:"bebida", precio:29},
{nombre:"Rusa", categoria:"bebida", precio:29},
{nombre:"Mezcal (2oz)", categoria:"bebida", precio:75},
{nombre:"Limonada", categoria:"bebida", precio:70},
{nombre:"Naranjada", categoria:"bebida", precio:70},
{nombre:"Coyote 355ml", categoria:"bebida", precio:29},

/* =========================
   REFRESCOS
========================= */
{nombre:"Coca Cola", categoria:"bebida", precio:29},
{nombre:"Manzanita", categoria:"bebida", precio:29},
{nombre:"Squirt", categoria:"bebida", precio:29},
{nombre:"Sangría", categoria:"bebida", precio:29},
{nombre:"Boing", categoria:"bebida", precio:29},

/* =========================
   MOJITOS
========================= */
{nombre:"Mojito Natural", categoria:"bebida", precio:99},
{nombre:"Mojito Frutos Rojos", categoria:"bebida", precio:99},
{nombre:"Mojito Maracuyá", categoria:"bebida", precio:99},
{nombre:"Mojito Vino Tinto", categoria:"bebida", precio:99},
{nombre:"Mojito Mango", categoria:"bebida", precio:99},

/* =========================
   BAR
========================= */
{nombre:"Mega 1.25lt", categoria:"bebida", precio:90},
{nombre:"Cazuela 1lt", categoria:"bebida", precio:90},
{nombre:"Coyote servido grande", categoria:"bebida", precio:90},
{nombre:"Coyote 1lt botella", categoria:"bebida", precio:140},
{nombre:"Limonada 1lt", categoria:"bebida", precio:70},
{nombre:"Rusa 1lt", categoria:"bebida", precio:70},

/* =========================
   FUERTES (COPA)
========================= */
{nombre:"Torres 10 (copa)", categoria:"bebida", precio:75},
{nombre:"Red Label (copa)", categoria:"bebida", precio:75},
{nombre:"Jose Cuervo Trad (copa)", categoria:"bebida", precio:75},
{nombre:"Bacardi Blanco (copa)", categoria:"bebida", precio:75},
{nombre:"Old Parr (copa)", categoria:"bebida", precio:110},
{nombre:"Buchanans (copa)", categoria:"bebida", precio:110},
{nombre:"Maestro Dobel (copa)", categoria:"bebida", precio:110},
{nombre:"1800 Cristalino (copa)", categoria:"bebida", precio:110},

/* =========================
   FUERTES (BOTELLA)
========================= */
{nombre:"Torres 10 (botella)", categoria:"bebida", precio:800},
{nombre:"Red Label (botella)", categoria:"bebida", precio:800},
{nombre:"Jose Cuervo Trad (botella)", categoria:"bebida", precio:800},
{nombre:"Bacardi Blanco (botella)", categoria:"bebida", precio:800},
{nombre:"Old Parr (botella)", categoria:"bebida", precio:1500},
{nombre:"Buchanans (botella)", categoria:"bebida", precio:1500},
{nombre:"Maestro Dobel (botella)", categoria:"bebida", precio:1500},
{nombre:"1800 Cristalino (botella)", categoria:"bebida", precio:1500},

/* =========================
   HAMBURGUESAS
========================= */
{nombre:"Hamburguesa Sencilla", categoria:"antojo", precio:85},
{nombre:"Hamburguesa Hawaiana", categoria:"antojo", precio:95},
{nombre:"Hamburguesa Habanero BBQ", categoria:"antojo", precio:90},
{nombre:"Hamburguesa Champiñones y Queso", categoria:"antojo", precio:100},
{nombre:"Hamburguesa Tres Quesos", categoria:"antojo", precio:110},
{nombre:"Hamburguesa Doble Carne", categoria:"antojo", precio:140},
{nombre:"Papas a la Francesa", categoria:"antojo", precio:45},
{nombre:"Papas Nuggets", categoria:"antojo", precio:90},
{nombre:"Torta de Arrachera", categoria:"antojo", precio:45},

/* =========================
   ALITAS
========================= */
{nombre:"Alitas Habanero (10pz)", categoria:"antojo", precio:135},
{nombre:"Alitas Diabla (10pz)", categoria:"antojo", precio:135},
{nombre:"Alitas Buffalo (10pz)", categoria:"antojo", precio:135},
{nombre:"Alitas Zarandeadas (10pz)", categoria:"antojo", precio:135},
{nombre:"Alitas Pimienta Limón (10pz)", categoria:"antojo", precio:135},
{nombre:"Alitas BBQ (10pz)", categoria:"antojo", precio:135},

/* =========================
   PARA COMPARTIR
========================= */
{nombre:"Jalapeño Poppers 6pz", categoria:"antojo", precio:90},
{nombre:"Tártara Medio Litro", categoria:"antojo", precio:120},
{nombre:"Pata Medio Litro", categoria:"antojo", precio:80},
{nombre:"Camarones Louisiana 12pz", categoria:"antojo", precio:210},
{nombre:"Camarones Cucuracha 12pz", categoria:"antojo", precio:210},
{nombre:"Chimichangas Mixtas", categoria:"antojo", precio:140},

/* =========================
   PROMOS
========================= */
{nombre:"Promo Mega (3 megas)", categoria:"promo", precio:249},
{nombre:"Promo Chelitas (10 cervezas)", categoria:"promo", precio:259},
{nombre:"Promo Mojitos (2 mojitos)", categoria:"promo", precio:179},
{nombre:"Promo Hamburguesa (2 hamburguesas + 2 bebidas)", categoria:"promo", precio:209},
{nombre:"Promo Alitas 1 (1 alitas + 2 bebidas)", categoria:"promo", precio:179},
{nombre:"Promo Alitas 2 (20 alitas)", categoria:"promo", precio:199},
{nombre:"Promo Mojarra (3 mojarras + 3 bebidas)", categoria:"promo", precio:270}

];