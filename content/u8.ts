import type { UnitDef } from './types';

export const u8: UnitDef = {
  n: 8,
  title: 'RIP-MD',
  subtitle: 'De una trayectoria a una red de interacciones',
  color: '#ff86d0',
  lessons: [
    {
      slug: 'grafos',
      title: 'Redes de interacción de residuos',
      icon: '🕸️',
      cards: [
        {
          title: 'Una proteína como grafo',
          body:
            'En una **red de interacción de residuos** (RIN):\n- cada **nodo** es un residuo,\n- cada **arista** es una interacción entre dos residuos.\n\nAsí, preguntas biológicas ("¿qué residuos sostienen la interfaz?") se vuelven preguntas de grafos (centralidad, caminos, comunidades).',
          figure: 'grafo',
        },
        {
          title: 'Distancia vs interacciones explícitas',
          body:
            'La mayoría de las herramientas usa **un solo criterio de distancia** (por ejemplo, Cα–Cα ≤ 8 Å): rápido, pero no dice *qué tipo* de contacto hay.\n\nRIP-MD agrega **interacciones explícitas** con reglas químicas: puentes de H, puentes salinos, disulfuros, catión–π, π–π, Arg–Arg, Coulomb y van der Waals.',
        },
        {
          title: 'Multigrafo',
          body:
            'Dos residuos pueden estar unidos por **varias** interacciones a la vez (por ejemplo, un puente salino y un puente de H). Por eso la red es un **multigrafo**: varias aristas, cada una con su tipo.',
          analogy: 'En networkx sería un `MultiGraph`, con un atributo `tipo` en cada arista.',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Traduce biología a grafos',
          pairs: [
            ['Residuo', 'Nodo'],
            ['Interacción', 'Arista'],
            ['Tipo de interacción', 'Atributo de la arista'],
            ['Cuadro de la trayectoria', 'Un grafo distinto'],
          ],
          explain: 'Una trayectoria produce una secuencia de grafos: uno por cuadro.',
        },
        {
          type: 'mc',
          prompt: '¿Qué ventaja tiene RIP-MD frente a una red basada solo en distancia Cα–Cα?',
          options: [
            'Es más rápida',
            'Distingue el tipo químico de cada interacción',
            'No necesita coordenadas',
            'Funciona sin proteína',
          ],
          answer: 1,
          explain: 'Saber que un contacto es un puente salino y no un simple "están cerca" permite interpretarlo químicamente.',
        },
        {
          type: 'tf',
          prompt: 'En un multigrafo, dos nodos pueden estar conectados por más de una arista.',
          answer: true,
          explain: 'Por ejemplo, una Arg y un Glu unidos por puente salino y puente de H al mismo tiempo (prueba PP10).',
        },
        {
          type: 'fill',
          prompt: 'El criterio de contacto Cα por defecto en RIP-MD es ≤ ___ Å.',
          options: ['3', '5', '8', '20'],
          answer: 2,
          explain: '8 Å entre carbonos alfa. Las pruebas PP03 (7,9 Å) y PP04 (8,1 Å) verifican el borde.',
        },
        {
          type: 'mc',
          prompt: 'Si una trayectoria tiene 5.000 cuadros, ¿cuántos grafos construye RIP-MD?',
          options: ['1', '5.000 (uno por cuadro)', '5.000²', 'Depende del número de átomos'],
          answer: 1,
          explain: 'Un grafo por cuadro. Después se resumen: persistencia de cada arista, correlaciones, etc.',
        },
      ],
    },
    {
      slug: 'que-calcula',
      title: 'Qué calcula RIP-MD',
      icon: '🧮',
      cards: [
        {
          title: 'Persistencia',
          body:
            'La **persistencia** de una interacción es el porcentaje de cuadros en que está presente. Una arista con 95 % de persistencia es estable; una con 5 %, ocasional.',
          analogy: '`persistencia = mean(presente[t] for t in cuadros)`: el promedio de una serie binaria.',
        },
        {
          title: 'Correlaciones de conteos',
          body:
            'Para cada par de residuos se cuenta, en cada cuadro, cuántas interacciones tienen. Eso da una **serie de tiempo** por par. RIP-MD calcula la **correlación de Pearson** entre series: si dos pares ganan y pierden interacciones al mismo tiempo, están acoplados.',
        },
        {
          title: 'Lo que hizo el artículo (2018)',
          body:
            'RIP-MD se publicó en *PeerJ* (2018) como programa en Python paralelizado, plugin de **VMD** y servidor web; los resultados se visualizan en **Cytoscape**. Se probó en el cierre de la proteína MD2 y en un canal de unión gap (conexina 26).\n\n**Límites**: trabaja con proteínas; no incluye agua, iones ni ácidos nucleicos.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: 'Una interacción está presente en 30 de 120 cuadros. ¿Su persistencia?',
          options: ['30 %', '25 %', '4 %', '75 %'],
          answer: 1,
          explain: '30/120 = 0,25 → 25 %.',
        },
        {
          type: 'mc',
          prompt: 'Dos series de conteos son idénticas a lo largo de la trayectoria. ¿Su correlación de Pearson?',
          options: ['0', '+1', '−1', 'Indefinida'],
          answer: 1,
          explain: 'Idénticas (y con variación) → r = +1. En la trayectoria T02 de test_oe1, P1 y P2 son así.',
        },
        {
          type: 'mc',
          prompt: 'Una interacción está presente en TODOS los cuadros. ¿Qué pasa con su correlación de Pearson con cualquier otra?',
          options: ['Es +1', 'Es 0', 'Es indefinida (varianza cero)', 'Es −1'],
          answer: 2,
          explain: 'Pearson divide por la desviación estándar; si la serie es constante, es 0/0. Tu código tiene que manejarlo (NaN o excluir). Es P4 en T02.',
        },
        {
          type: 'tf',
          prompt: 'El RIP-MD de 2018 ya analizaba complejos proteína–ADN.',
          answer: false,
          explain: 'Estaba pensado para proteínas. Extenderlo a ácidos nucleicos es justamente el objetivo de la tesis.',
        },
        {
          type: 'match',
          prompt: 'Une cada salida con lo que significa',
          pairs: [
            ['Persistencia alta', 'Interacción estable'],
            ['Correlación +1', 'Dos pares ganan y pierden interacciones juntos'],
            ['Correlación −1', 'Cuando uno se forma, el otro se rompe'],
            ['Correlación 0', 'Sin relación lineal'],
          ],
          explain: 'Una correlación negativa puede indicar competencia: dos residuos peleando por el mismo fosfato.',
        },
        {
          type: 'fill',
          prompt: 'RIP-MD exporta las redes para visualizarlas en ___.',
          options: ['Excel', 'Cytoscape', 'Photoshop', 'GROMACS'],
          answer: 1,
          explain: 'Cytoscape es un programa clásico para visualizar redes biológicas.',
        },
      ],
    },
    {
      slug: 'tu-tesis',
      title: 'La extensión: ácidos nucleicos',
      icon: '🛠️',
      cards: [
        {
          title: 'Qué hay que agregar',
          body:
            '- **Nodos nuevos**: nucleótidos (DA, DC, DG, DT; y A, C, G, U para ARN).\n- **Diccionarios nuevos**: donores y aceptores de las bases (N6, N7, O6…), fosfatos como aniones (OP1/OP2), anillos de las bases.\n- **Pares nuevos**: proteína–ADN, ADN–ADN (pares de bases, apilamiento) y proteína–proteína entre cadenas.\n- **Identidad**: nodos identificados por (cadena o segid, número).',
        },
        {
          title: 'Por qué las pruebas chicas',
          body:
            'Cada regla nueva se prueba con **sistemas mínimos** de 2 residuos con geometría conocida: un caso positivo, uno negativo y casos de borde. Es la carpeta **test_oe1**.\n\nSi el código pasa esas pruebas, se confía en él para la trayectoria real de FOXA1.',
          analogy: 'Son tests unitarios con fixtures: `assert detecta(PP05) == {"puente_H"}` y `assert detecta(PP08) == set()`.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Qué átomos deben agregarse como aniones para puentes salinos con ADN?',
          options: ['N7 y N6', 'OP1 y OP2 del fosfato', 'C1′ y C2′', 'Los hidrógenos'],
          answer: 1,
          explain: 'El fosfato lleva la carga −1, repartida entre OP1 y OP2.',
        },
        {
          type: 'tf',
          prompt: 'Para nodos, basta con usar nombre + número de residuo (por ejemplo "GLY1").',
          answer: false,
          explain: 'Con varias cadenas, "GLY1" puede existir en la cadena A y en la B. Hay que incluir cadena o segid (pruebas C01 y C05).',
        },
        {
          type: 'match',
          prompt: 'Une cada prueba de test_oe1 con lo que verifica',
          pairs: [
            ['PP08 (dos aceptores a 2,9 Å)', 'Que no haya puente de H sin donor'],
            ['PP12 (Lys contra Asn)', 'Que no se detecten aniones solo por nombre de átomo'],
            ['NN01 (par A–T)', 'Que un par coplanar no cuente como apilamiento'],
            ['C05 (solo segid)', 'Que los nodos usen el segid si no hay cadena'],
          ],
          explain: 'Cada prueba negativa encierra un error típico de implementación.',
        },
        {
          type: 'mc',
          prompt: 'Una prueba positiva falla en tu código. ¿Qué haces primero?',
          options: [
            'Correr FOXA1 completo para ver si se arregla',
            'Revisar la regla con el archivo chico y sus valores medidos del README',
            'Cambiar el campo de fuerza',
            'Subir el corte de distancia hasta que pase',
          ],
          answer: 1,
          explain: 'Las pruebas chicas existen para depurar en un caso donde sabes la respuesta. Cambiar cortes hasta que pase es hacer trampa al test.',
        },
        {
          type: 'fill',
          prompt: 'Un buen set de pruebas tiene casos positivos, negativos y de ___.',
          options: ['borde', 'color', 'producción', 'red'],
          answer: 0,
          explain: 'Los de borde (por ejemplo, 7,9 y 8,1 Å con un corte de 8 Å) detectan errores de < vs ≤.',
        },
      ],
    },
  ],
};
