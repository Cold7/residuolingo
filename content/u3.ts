import type { UnitDef } from './types';

export const u3: UnitDef = {
  n: 3,
  title: 'Ácidos nucleicos',
  subtitle: 'El ADN, su forma y las proteínas que lo leen',
  color: '#ce82ff',
  lessons: [
    {
      slug: 'nucleotidos',
      title: 'Nucleótidos',
      icon: '🧱',
      cards: [
        {
          title: 'Tres piezas',
          body:
            'Cada **nucleótido** tiene:\n- un **fosfato** (con carga −1 dentro de la cadena),\n- un **azúcar** (desoxirribosa en ADN, ribosa en ARN),\n- una **base**: adenina (**A**), guanina (**G**), citosina (**C**) y timina (**T**). En ARN, la T se reemplaza por uracilo (**U**).',
          figure: 'nucleotido',
        },
        {
          title: 'Purinas y pirimidinas',
          body:
            '- **Purinas** (A, G): dos anillos fusionados (uno de 6 y uno de 5 átomos).\n- **Pirimidinas** (C, T, U): un anillo de 6.\n\nLas bases son planas y tienen anillos con electrones deslocalizados: pueden **apilarse** entre sí y con anillos aromáticos de proteínas.',
        },
        {
          title: 'Un esqueleto con carga',
          body:
            'Los nucleótidos se unen por enlaces **fosfodiéster** (el O3′ de uno con el P del siguiente). El resultado es un esqueleto azúcar–fosfato con **una carga negativa por nucleótido**.\n\nEsto explica por qué el ADN atrae iones positivos y residuos como Arg y Lys.',
          analogy: 'Si una proteína es un string de 20 letras, el ADN es un string de 4 letras con un "puntero" cargado entre cada carácter.',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Une cada pieza del nucleótido con su característica',
          pairs: [
            ['Fosfato', 'Carga negativa'],
            ['Desoxirribosa', 'Azúcar del ADN'],
            ['Base', 'Lleva la información (A, T, G, C)'],
          ],
          explain: 'El fosfato y el azúcar forman el esqueleto; la base es la "letra".',
        },
        {
          type: 'mc',
          prompt: '¿Qué base del ADN se reemplaza por uracilo en el ARN?',
          options: ['Adenina', 'Guanina', 'Citosina', 'Timina'],
          answer: 3,
          explain: 'T (timina) en ADN, U (uracilo) en ARN.',
        },
        {
          type: 'tf',
          prompt: 'El esqueleto del ADN es eléctricamente neutro.',
          answer: false,
          explain: 'Cada fosfato aporta −1. Un ADN de 20 pares de bases tiene unas 38–40 cargas negativas.',
        },
        {
          type: 'mc',
          prompt: '¿Cuáles son purinas?',
          options: ['A y G', 'C y T', 'A y T', 'G y C'],
          answer: 0,
          explain: 'Purinas = A y G (dos anillos). Pirimidinas = C, T y U (un anillo).',
        },
        {
          type: 'fill',
          prompt: 'Los átomos del fosfato que reciben la carga se llaman ___ en el formato PDB actual.',
          options: ['OD1 y OD2', 'OP1 y OP2', 'OE1 y OE2', 'NZ'],
          answer: 1,
          explain: 'OP1/OP2 en PDB v3 (en CHARMM antiguos: O1P/O2P). Son los aniones en la regla nueva "Arg/Lys–fosfato".',
        },
        {
          type: 'tf',
          prompt: 'Las bases nitrogenadas tienen anillos planos que pueden apilarse.',
          answer: true,
          explain: 'El apilamiento de bases estabiliza la doble hélice y permite interacciones π–π o catión–π con residuos de proteínas.',
        },
      ],
    },
    {
      slug: 'doble-helice',
      title: 'La doble hélice',
      icon: '🌀',
      cards: [
        {
          title: 'Pares de Watson–Crick',
          body:
            'Dos hebras se enfrentan y sus bases se aparean:\n- **A–T** con **2** puentes de hidrógeno\n- **G–C** con **3** puentes de hidrógeno\n\nLas hebras son **antiparalelas**: una va 5′→3′ y la otra 3′→5′.',
        },
        {
          title: 'Surcos mayor y menor',
          body:
            'La hélice B (la forma más común) da una vuelta cada ~10,5 pares de bases, con ~3,4 Å entre pares apilados. Al enrollarse deja dos surcos:\n- **Surco mayor**: ancho, expone más átomos de las bases. Ahí muchas proteínas "leen" la secuencia.\n- **Surco menor**: angosto; su forma y su carga también se reconocen.',
        },
        {
          title: 'Trampa para tu código',
          body:
            'En un par A–T, los anillos de las dos bases quedan **coplanares**, a unos 5–6 Å entre centroides. Una regla π–π que solo mire distancia de centroides los marcará como "apilados", y no lo están: están **lado a lado**.\n\nEsto está en las pruebas NN01 y NN02 de test_oe1.',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Une cada par con su número de puentes de H',
          pairs: [
            ['A–T', '2'],
            ['G–C', '3'],
          ],
          explain: 'Por eso el ADN rico en G–C es algo más estable.',
        },
        {
          type: 'mc',
          prompt: '¿Qué significa que las hebras sean antiparalelas?',
          options: [
            'Que no se tocan',
            'Que corren en direcciones opuestas (5′→3′ y 3′→5′)',
            'Que tienen bases distintas',
            'Que una es ADN y la otra ARN',
          ],
          answer: 1,
          explain: 'Cada hebra tiene dirección (como la N→C de las proteínas) y en la doble hélice apuntan en sentidos opuestos.',
        },
        {
          type: 'fill',
          prompt: 'Muchas proteínas leen la secuencia de bases por el surco ___, porque expone más átomos.',
          options: ['menor', 'mayor', 'central', 'externo'],
          answer: 1,
          explain: 'Surco mayor: más ancho y con más donores/aceptores de puentes de H distinguibles entre pares de bases.',
        },
        {
          type: 'tf',
          prompt: 'Dos bases que forman un par Watson–Crick están apiladas una sobre otra.',
          answer: false,
          explain: 'Están en el mismo plano, lado a lado. El apilamiento ocurre entre pares consecutivos (uno arriba del otro, ~3,4 Å).',
        },
        {
          type: 'mc',
          prompt: 'Tu regla π–π marca un par A–T como apilamiento. ¿Qué criterio falta?',
          options: [
            'Un corte de distancia más grande',
            'Exigir separación a lo largo de la normal del anillo (que uno esté encima del otro)',
            'Contar los hidrógenos',
            'Nada, está bien',
          ],
          answer: 1,
          explain: 'Dos anillos coplanares lado a lado pueden tener centroides cerca y normales paralelas. Hay que pedir que el desplazamiento sea principalmente vertical (a lo largo de la normal), no lateral.',
        },
        {
          type: 'mc',
          prompt: '¿Cuánto avanza la hélice B por cada par de bases?',
          options: ['~0,34 Å', '~3,4 Å', '~34 Å', '~10,5 Å'],
          answer: 1,
          explain: '~3,4 Å por par; ~10,5 pares por vuelta, así que una vuelta mide ~36 Å.',
        },
      ],
    },
    {
      slug: 'lectores',
      title: 'Proteínas que leen ADN: FOXA1',
      icon: '🔎',
      cards: [
        {
          title: 'Cómo reconoce una proteína su secuencia',
          body:
            '- **Lectura de bases**: puentes de H entre cadenas laterales y los bordes de las bases en el surco mayor (por ejemplo, Asn con N7 de adenina, Arg con O6/N7 de guanina).\n- **Lectura de forma**: el ancho del surco menor y la geometría local del ADN.\n- **Contactos con el esqueleto**: Arg y Lys con fosfatos. Dan mucha estabilidad, pero poca especificidad.',
        },
        {
          title: 'FOXA1',
          body:
            'FOXA1 pertenece a la familia **forkhead** (FOX). Su dominio de unión al ADN es una **hélice alada** (winged helix): una hélice de reconocimiento entra en el surco mayor y las "alas" contactan el surco menor y el esqueleto.\n\nEs un **factor pionero**: puede unirse a ADN empaquetado en cromatina y abrirle paso a otros factores. Tiene relevancia en cáncer de mama y próstata.',
        },
        {
          title: 'Lo que se pregunta la tesis',
          body:
            'Durante una simulación del complejo FOXA1–ADN, ¿qué interacciones se mantienen, cuáles se correlacionan entre sí y qué residuos y nucleótidos forman grupos (comunidades) que se mueven juntos?\n\nFOXA1 es el **caso de estudio**. La herramienta debe servir para *cualquier* complejo proteína–ácido nucleico.',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Une cada modo de reconocimiento con su ejemplo',
          pairs: [
            ['Lectura de bases', 'Asn con N7 de una adenina en el surco mayor'],
            ['Contacto con el esqueleto', 'Arg con un fosfato'],
            ['Lectura de forma', 'Reconocer un surco menor más angosto'],
          ],
          explain: 'Los contactos con fosfatos estabilizan; los contactos con bases dan especificidad de secuencia.',
        },
        {
          type: 'mc',
          prompt: '¿Qué tipo de dominio usa FOXA1 para unirse al ADN?',
          options: ['Dedo de zinc', 'Hélice alada (forkhead)', 'Cremallera de leucina', 'Barril β'],
          answer: 1,
          explain: 'Forkhead = winged helix: hélice de reconocimiento en el surco mayor y alas que tocan surco menor y esqueleto.',
        },
        {
          type: 'tf',
          prompt: 'Un contacto Arg–fosfato da mucha especificidad de secuencia.',
          answer: false,
          explain: 'Los fosfatos son iguales en todos los nucleótidos, así que ese contacto estabiliza la unión pero no distingue la secuencia. La especificidad viene de contactos con las bases (y de la forma).',
        },
        {
          type: 'mc',
          prompt: '¿Qué significa que FOXA1 sea un "factor pionero"?',
          options: [
            'Que fue el primero en descubrirse',
            'Que puede unirse a ADN compactado en cromatina y abrirle paso a otros factores',
            'Que solo existe en embriones',
            'Que se une al ARN',
          ],
          answer: 1,
          explain: 'Los factores pioneros acceden a ADN envuelto en nucleosomas, algo que la mayoría de los factores no puede.',
        },
        {
          type: 'fill',
          prompt: 'En la tesis, FOXA1 es el ___ y la herramienta debe funcionar para cualquier complejo proteína–ácido nucleico.',
          options: ['objetivo final', 'caso de estudio', 'campo de fuerza', 'solvente'],
          answer: 1,
          explain: 'Como un dataset de benchmark: demuestra que el método sirve y da resultados interpretables, pero el aporte es el método.',
        },
        {
          type: 'mc',
          prompt: '¿Qué tipo de interacción esperas entre una Asn y la N7 de una adenina?',
          options: ['Puente salino', 'Puente de hidrógeno', 'Disulfuro', 'Apilamiento π–π'],
          answer: 1,
          explain: 'N7 es un aceptor de puentes de H y la amida de Asn (ND2–H) es donora. Ninguna de las dos tiene carga. Ver prueba PN04.',
        },
      ],
    },
  ],
};
