import type { UnitDef } from './types';

export const u2: UnitDef = {
  n: 2,
  title: 'Aminoácidos',
  subtitle: 'El alfabeto de 20 letras de las proteínas',
  color: '#1cb0f6',
  lessons: [
    {
      slug: 'anatomia',
      title: 'Anatomía de un aminoácido',
      icon: '🦴',
      cards: [
        {
          title: 'Esqueleto + cadena lateral',
          body:
            'Todos los aminoácidos comparten un **esqueleto** (backbone): un nitrógeno **N**, un carbono central **Cα** (carbono alfa) y un carbono **C** unido a un oxígeno **O**.\n\nLo que los diferencia es la **cadena lateral** (grupo R), colgada del Cα. Hay 20 cadenas laterales distintas, y eso da 20 aminoácidos.',
          figure: 'aminoacido',
        },
        {
          title: 'Enlace peptídico y residuos',
          body:
            'Los aminoácidos se unen en fila: el C de uno con el N del siguiente (**enlace peptídico**, covalente). Al unirse, cada aminoácido pierde una molécula de agua; lo que queda se llama **residuo**.\n\nPor eso en RIP-MD los nodos del grafo se llaman *residuos*, no aminoácidos.',
          analogy: 'Una proteína es un string sobre un alfabeto de 20 letras: MKTAYIAK... Cada carácter es un residuo, con un índice (número de residuo) y pertenece a una cadena.',
        },
        {
          title: 'Dirección: N → C',
          body:
            'La cadena tiene dirección: empieza en el **extremo N** (amino) y termina en el **extremo C** (carboxilo). Los residuos se numeran en ese sentido.\n\nLos aminoácidos tienen código de 3 letras (ARG, LYS, ASP) y de 1 letra (R, K, D).',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Qué átomo del esqueleto usa RIP-MD para el "contacto Cα"?',
          options: ['El nitrógeno N', 'El carbono alfa Cα', 'El oxígeno O', 'El átomo más lejano de la cadena lateral'],
          answer: 1,
          explain: 'El Cα es el carbono central del que cuelga la cadena lateral. Medir distancias Cα–Cα es la forma más simple (y gruesa) de decir que dos residuos están cerca.',
        },
        {
          type: 'tf',
          prompt: 'Lo que diferencia a un aminoácido de otro es su esqueleto (backbone).',
          answer: false,
          explain: 'El esqueleto (N, Cα, C, O) es igual en los 20. Lo que cambia es la cadena lateral (grupo R).',
        },
        {
          type: 'fill',
          prompt: 'Un aminoácido ya incorporado en una proteína se llama ___.',
          options: ['residuo', 'nucleótido', 'ion', 'átomo'],
          answer: 0,
          explain: 'Residuo, porque es "lo que queda" tras formar el enlace peptídico (se libera agua).',
        },
        {
          type: 'match',
          prompt: 'Une código de 3 letras con el de 1 letra',
          pairs: [
            ['ARG (arginina)', 'R'],
            ['LYS (lisina)', 'K'],
            ['ASP (aspartato)', 'D'],
            ['GLU (glutamato)', 'E'],
          ],
          explain: 'Los de 1 letra no siempre son la inicial (K para lisina, D para aspartato, E para glutamato) porque varias empiezan igual.',
        },
        {
          type: 'order',
          prompt: 'Ordena los átomos del esqueleto de un residuo, del extremo N al C',
          items: ['N', 'Cα', 'C', 'O'],
          explain: 'N–Cα–C(=O): el nitrógeno amino, el carbono alfa y el carbono carbonílico con su oxígeno. El C se une al N del residuo siguiente.',
        },
        {
          type: 'mc',
          prompt: 'Si piensas una proteína como un string, ¿qué es el "alfabeto"?',
          options: ['4 bases', '20 aminoácidos', '6 elementos químicos', '2 hebras'],
          answer: 1,
          explain: 'El alfabeto de proteínas tiene 20 letras (aminoácidos). El del ADN tiene 4 (A, T, G, C).',
        },
      ],
    },
    {
      slug: 'clases',
      title: 'Tipos de cadenas laterales',
      icon: '⚡',
      cards: [
        {
          title: 'Cargados (a pH 7)',
          body:
            '- **Positivos**: lisina (**Lys**, K) y arginina (**Arg**, R). La histidina (His, H) puede estarlo o no según su entorno.\n- **Negativos**: aspartato (**Asp**, D) y glutamato (**Glu**, E).\n\nSon los que forman **puentes salinos**. Arg y Lys son los grandes protagonistas en la unión a ADN, porque el ADN está cargado negativamente.',
        },
        {
          title: 'Polares, hidrofóbicos y aromáticos',
          body:
            '- **Polares sin carga** (Ser, Thr, Asn, Gln): hacen puentes de hidrógeno.\n- **Hidrofóbicos** (Ala, Val, Leu, Ile, Met): "odian" el agua y tienden a quedar dentro de la proteína.\n- **Aromáticos** (Phe, Tyr, Trp): tienen anillos planos; participan en apilamiento π–π y catión–π.\n- **Especiales**: Gly (sin cadena lateral), Pro (rígida), Cys (puede formar puentes disulfuro).',
        },
        {
          title: 'Por qué te importa',
          body:
            'Las reglas de RIP-MD dependen del **tipo de residuo**, no solo de la distancia. Un puente salino necesita un residuo positivo y uno negativo; un catión–π necesita un anillo aromático y un catión.\n\nPor eso en test_oe1 hay pruebas como "Lys contra **Asn**": Asn tiene un oxígeno llamado OD1 igual que Asp, pero no está cargada.',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Clasifica cada aminoácido',
          pairs: [
            ['Lisina (Lys)', 'Positivo'],
            ['Aspartato (Asp)', 'Negativo'],
            ['Fenilalanina (Phe)', 'Aromático'],
            ['Leucina (Leu)', 'Hidrofóbico'],
            ['Serina (Ser)', 'Polar sin carga'],
          ],
          explain: 'Memoriza al menos los cargados (K, R positivos; D, E negativos) y los aromáticos (F, Y, W): son los que más aparecen en las reglas de interacción.',
        },
        {
          type: 'mc',
          prompt: '¿Qué par puede formar un puente salino?',
          options: ['Lys y Asp', 'Lys y Arg', 'Asn y Gln', 'Phe y Leu'],
          answer: 0,
          explain: 'Puente salino = carga positiva + carga negativa cercanas. Lys (+) y Asp (−). Lys y Arg son ambos positivos: se repelen.',
        },
        {
          type: 'tf',
          prompt: 'La asparagina (Asn) está cargada negativamente a pH 7, igual que el aspartato (Asp).',
          answer: false,
          explain: 'Asn tiene una amida (neutra), Asp tiene un carboxilato (−1). Sus átomos se llaman parecido (OD1), por eso una regla que mire solo el nombre del átomo se equivoca. Es exactamente lo que prueba PP12 en test_oe1.',
        },
        {
          type: 'mc',
          prompt: '¿Por qué Arg y Lys aparecen tanto en proteínas que se unen al ADN?',
          options: [
            'Porque son aromáticas',
            'Porque son positivas y el esqueleto del ADN es negativo (fosfatos)',
            'Porque son las más pequeñas',
            'Porque forman puentes disulfuro con el ADN',
          ],
          answer: 1,
          explain: 'Cada fosfato del ADN lleva una carga −1. Las cadenas laterales de Arg y Lys (+1) los atraen con fuerza.',
        },
        {
          type: 'fill',
          prompt: 'Los aminoácidos con anillos planos (Phe, Tyr, Trp) se llaman ___.',
          options: ['hidrofóbicos', 'aromáticos', 'ácidos', 'básicos'],
          answer: 1,
          explain: 'Aromáticos: sus anillos tienen electrones π deslocalizados, lo que permite apilamiento π–π e interacciones catión–π.',
        },
        {
          type: 'mc',
          prompt: '¿Qué aminoácido puede formar un puente disulfuro?',
          options: ['Glicina', 'Cisteína', 'Prolina', 'Serina'],
          answer: 1,
          explain: 'Dos cisteínas unen sus azufres (S–S). Ojo: el disulfuro es un enlace covalente, aunque RIP-MD lo incluye en sus redes.',
        },
      ],
    },
    {
      slug: 'pdb',
      title: 'Niveles de estructura y el formato PDB',
      icon: '📄',
      cards: [
        {
          title: 'Cuatro niveles',
          body:
            '- **Primaria**: la secuencia (el string).\n- **Secundaria**: patrones locales como **hélices α** y **láminas β**, sostenidos por puentes de H del esqueleto.\n- **Terciaria**: el plegamiento 3D completo de una cadena.\n- **Cuaternaria**: varias cadenas juntas (por ejemplo, un dímero).',
        },
        {
          title: 'Leer una línea ATOM',
          body:
            '```\nATOM     42  NZ  LYS A  27      12.104  -3.551   8.220  1.00  0.00      PROA N\n```\n- `NZ`: nombre del átomo (el nitrógeno de la punta de la lisina)\n- `LYS`: residuo\n- `A`: cadena\n- `27`: número de residuo\n- tres números: x, y, z en Å\n- `PROA`: **segid** (segmento), que usan CHARMM y VMD',
          analogy: 'La "clave primaria" de un residuo no es el número solo: es (cadena o segid, número). Dos cadenas pueden tener un residuo 27 cada una.',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Une cada nivel con su descripción',
          pairs: [
            ['Primaria', 'Secuencia de residuos'],
            ['Secundaria', 'Hélices α y láminas β'],
            ['Terciaria', 'Plegamiento 3D de una cadena'],
            ['Cuaternaria', 'Varias cadenas ensambladas'],
          ],
          explain: 'Las interacciones no covalentes sostienen los niveles 2, 3 y 4.',
        },
        {
          type: 'mc',
          prompt: 'En la línea ATOM de la tarjeta, ¿qué significa "A"?',
          context: 'ATOM     42  NZ  LYS A  27      12.104  -3.551   8.220',
          options: ['El elemento químico', 'La cadena', 'El tipo de interacción', 'Un átomo de argón'],
          answer: 1,
          explain: 'La columna 22 del formato PDB es el identificador de cadena.',
        },
        {
          type: 'tf',
          prompt: 'Para identificar un residuo de forma única basta con su número.',
          answer: false,
          explain: 'En un complejo con varias cadenas (proteína + dos hebras de ADN) el número se repite. Hay que usar (cadena o segid, número). La prueba C01 de test_oe1 existe justo para esto.',
        },
        {
          type: 'mc',
          prompt: 'Un archivo de VMD trae la columna de cadena vacía. ¿Dónde está la identidad de cada molécula?',
          options: ['En el segid (columnas 73–76)', 'En el número de átomo', 'En el factor B', 'No existe; hay que adivinar'],
          answer: 0,
          explain: 'CHARMM y VMD usan el segid (PROA, DNA1...). Si la herramienta solo mira la cadena, fundirá residuos distintos. Ver prueba C05.',
        },
        {
          type: 'fill',
          prompt: 'Una hélice α es un ejemplo de estructura ___.',
          options: ['primaria', 'secundaria', 'terciaria', 'cuaternaria'],
          answer: 1,
          explain: 'Secundaria: patrón local que se repite, sostenido por puentes de H entre grupos del esqueleto.',
        },
        {
          type: 'mc',
          prompt: '¿En qué unidades vienen las coordenadas x, y, z de un PDB?',
          options: ['Nanómetros', 'Ångström', 'Metros', 'Píxeles'],
          answer: 1,
          explain: 'PDB usa Å. Cuidado: GROMACS usa nm internamente, así que al cambiar de formato hay que convertir.',
        },
      ],
    },
  ],
};
