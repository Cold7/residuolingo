import type { UnitDef } from './types';

export const u6: UnitDef = {
  n: 6,
  title: 'Que parezca una célula',
  subtitle: 'Agua, iones, temperatura, presión y pH',
  color: '#00cd9c',
  lessons: [
    {
      slug: 'agua-pbc',
      title: 'Agua explícita y caja periódica',
      icon: '💧',
      cards: [
        {
          title: 'El complejo nada en agua',
          body:
            'En la célula, proteína y ADN están rodeados de agua. En la simulación se agregan **miles de moléculas de agua explícitas** (modelos como **TIP3P** u **OPC**): a menudo son la mayoría de los átomos del sistema.\n\nEl agua compite por puentes de H, apantalla cargas y puede hacer **puentes mediados por agua** entre proteína y ADN.',
        },
        {
          title: 'Condiciones periódicas (PBC)',
          body:
            'Para no simular un océano, se usa una **caja** con **condiciones de borde periódicas**: lo que sale por una cara entra por la opuesta, y la caja se "repite" en todas direcciones.\n\nAl medir distancias se usa la **imagen mínima**: la copia más cercana del otro átomo.',
          figure: 'pbc',
          analogy: 'Es el mundo de Pac-Man (un toro): sales por la derecha y apareces por la izquierda. Si tu código mide distancias sin imagen mínima, dos átomos en bordes opuestos parecerán lejos cuando en realidad están juntos.',
        },
        {
          title: 'Electrostática de largo alcance',
          body:
            'Coulomb decae lento (1/r), así que cortarlo a 10–12 Å introduce errores. Se usa **PME** (Particle Mesh Ewald): suma la parte de largo alcance en el espacio recíproco con FFT.',
          analogy: 'PME es un truco de convolución con FFT para no calcular N² pares de cargas.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Qué pasa con un átomo que sale por la cara derecha de una caja con PBC?',
          options: ['Se borra', 'Entra por la cara izquierda', 'Rebota', 'La simulación se detiene'],
          answer: 1,
          explain: 'Es como Pac-Man. Por eso al analizar hay que "envolver" o "desenvolver" coordenadas con cuidado.',
        },
        {
          type: 'tf',
          prompt: 'En una simulación de un complejo proteína–ADN, el agua suele ser la mayoría de los átomos.',
          answer: true,
          explain: 'Muy a menudo sí: el soluto puede ser una fracción minoritaria. Por eso analizar solo proteína y ADN reduce mucho el costo.',
        },
        {
          type: 'mc',
          prompt: 'Dos átomos están a 2 Å de bordes opuestos de una caja de 60 Å. Sin imagen mínima medirías ~56 Å. ¿Cuál es la distancia real?',
          options: ['~56 Å', '~4 Å', '~60 Å', '~0 Å'],
          answer: 1,
          explain: 'Con PBC, la copia más cercana está a 2 + 2 = 4 Å. Error clásico al medir distancias en trayectorias.',
        },
        {
          type: 'fill',
          prompt: 'El método estándar para la electrostática de largo alcance con PBC es ___.',
          options: ['PME', 'TIP3P', 'Verlet', 'PDB'],
          answer: 0,
          explain: 'Particle Mesh Ewald. Usa FFT para sumar la contribución de todas las copias periódicas.',
        },
        {
          type: 'match',
          prompt: 'Une cada término con su rol',
          pairs: [
            ['TIP3P / OPC', 'Modelos de molécula de agua'],
            ['PBC', 'Caja que se repite en todas direcciones'],
            ['Imagen mínima', 'Usar la copia más cercana al medir distancias'],
            ['PME', 'Electrostática de largo alcance con FFT'],
          ],
          explain: 'Cuatro piezas que aparecen en cualquier sección de métodos de MD.',
        },
        {
          type: 'tf',
          prompt: 'El RIP-MD original incluye las moléculas de agua como nodos de la red.',
          answer: false,
          explain: 'Trabaja con residuos de proteína. Los puentes mediados por agua quedan fuera, y es una limitación a mencionar.',
        },
      ],
    },
    {
      slug: 'iones',
      title: 'Iones',
      icon: '🧂',
      cards: [
        {
          title: 'Neutralizar y salar',
          body:
            'Se agregan iones por dos razones:\n- **Neutralizar** la carga total del sistema (el ADN es muy negativo, así que se agregan muchos Na⁺ o K⁺).\n- Imitar la **fuerza iónica fisiológica**, típicamente ~0,15 M de NaCl o KCl.\n\nPara ácidos nucleicos a veces se agrega **Mg²⁺**, que estabiliza estructuras y puede puentear fosfatos.',
        },
        {
          title: 'Los iones compiten',
          body:
            'Los cationes se acumulan cerca de los fosfatos del ADN y **compiten** con Arg y Lys por esos mismos sitios. Una interacción Arg–fosfato puede romperse porque un Na⁺ ocupó su lugar.\n\nPor eso la concentración y el tipo de ion influyen en la red de interacciones que vas a medir.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Por qué una simulación con ADN necesita muchos iones positivos?',
          options: [
            'Para que el ADN brille',
            'Para neutralizar la carga negativa de los fosfatos',
            'Porque el agua es positiva',
            'Para acelerar la simulación',
          ],
          answer: 1,
          explain: 'Con PME el sistema debe ser neutro (o se corrige con un fondo uniforme), y además los contraiones estabilizan el ADN.',
        },
        {
          type: 'fill',
          prompt: 'La concentración salina típica para imitar condiciones fisiológicas es ~___ M.',
          options: ['0,0015', '0,15', '1,5', '15'],
          answer: 1,
          explain: '~150 mM. La sangre y el interior celular están en ese orden.',
        },
        {
          type: 'tf',
          prompt: 'Un ion Na⁺ puede competir con una arginina por un fosfato del ADN.',
          answer: true,
          explain: 'Ambos son positivos y buscan el mismo sitio negativo. Es una de las razones por las que las interacciones proteína–ADN fluctúan en la simulación.',
        },
        {
          type: 'mc',
          prompt: '¿Qué ion divalente se usa a menudo con ácidos nucleicos?',
          options: ['Cl⁻', 'Mg²⁺', 'Na⁺', 'K⁺'],
          answer: 1,
          explain: 'Mg²⁺ (magnesio, carga +2) estabiliza estructuras de ARN y ADN.',
        },
        {
          type: 'tf',
          prompt: 'Las interacciones con iones ya se detectan en el RIP-MD original.',
          answer: false,
          explain: 'No: el RIP-MD original no incluye agua ni iones. Incluirlos podría ser trabajo futuro.',
        },
      ],
    },
    {
      slug: 'termo-ph',
      title: 'Temperatura, presión y pH',
      icon: '🌡️',
      cards: [
        {
          title: 'Termostato y barostato',
          body:
            '- **Temperatura**: un **termostato** (Langevin, Nosé–Hoover, V-rescale) mantiene ~300–310 K ajustando velocidades.\n- **Presión**: un **barostato** mantiene ~1 bar ajustando el volumen de la caja.\n\nCon ambos se simula el **ensamble NPT** (número de partículas, presión y temperatura constantes), como en un tubo de ensayo.',
          analogy: 'El termostato es un controlador de lazo cerrado (como un PID): mide la energía cinética y la corrige hacia el valor objetivo.',
        },
        {
          title: 'El pH en una simulación clásica',
          body:
            'El pH decide qué grupos tienen H: Asp y Glu sin H (−1), Lys y Arg con H (+1), y la **histidina** es ambigua (puede estar neutra en dos formas o cargada).\n\nEn MD clásica el pH **no es una variable que corre**: se fija al preparar el sistema eligiendo los **estados de protonación** (por ejemplo, con PROPKA). Hay métodos de "pH constante", pero son especiales y más caros.',
        },
        {
          title: 'Por qué importa para tu red',
          body:
            'Si una His quedó neutra, no podrá formar puentes salinos. El estado de protonación cambia los diccionarios de cargas, donores y aceptores que usa tu herramienta.\n\nLos nombres CHARMM delatan la elección: **HSD**, **HSE** (neutras) y **HSP** (cargada).',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Une cada control con lo que mantiene',
          pairs: [
            ['Termostato', 'Temperatura ~300–310 K'],
            ['Barostato', 'Presión ~1 bar'],
            ['Estados de protonación', 'pH'],
          ],
          explain: 'Temperatura y presión se controlan durante la simulación; el pH se fija al inicio.',
        },
        {
          type: 'tf',
          prompt: 'En MD clásica estándar, un Asp puede ganar o perder un protón durante la simulación.',
          answer: false,
          explain: 'Los protones no saltan: la topología es fija. Para eso existen métodos de pH constante, que no son el estándar.',
        },
        {
          type: 'mc',
          prompt: '¿Qué aminoácido tiene la protonación más ambigua a pH ~7?',
          options: ['Lisina', 'Histidina', 'Glicina', 'Aspartato'],
          answer: 1,
          explain: 'El pKa de la His (~6) está cerca del pH fisiológico. Por eso hay que decidir caso a caso (HSD, HSE o HSP en CHARMM).',
        },
        {
          type: 'fill',
          prompt: 'Simular con número de partículas, presión y temperatura constantes es el ensamble ___.',
          options: ['NVE', 'NVT', 'NPT', 'PDB'],
          answer: 2,
          explain: 'NPT imita un experimento en un tubo abierto a la atmósfera, a temperatura controlada.',
        },
        {
          type: 'mc',
          prompt: 'Ves "HSP" en el PSF. ¿Qué significa para tus reglas?',
          options: [
            'Es una histidina cargada (+1): puede formar puentes salinos',
            'Es una histidina neutra: no forma puentes salinos',
            'Es un ion',
            'Es un error de formato',
          ],
          answer: 0,
          explain: 'HSP = doblemente protonada (+1). HSD/HSE = neutras. Tu diccionario de cationes debería depender de esto.',
        },
        {
          type: 'order',
          prompt: 'Ordena: qué se decide antes y qué durante la simulación',
          items: ['Elegir estados de protonación (pH)', 'Solvatar e ionizar', 'Equilibrar con termostato y barostato', 'Producción en NPT'],
          explain: 'La protonación se fija primero, porque define la topología. Luego se arma el entorno y se controla temperatura y presión.',
        },
      ],
    },
  ],
};
