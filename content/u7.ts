import type { UnitDef } from './types';

export const u7: UnitDef = {
  n: 7,
  title: '¿Y por qué no cuántica?',
  subtitle: 'La pregunta que siempre aparece en la defensa',
  color: '#2b70c9',
  lessons: [
    {
      slug: 'costo',
      title: 'El costo de la mecánica cuántica',
      icon: '💸',
      cards: [
        {
          title: 'Qué calcula la cuántica',
          body:
            'La **mecánica cuántica** (QM) describe los **electrones** explícitamente: resuelve (aproximadamente) la ecuación de Schrödinger. Métodos como **DFT** dan energías y fuerzas muy precisas, incluyendo química: formación y ruptura de enlaces.',
        },
        {
          title: 'Pero escala muy mal',
          body:
            'El costo de DFT crece aproximadamente como **N³** con el tamaño del sistema (y métodos más precisos, peor aún). Un campo de fuerza clásico escala cerca de **N log N** (con PME).\n\nEn la práctica:\n- QM: cientos a pocos miles de átomos, durante **picosegundos**.\n- MD clásica: cientos de miles de átomos durante **microsegundos**.',
          analogy: 'Es como elegir entre un algoritmo O(N³) exacto y uno O(N log N) aproximado para una entrada de 100.000 elementos repetida mil millones de veces. No es una decisión de gusto, es de factibilidad.',
        },
        {
          title: 'Los números del caso',
          body:
            'Un complejo dominio de unión–ADN solvatado tiene fácilmente **50.000–150.000 átomos** (la mayoría, agua e iones). Una simulación útil para estadísticas de redes necesita **cientos de ns** y **réplicas**.\n\nCon QM de todo el sistema, eso no es factible hoy.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Cómo escala aproximadamente el costo de DFT con el número de átomos N?',
          options: ['N', 'N log N', 'N³', 'Constante'],
          answer: 2,
          explain: '~N³ (dependiendo de la implementación y del sistema). La MD clásica con PME escala ~N log N.',
        },
        {
          type: 'match',
          prompt: 'Une cada método con su alcance típico',
          pairs: [
            ['QM (DFT)', 'Cientos a pocos miles de átomos, picosegundos'],
            ['MD clásica', 'Cientos de miles de átomos, microsegundos'],
            ['QM/MM', 'Región pequeña cuántica dentro de un sistema clásico'],
          ],
          explain: 'QM/MM es el término medio: se usa cuando una zona pequeña tiene química (por ejemplo, el sitio activo de una enzima).',
        },
        {
          type: 'tf',
          prompt: 'Hoy es factible simular con DFT un complejo proteína–ADN solvatado de 100.000 átomos durante 1 µs.',
          answer: false,
          explain: 'Ni de cerca. Por eso la pregunta "¿por qué no cuántica?" tiene una respuesta de factibilidad, además de una de necesidad (lección siguiente).',
        },
        {
          type: 'mc',
          prompt: '¿Qué describe explícitamente la mecánica cuántica que la MD clásica no?',
          options: ['Las masas de los átomos', 'Los electrones', 'La temperatura', 'Las coordenadas'],
          answer: 1,
          explain: 'La MD clásica resume los electrones en cargas parciales fijas y parámetros de Lennard-Jones.',
        },
        {
          type: 'fill',
          prompt: 'En una simulación solvatada, la mayoría de los átomos suelen ser ___.',
          options: ['de la proteína', 'del ADN', 'agua e iones', 'hidrógenos de la proteína'],
          answer: 2,
          explain: 'Y tratar el agua con QM sería carísimo sin cambiar mucho la estadística de contactos proteína–ADN.',
        },
      ],
    },
    {
      slug: 'cuando',
      title: 'Cuándo sí y cuándo no',
      icon: '⚖️',
      cards: [
        {
          title: 'QM sí es necesaria para…',
          body:
            '- **Reacciones químicas**: romper o formar enlaces covalentes (catálisis enzimática, daño al ADN).\n- **Transferencia de carga o de electrones**.\n- Efectos de **polarización** muy fuertes o metales de transición.\n- **Parametrizar** campos de fuerza (de ahí salen muchas cargas y diedros).',
        },
        {
          title: 'QM no es necesaria para tu pregunta',
          body:
            'La unión FOXA1–ADN es **no covalente**: no se rompen ni se forman enlaces. Lo que interesa es **qué contactos aparecen, cuánto duran y cómo se correlacionan** en el tiempo.\n\nEso exige **muestreo** (mucho tiempo, réplicas), y los campos de fuerza modernos describen bien puentes de H, puentes salinos y apilamiento.',
        },
        {
          title: 'Limitaciones honestas',
          body:
            'Los campos de fuerza clásicos tienen límites conocidos: **cargas fijas** (sin polarización) y algunas interacciones, como **catión–π**, pueden quedar subestimadas. Hay campos **polarizables** (Drude, AMOEBA) más caros.\n\nReconocer esto en la defensa suma puntos.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿En cuál de estos casos SÍ hace falta mecánica cuántica?',
          options: [
            'Ver si un puente salino Arg–fosfato persiste durante 500 ns',
            'Estudiar cómo una enzima rompe un enlace del ADN',
            'Detectar comunidades de residuos en una trayectoria',
            'Medir distancias Cα–P',
          ],
          answer: 1,
          explain: 'Romper un enlace covalente es química: requiere describir electrones (QM o QM/MM).',
        },
        {
          type: 'tf',
          prompt: 'La unión de FOXA1 al ADN implica formar enlaces covalentes.',
          answer: false,
          explain: 'Es una unión no covalente: puentes de H, puentes salinos, contactos de van der Waals. Eso está dentro de lo que la MD clásica describe bien.',
        },
        {
          type: 'match',
          prompt: '¿QM o MD clásica?',
          pairs: [
            ['Reacción en un sitio activo', 'QM / QM/MM'],
            ['Persistencia de contactos en µs', 'MD clásica'],
            ['Ajustar cargas de un ligando nuevo', 'QM'],
            ['Comunidades en una red dinámica', 'MD clásica'],
          ],
          explain: 'QM para química y para parametrizar; MD clásica para muestrear dinámica conformacional.',
        },
        {
          type: 'mc',
          prompt: '¿Cuál es una limitación real de los campos de fuerza clásicos que conviene reconocer?',
          options: [
            'No pueden simular agua',
            'Usan cargas fijas, sin polarización, y pueden subestimar catión–π',
            'No pueden simular ADN',
            'No respetan la ley de Newton',
          ],
          answer: 1,
          explain: 'Mencionarla y explicar cómo afecta (o no) tus conclusiones muestra criterio.',
        },
        {
          type: 'fill',
          prompt: 'Para estadísticas de redes de interacción importa más el ___ que la precisión de cada energía.',
          options: ['muestreo', 'color', 'formato', 'compilador'],
          answer: 0,
          explain: 'Una red promedio sobre 3 ps de QM dice menos que una sobre µs de MD clásica con réplicas: el error estadístico domina.',
        },
      ],
    },
    {
      slug: 'defensa',
      title: 'Cómo responderlo en la defensa',
      icon: '🎤',
      cards: [
        {
          title: 'Una respuesta en tres capas',
          body:
            '- **Necesidad**: la unión es no covalente; no hay química que describir.\n- **Factibilidad**: el sistema tiene ~10⁵ átomos y se necesitan cientos de ns con réplicas; QM llega a ps en sistemas mucho menores.\n- **Generalidad**: el método analiza *trayectorias*, venga de donde venga la trayectoria. Si mañana alguien tiene una trayectoria QM/MM, la herramienta la procesa igual.',
        },
        {
          title: 'Bonus: trabajo futuro',
          body:
            'Si una interacción resulta clave (por ejemplo, una Arg que nunca suelta un fosfato), se podría estudiar esa zona puntual con **QM/MM** o con cálculos QM de fragmentos para validar su energía.\n\nEso convierte la pregunta en una oportunidad, sin cambiar el foco de la tesis.',
        },
      ],
      exercises: [
        {
          type: 'order',
          prompt: 'Ordena la respuesta de tres capas',
          items: [
            'Necesidad: la unión es no covalente',
            'Factibilidad: tamaño y escala de tiempo',
            'Generalidad: el método analiza cualquier trayectoria',
          ],
          explain: 'Primero si hace falta, luego si se puede, y por último que tu aporte (el método) no depende de esa elección.',
        },
        {
          type: 'mc',
          prompt: 'Te preguntan: "¿Por qué no hiciste QM en la interfaz?". ¿Cuál es la mejor respuesta corta?',
          options: [
            '"Porque es muy difícil."',
            '"Porque la interfaz es no covalente y necesito muestrear cientos de ns con réplicas; QM no es factible a esa escala. Además, el método procesa cualquier trayectoria, incluso QM/MM."',
            '"Porque la cuántica no sirve para biología."',
            '"Porque mi profesor me dijo."',
          ],
          answer: 1,
          explain: 'Combina necesidad, factibilidad y generalidad sin desmerecer la QM.',
        },
        {
          type: 'tf',
          prompt: 'Decir "la cuántica no sirve para biología" es una buena respuesta en la defensa.',
          answer: false,
          explain: 'Es falso y te deja mal parado: la QM es clave en enzimología y para parametrizar campos de fuerza. La clave es que no es necesaria ni factible para *esta* pregunta.',
        },
        {
          type: 'fill',
          prompt: 'Una forma de usar QM como trabajo futuro sería aplicar ___ solo en una interacción clave.',
          options: ['QM/MM', 'PBC', 'TIP3P', 'Leiden'],
          answer: 0,
          explain: 'QM/MM trata una región pequeña con mecánica cuántica y el resto con el campo de fuerza clásico.',
        },
        {
          type: 'mc',
          prompt: '¿Por qué el método de la tesis es "agnóstico" respecto de cómo se generó la trayectoria?',
          options: [
            'Porque no usa coordenadas',
            'Porque recibe topología + coordenadas por cuadro y aplica reglas geométricas, sin importar el motor que las produjo',
            'Porque solo funciona con FOXA1',
            'Porque usa mecánica cuántica internamente',
          ],
          answer: 1,
          explain: 'Igual que un parser no depende de qué editor escribió el archivo: la entrada es un formato, no un programa.',
        },
      ],
    },
  ],
};
