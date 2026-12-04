import type { UnitDef } from './types';

export const u5: UnitDef = {
  n: 5,
  title: 'Dinámica molecular',
  subtitle: 'Un motor de física para átomos',
  color: '#ff4b4b',
  lessons: [
    {
      slug: 'idea',
      title: 'La idea: Newton en un bucle',
      icon: '🔁',
      cards: [
        {
          title: 'Fuerzas → aceleraciones → posiciones',
          body:
            'La dinámica molecular (MD) trata a los átomos como esferas que se mueven según **Newton**: F = m·a.\n\nEn cada paso:\n- se calcula la **fuerza** sobre cada átomo a partir de una función de energía potencial U (F = −∇U),\n- se actualizan **velocidades y posiciones** con un integrador numérico (por ejemplo, **velocity Verlet**),\n- se avanza un paso de tiempo **Δt ≈ 2 fs**.',
          figure: 'loopMD',
          analogy: 'Es el game loop de un motor de física: `while t < T: f = forces(x); v += f/m*dt; x += v*dt`. La diferencia es que hay 100.000 "objetos" y millones de iteraciones.',
        },
        {
          title: '¿Por qué un paso tan chico?',
          body:
            'El paso de tiempo lo fija el movimiento más rápido del sistema: la vibración de enlaces con **hidrógeno** (~10 fs de período). Para integrar bien hay que tomar varios pasos por oscilación.\n\nCon restricciones en los enlaces con H (algoritmos SHAKE/LINCS) se puede usar 2 fs; sin ellas, ~1 fs.',
        },
        {
          title: 'La salida: una trayectoria',
          body:
            'Cada cierto número de pasos (por ejemplo, cada 10–100 ps) se guarda un **cuadro** (frame): las coordenadas de todos los átomos. El archivo resultante (DCD, XTC, NetCDF…) es la **trayectoria**.\n\nPara RIP-MD, cada cuadro es una red de interacciones.',
          analogy: 'Una trayectoria es un tensor de forma [n_cuadros × n_átomos × 3]. Como un video, pero cada "píxel" es un átomo con x, y, z.',
        },
      ],
      exercises: [
        {
          type: 'order',
          prompt: 'Ordena lo que pasa en un paso de dinámica molecular',
          items: ['Calcular fuerzas a partir de la energía potencial', 'Actualizar velocidades', 'Actualizar posiciones', 'Avanzar el tiempo Δt'],
          explain: 'Ese bucle se repite millones de veces. Cada tantos pasos se guarda un cuadro de la trayectoria.',
        },
        {
          type: 'mc',
          prompt: '¿Qué limita el paso de tiempo a ~1–2 fs?',
          options: [
            'La velocidad de la GPU',
            'Las vibraciones más rápidas: enlaces con hidrógeno',
            'El tamaño de la caja de agua',
            'La temperatura',
          ],
          answer: 1,
          explain: 'Si el paso es más largo que una fracción de la oscilación más rápida, el integrador se vuelve inestable y la simulación "explota".',
        },
        {
          type: 'tf',
          prompt: 'Se guarda un cuadro de la trayectoria en cada paso de tiempo.',
          answer: false,
          explain: 'Sería un archivo gigantesco. Se guarda cada miles de pasos (por ejemplo, cada 10–100 ps).',
        },
        {
          type: 'mc',
          prompt: 'Una trayectoria de 1.000 cuadros de un sistema de 50.000 átomos es un arreglo de forma…',
          options: ['[1000 × 3]', '[50000 × 3]', '[1000 × 50000 × 3]', '[1000 × 50000]'],
          answer: 2,
          explain: 'Cuadros × átomos × coordenadas. Por eso conviene seleccionar solo los átomos que interesan antes de analizar.',
        },
        {
          type: 'fill',
          prompt: 'La fuerza sobre cada átomo es menos el ___ de la energía potencial.',
          options: ['gradiente', 'logaritmo', 'cuadrado', 'promedio'],
          answer: 0,
          explain: 'F = −∇U: los átomos se mueven "cuesta abajo" en la superficie de energía.',
        },
        {
          type: 'match',
          prompt: 'Une cada concepto de MD con su analogía',
          pairs: [
            ['Integrador (Verlet)', 'Método numérico del game loop'],
            ['Paso de tiempo Δt', 'Duración de un tick'],
            ['Cuadro de trayectoria', 'Frame de un video'],
            ['Energía potencial U', 'Función de costo que define las fuerzas'],
          ],
          explain: 'Las analogías ayudan, pero recuerda: en MD el "costo" no se minimiza solamente; con temperatura, el sistema explora estados.',
        },
      ],
    },
    {
      slug: 'campo-fuerza',
      title: 'El campo de fuerza',
      icon: '⚙️',
      cards: [
        {
          title: 'Una suma de términos simples',
          body:
            'El **campo de fuerza** es la función U(x). Tiene dos grupos:\n- **Enlazantes**: enlaces (resortes), ángulos y diedros (torsiones).\n- **No enlazantes**: **Lennard-Jones** (van der Waals) y **Coulomb** entre cargas parciales fijas en cada átomo.\n\nLos puentes de H y puentes salinos *no son términos aparte*: emergen de Coulomb + Lennard-Jones.',
        },
        {
          title: 'Parámetros y topología',
          body:
            'Cada átomo tiene un **tipo** con parámetros (carga, radio, profundidad del pozo de LJ…) ajustados contra cálculos cuánticos y datos experimentales.\n\nFamilias conocidas: **CHARMM** (CHARMM36m para proteínas, CHARMM36 para ácidos nucleicos) y **AMBER** (ff14SB/ff19SB; OL15/OL21 o bsc1 para ADN). La **topología** (archivo PSF en CHARMM/NAMD) dice qué átomos están enlazados y qué parámetros usa cada uno.',
          analogy: 'El campo de fuerza es un archivo de configuración enorme con hiperparámetros ajustados. La topología es el grafo de enlaces covalentes.',
        },
        {
          title: 'Lo que NO puede hacer',
          body:
            'Como los enlaces son resortes y las cargas son fijas, un campo de fuerza clásico **no puede romper ni formar enlaces covalentes** ni describir transferencia de electrones. Para eso se necesita mecánica cuántica (unidad 7).',
        },
      ],
      exercises: [
        {
          type: 'match',
          prompt: 'Clasifica cada término del campo de fuerza',
          pairs: [
            ['Resorte entre dos átomos enlazados', 'Enlazante'],
            ['Torsión (diedro)', 'Enlazante'],
            ['Lennard-Jones', 'No enlazante'],
            ['Coulomb', 'No enlazante'],
          ],
          explain: 'Los términos no enlazantes se calculan entre todos los pares cercanos: es la parte más cara del cálculo.',
        },
        {
          type: 'tf',
          prompt: 'El campo de fuerza tiene un término especial para puentes de hidrógeno.',
          answer: false,
          explain: 'En CHARMM y AMBER modernos, los puentes de H surgen de la electrostática y Lennard-Jones. RIP-MD los detecta después con reglas geométricas.',
        },
        {
          type: 'mc',
          prompt: '¿Qué contiene el archivo PSF?',
          options: [
            'Las coordenadas de cada cuadro',
            'La topología: enlaces, tipos de átomo, cargas y masas',
            'El resultado de RIP-MD',
            'La secuencia del genoma',
          ],
          answer: 1,
          explain: 'PSF = topología; DCD = coordenadas por cuadro. Juntos describen la simulación completa.',
        },
        {
          type: 'mc',
          prompt: '¿Qué cosa NO puede describir un campo de fuerza clásico estándar?',
          options: [
            'Un puente salino que se forma y se rompe',
            'La flexibilidad de una cadena lateral',
            'La ruptura de un enlace covalente',
            'El apilamiento de bases',
          ],
          answer: 2,
          explain: 'Los enlaces son resortes que nunca se cortan. Para química (reacciones) se usa mecánica cuántica o QM/MM.',
        },
        {
          type: 'fill',
          prompt: 'Para ADN con AMBER se usan correcciones como OL15 o ___.',
          options: ['bsc1', 'TIP3P', 'PME', 'SHAKE'],
          answer: 0,
          explain: 'bsc1 y OL15/OL21 corrigen los diedros del esqueleto del ADN. TIP3P es un modelo de agua, PME un método electrostático y SHAKE un algoritmo de restricciones.',
        },
        {
          type: 'tf',
          prompt: 'Las cargas parciales de los átomos cambian durante una simulación clásica estándar.',
          answer: false,
          explain: 'Son fijas (salvo en campos de fuerza polarizables, como Drude o AMOEBA, que son más caros). Es una de las limitaciones conocidas.',
        },
      ],
    },
    {
      slug: 'protocolo',
      title: 'La receta de una simulación',
      icon: '📋',
      cards: [
        {
          title: 'Pasos típicos',
          body:
            '- **Preparar**: estructura inicial, protonación, topología.\n- **Solvatar**: caja de agua + iones.\n- **Minimizar**: quitar choques (sin moverse en el tiempo).\n- **Equilibrar**: calentar a la temperatura objetivo y ajustar densidad, con restricciones suaves sobre la proteína.\n- **Producción**: la simulación "de verdad", de la que se analizan los cuadros.',
        },
        {
          title: 'Muestreo y réplicas',
          body:
            'Una sola trayectoria puede quedarse atrapada en un estado. Por eso se corren **réplicas** independientes (distintas velocidades iniciales) y se comparan.\n\nLas simulaciones típicas de un complejo proteína–ADN van de cientos de ns a varios µs por réplica.',
          analogy: 'Como correr un algoritmo estocástico con varias semillas: un solo resultado no basta para decir que algo es robusto.',
        },
      ],
      exercises: [
        {
          type: 'order',
          prompt: 'Ordena el protocolo de una simulación',
          items: ['Preparar estructura y topología', 'Solvatar y agregar iones', 'Minimizar energía', 'Equilibrar (calentar y ajustar)', 'Producción'],
          explain: 'Solo se analiza la producción; los cuadros de equilibrio se descartan.',
        },
        {
          type: 'mc',
          prompt: '¿Para qué sirve la minimización?',
          options: [
            'Para simular más rápido',
            'Para eliminar choques entre átomos antes de empezar a moverse',
            'Para agregar agua',
            'Para calcular puentes de H',
          ],
          answer: 1,
          explain: 'Si dos átomos quedan demasiado juntos al armar el sistema, las fuerzas enormes harían explotar la simulación.',
        },
        {
          type: 'tf',
          prompt: 'Una sola trayectoria larga siempre basta para sacar conclusiones robustas.',
          answer: false,
          explain: 'Las réplicas permiten ver si un resultado (por ejemplo, una comunidad de residuos) se repite o fue casualidad de una trayectoria.',
        },
        {
          type: 'fill',
          prompt: 'Correr réplicas con distintas velocidades iniciales es como correr un algoritmo con distintas ___.',
          options: ['semillas', 'bibliotecas', 'licencias', 'interfaces'],
          answer: 0,
          explain: 'Distintas semillas aleatorias, mismo modelo: si el resultado se repite, es más confiable.',
        },
        {
          type: 'mc',
          prompt: '¿Qué parte de la simulación se analiza con RIP-MD?',
          options: ['La minimización', 'El calentamiento', 'La producción', 'Todas por igual'],
          answer: 2,
          explain: 'El equilibrio todavía tiene el sistema acomodándose; analizarlo contaminaría las estadísticas.',
        },
      ],
    },
  ],
};
