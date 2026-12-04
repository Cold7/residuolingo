import type { UnitDef } from './types';

export const u4: UnitDef = {
  n: 4,
  title: 'Interacciones',
  subtitle: 'El pegamento invisible (y cómo detectarlo)',
  color: '#ff9600',
  lessons: [
    {
      slug: 'puente-h',
      title: 'Puentes de hidrógeno',
      icon: '🤝',
      cards: [
        {
          title: 'Donor, hidrógeno y aceptor',
          body:
            'Un **puente de hidrógeno** es D–H···A:\n- **D** (donor): un átomo electronegativo (N u O) con un H unido.\n- **A** (aceptor): otro N u O con pares de electrones libres.\n\nEl H queda "compartido a medias" entre los dos.',
          figure: 'puenteH',
        },
        {
          title: 'Geometría: distancia y ángulo',
          body:
            'Se detecta con dos condiciones:\n- distancia **D–A** corta (RIP-MD usa ≤ 3,0 Å; otras herramientas, ≤ 3,5 Å),\n- ángulo **D–H···A** cercano a 180° (RIP-MD: ≥ 120°).\n\nSin el ángulo, dos átomos cerca pero mal orientados se contarían por error.',
          analogy: 'Es un predicado con dos condiciones: `dist(D,A) <= 3.0 and angle(D,H,A) >= 120`. Si olvidas una, tienes falsos positivos.',
        },
        {
          title: 'Sin H no hay puente',
          body:
            'Dos aceptores juntos (por ejemplo, dos oxígenos de carbonilo) **no** forman puente de H, aunque estén a 2,9 Å. Hace falta que uno tenga un H apuntando al otro.\n\nPor eso las simulaciones y las herramientas necesitan **hidrógenos explícitos** y diccionarios de donores y aceptores por residuo.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Cuál es un puente de H según los criterios de RIP-MD?',
          context: 'A: D–A = 2,8 Å, ángulo D–H···A = 175°\nB: D–A = 4,0 Å, ángulo 180°\nC: D–A = 2,9 Å, ángulo 90°\nD: dos aceptores a 2,9 Å, sin H',
          options: ['A', 'B', 'C', 'D'],
          answer: 0,
          explain: 'B falla por distancia (4,0 > 3,0), C por ángulo (90 < 120) y D porque no hay donor con H. Son las pruebas PP05, PP06, PP07 y PP08 de test_oe1.',
        },
        {
          type: 'tf',
          prompt: 'Para detectar puentes de H basta con saber las posiciones de los átomos pesados (sin hidrógenos).',
          answer: false,
          explain: 'Para medir el ángulo D–H···A necesitas el H. Las simulaciones ya los traen; muchas estructuras cristalográficas no, y hay que agregarlos antes de analizarlas.',
        },
        {
          type: 'match',
          prompt: '¿Donor o aceptor?',
          pairs: [
            ['NZ–H de lisina', 'Donor'],
            ['OD1 de aspartato', 'Aceptor'],
            ['N7 de adenina', 'Aceptor'],
            ['N6–H de adenina', 'Donor'],
          ],
          explain: 'N7 de purinas no tiene H: solo acepta. N6 de adenina tiene dos H: dona. Ver pruebas PN04 y PN05.',
        },
        {
          type: 'fill',
          prompt: 'El ángulo que se mide en un puente de H es ___.',
          options: ['D–A–H', 'D–H···A', 'H–D–A', 'A–H–A'],
          answer: 1,
          explain: 'El vértice está en el H: idealmente donor, H y aceptor están en línea (180°).',
        },
        {
          type: 'mc',
          prompt: 'Un puente de H típico entre N y O mide (D–A)…',
          options: ['~1 Å', '~2,8–3,0 Å', '~6 Å', '~10 Å'],
          answer: 1,
          explain: 'Alrededor de 2,8–3,0 Å entre átomos pesados; el H···A queda en ~1,8–2,0 Å.',
        },
        {
          type: 'tf',
          prompt: 'Un par G–C del ADN tiene 3 puentes de hidrógeno entre las bases.',
          answer: true,
          explain: 'N1–H···N3, N2–H···O2 y N4–H···O6. La prueba NN02 los tiene en geometría experimental (de la estructura 1BNA).',
        },
      ],
    },
    {
      slug: 'cargas',
      title: 'Cargas: puentes salinos y Coulomb',
      icon: '🧲',
      cards: [
        {
          title: 'Puente salino',
          body:
            'Un **puente salino** es una carga positiva (Arg, Lys) cerca de una negativa (Asp, Glu… o un **fosfato** del ADN). RIP-MD lo detecta por distancia entre los átomos cargados (≤ 6 Å en el artículo; muchos usan 4 Å).\n\nA menudo un puente salino es *también* un puente de H, si un H del catión apunta al anión.',
        },
        {
          title: 'Coulomb y el agua',
          body:
            'La energía entre cargas sigue la ley de **Coulomb**: proporcional a q₁·q₂/r. Pero en agua se **apantalla** mucho: el agua es muy polar y los iones disueltos se acomodan alrededor de las cargas.\n\nPor eso un puente salino expuesto al solvente puede ser débil, y uno enterrado en una interfaz, fuerte.',
        },
        {
          title: 'Lo nuevo de la tesis',
          body:
            'El RIP-MD original solo reconoce aniones de proteína (Asp, Glu). Para proteína–ADN hay que agregar **OP1/OP2 del fosfato** como aniones. El contacto Arg–fosfato es probablemente el más común en complejos proteína–ADN.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Cuál NO es un puente salino?',
          options: ['Lys NZ – Asp OD1 a 4 Å', 'Arg NH1 – Glu OE1 a 2,9 Å', 'Lys NZ – Arg NH1 a 4 Å', 'Arg NH1 – fosfato OP1 a 2,85 Å'],
          answer: 2,
          explain: 'Lys y Arg son ambos positivos: se repelen. Es la prueba PP14.',
        },
        {
          type: 'tf',
          prompt: 'En el cuadro 1 de la trayectoria T03 (Arg–fosfato a 2,85 Å, ángulo 175°) hay un puente salino y además un puente de H.',
          answer: true,
          explain: 'Cumple ambas reglas a la vez. En el cuadro 2 (3,85 Å) se pierde el puente de H pero sigue el salino.',
        },
        {
          type: 'fill',
          prompt: 'El agua y los iones ___ la interacción entre cargas.',
          options: ['amplifican', 'apantallan', 'invierten', 'no afectan'],
          answer: 1,
          explain: 'Por eso las simulaciones incluyen agua e iones explícitos: sin ellos las fuerzas electrostáticas serían irrealmente grandes.',
        },
        {
          type: 'mc',
          prompt: 'La energía de Coulomb entre dos cargas…',
          options: [
            'No depende de la distancia',
            'Disminuye con 1/r (se siente a distancias largas)',
            'Solo existe a menos de 3 Å',
            'Es siempre atractiva',
          ],
          answer: 1,
          explain: 'Decae lento (1/r), por eso es de "largo alcance" y requiere métodos especiales en simulación (PME). Es atractiva entre cargas opuestas y repulsiva entre iguales.',
        },
        {
          type: 'match',
          prompt: 'Une cada átomo con su carga a pH 7',
          pairs: [
            ['NZ de lisina', 'Positiva'],
            ['OE1/OE2 de glutamato', 'Negativa'],
            ['OP1/OP2 del ADN', 'Negativa'],
            ['OD1 de asparagina', 'Neutra'],
          ],
          explain: 'El último es la trampa de nombres: OD1 existe en Asp (cargado) y en Asn (neutra).',
        },
        {
          type: 'tf',
          prompt: 'El RIP-MD original ya detectaba puentes salinos entre arginina y fosfatos del ADN.',
          answer: false,
          explain: 'El RIP-MD de 2018 trabaja con proteínas. Incluir fosfatos como aniones es parte de la extensión de la tesis.',
        },
      ],
    },
    {
      slug: 'anillos',
      title: 'Anillos, van der Waals y compañía',
      icon: '💍',
      cards: [
        {
          title: 'π–π y catión–π',
          body:
            '- **π–π (apilamiento)**: dos anillos planos uno sobre otro (Phe, Tyr, Trp, bases del ADN). Se mide la distancia entre centroides y el ángulo entre las normales de los anillos.\n- **Catión–π**: una carga positiva (NZ de Lys, guanidinio de Arg) sobre la cara de un anillo. Se mide distancia catión–centroide y el ángulo con la normal: el catión debe estar *encima*, no al costado.',
        },
        {
          title: 'van der Waals y efecto hidrofóbico',
          body:
            '- **van der Waals**: atracción débil entre cualquier par de átomos cercanos, con repulsión fuerte si se acercan demasiado (potencial de Lennard-Jones).\n- **Efecto hidrofóbico**: los grupos apolares se juntan porque así el agua queda más "libre". No es una fuerza entre dos átomos, es un efecto del solvente.',
        },
        {
          title: 'Disulfuro: el intruso covalente',
          body:
            'Dos cisteínas pueden formar un enlace **S–S** (~2,04 Å). Es **covalente**, pero RIP-MD lo incluye porque es una conexión estructural importante entre residuos que no son vecinos en la secuencia.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: 'Lys NZ a 5,5 Å del centroide de un anillo de Phe, pero en el mismo plano del anillo. ¿Es catión–π?',
          options: ['Sí, la distancia cumple', 'No, el ángulo con la normal es 90°', 'Sí, porque Phe es aromática', 'Solo si hay agua'],
          answer: 1,
          explain: 'El catión tiene que estar sobre la cara del anillo (ángulo con la normal pequeño). En el plano, no cuenta. Es la prueba PP19.',
        },
        {
          type: 'match',
          prompt: 'Une cada interacción con lo que se mide',
          pairs: [
            ['Puente de hidrógeno', 'Distancia D–A y ángulo D–H···A'],
            ['Puente salino', 'Distancia entre átomos cargados'],
            ['Catión–π', 'Distancia catión–centroide y ángulo con la normal'],
            ['Disulfuro', 'Distancia S–S y diedro CB–SG–SG–CB'],
          ],
          explain: 'Cada regla mira cosas distintas. Una buena implementación tiene una función por regla y pruebas positivas y negativas para cada una.',
        },
        {
          type: 'tf',
          prompt: 'El puente disulfuro es una interacción no covalente.',
          answer: false,
          explain: 'Es covalente. RIP-MD lo reporta igual porque conecta residuos lejanos en la secuencia.',
        },
        {
          type: 'tf',
          prompt: 'El efecto hidrofóbico es una fuerza directa entre dos átomos, como un puente de H.',
          answer: false,
          explain: 'Es un efecto del solvente (del agua), no un par átomo–átomo. Por eso no se detecta con una regla geométrica simple.',
        },
        {
          type: 'mc',
          prompt: 'Una Tyr se apila sobre una adenina a 3,7 Å. ¿Qué necesita tu herramienta para detectarlo?',
          options: [
            'Nada, ya está en RIP-MD original',
            'Definir los anillos de las bases como aromáticos en los diccionarios',
            'Un campo de fuerza cuántico',
            'Quitar los hidrógenos',
          ],
          answer: 1,
          explain: 'RIP-MD original define anillos de Phe, Tyr, Trp. Para ADN hay que definir los anillos de A, G, C, T (y decidir si cuentan como aromáticos). Pruebas PN07 y PN09.',
        },
        {
          type: 'fill',
          prompt: 'El potencial que describe van der Waals en los campos de fuerza se llama ___.',
          options: ['Coulomb', 'Lennard-Jones', 'Morse', 'Schrödinger'],
          answer: 1,
          explain: 'Lennard-Jones: término repulsivo ∝ 1/r¹² y atractivo ∝ 1/r⁶.',
        },
      ],
    },
  ],
};
