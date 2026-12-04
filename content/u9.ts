import type { UnitDef } from './types';

export const u9: UnitDef = {
  n: 9,
  title: 'Comunidades y el método',
  subtitle: 'Leiden, correlaciones y por qué FOXA1 es solo un ejemplo',
  color: '#a5a5a5',
  lessons: [
    {
      slug: 'leiden',
      title: 'Comunidades: Louvain y Leiden',
      icon: '👥',
      cards: [
        {
          title: '¿Qué es una comunidad?',
          body:
            'Una **comunidad** es un grupo de nodos con muchas aristas entre sí y pocas hacia afuera. En una red de interacciones, puede ser un grupo de residuos (y nucleótidos) que se mueven y se sostienen juntos.\n\nLa **modularidad** mide qué tan buena es una partición comparándola con una red al azar con los mismos grados.',
        },
        {
          title: 'Louvain → Leiden',
          body:
            '**Louvain** optimiza la modularidad de forma rápida y codiciosa, pero puede producir comunidades **desconectadas** internamente.\n\n**Leiden** (Traag, Waltman y van Eck, 2019) agrega una fase de refinamiento que **garantiza comunidades bien conectadas** y suele encontrar mejores particiones.',
        },
        {
          title: 'Dos detalles que importan',
          body:
            '- **Resolución**: un parámetro que controla el tamaño de las comunidades (más alto = más comunidades, más chicas).\n- **Aleatoriedad**: Leiden depende de una semilla. Hay que correrlo varias veces y quedarse con un **consenso**, o reportar qué tan estable es la partición.',
          analogy: 'Como k-means: si cambias la semilla, el resultado puede cambiar. Nunca reportes una sola corrida como verdad.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Qué problema de Louvain corrige Leiden?',
          options: [
            'Que es muy lento',
            'Que puede dar comunidades internamente desconectadas',
            'Que no funciona con pesos',
            'Que necesita GPU',
          ],
          answer: 1,
          explain: 'Leiden garantiza que cada comunidad esté conectada, gracias a su fase de refinamiento.',
        },
        {
          type: 'tf',
          prompt: 'Leiden da siempre exactamente la misma partición, sin importar la semilla.',
          answer: false,
          explain: 'Es estocástico. Por eso se hacen varias corridas y se evalúa el consenso.',
        },
        {
          type: 'fill',
          prompt: 'Subir el parámetro de ___ produce más comunidades, y más pequeñas.',
          options: ['resolución', 'temperatura', 'presión', 'persistencia'],
          answer: 0,
          explain: 'Es un parámetro que hay que justificar o explorar (análisis de sensibilidad).',
        },
        {
          type: 'mc',
          prompt: 'Una "comunidad mixta" en la tesis sería…',
          options: [
            'Una comunidad solo de aguas',
            'Una comunidad que incluye residuos de la proteína y nucleótidos del ADN',
            'Una comunidad con un solo nodo',
            'Dos comunidades que se cruzan',
          ],
          answer: 1,
          explain: 'Indicaría un grupo proteína–ADN acoplado. Ojo: residuos en contacto directo tienden a caer juntos casi por construcción, así que hace falta un modelo nulo para interpretarlo.',
        },
        {
          type: 'match',
          prompt: 'Une cada concepto con su definición',
          pairs: [
            ['Modularidad', 'Calidad de una partición frente a una red al azar'],
            ['Resolución', 'Controla el tamaño de las comunidades'],
            ['Semilla', 'Fuente de aleatoriedad del algoritmo'],
            ['Consenso', 'Partición estable entre muchas corridas'],
          ],
          explain: 'Estas cuatro decisiones deben aparecer en la sección de métodos.',
        },
      ],
    },
    {
      slug: 'tiempo',
      title: 'Redes que cambian en el tiempo',
      icon: '⏱️',
      cards: [
        {
          title: '¿Una red o muchas?',
          body:
            'Opciones típicas:\n- **Red agregada**: una sola red con pesos = persistencia de cada arista.\n- **Ventanas**: una red por ventana de tiempo, comunidades por ventana, y luego **seguirlas** entre ventanas (por ejemplo, con similitud de Jaccard).\n- **Multicapa**: todas las ventanas a la vez, con enlaces entre capas.',
        },
        {
          title: 'Cuidado con las correlaciones',
          body:
            '- Las series de MD están **autocorrelacionadas**: cuadros consecutivos se parecen, y eso infla la significancia. Hay que estimar el tamaño de muestra efectivo.\n- Una serie **constante** da Pearson indefinido.\n- Con miles de pares, aparecen correlaciones altas **por azar**: hay que corregir por comparaciones múltiples.\n- Residuos cercanos se correlacionan por estar cerca: hace falta un **modelo nulo**.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Por qué la autocorrelación de una trayectoria es un problema para la estadística?',
          options: [
            'Porque borra cuadros',
            'Porque los cuadros consecutivos no son independientes y se sobreestima la significancia',
            'Porque cambia la temperatura',
            'No es un problema',
          ],
          answer: 1,
          explain: '10.000 cuadros no son 10.000 observaciones independientes. El tamaño de muestra efectivo es mucho menor.',
        },
        {
          type: 'match',
          prompt: 'Une cada enfoque temporal con su descripción',
          pairs: [
            ['Red agregada', 'Una red con pesos de persistencia'],
            ['Ventanas', 'Una red por tramo de tiempo'],
            ['Multicapa', 'Todas las ventanas con enlaces entre capas'],
          ],
          explain: 'La elección depende de la pregunta. Para ver cambios de comunidades en el tiempo, ventanas o multicapa.',
        },
        {
          type: 'tf',
          prompt: 'Si analizo 5.000 pares y uso p < 0,05 sin corregir, espero unas 250 correlaciones "significativas" por puro azar.',
          answer: true,
          explain: '5.000 × 0,05 = 250. Hay que corregir (Bonferroni, FDR) o usar permutaciones.',
        },
        {
          type: 'fill',
          prompt: 'Para saber si un resultado es más que "estar cerca", se compara contra un ___.',
          options: ['modelo nulo', 'campo de fuerza', 'termostato', 'formato DCD'],
          answer: 0,
          explain: 'Por ejemplo, permutar etiquetas o comparar con residuos de interfaz con el mismo número de contactos.',
        },
        {
          type: 'mc',
          prompt: 'Para seguir una comunidad entre dos ventanas de tiempo se puede usar…',
          options: ['La similitud de Jaccard entre conjuntos de nodos', 'El pH', 'La masa de los átomos', 'El número de cadena'],
          answer: 0,
          explain: 'Jaccard = |A ∩ B| / |A ∪ B|. Se emparejan las comunidades más parecidas entre ventanas.',
        },
      ],
    },
    {
      slug: 'metodo',
      title: 'Método general, FOXA1 como ejemplo',
      icon: '🧪',
      cards: [
        {
          title: 'El aporte es el método',
          body:
            'La tesis entrega una **herramienta general**: recibe topología + trayectoria de *cualquier* complejo con proteínas y ácidos nucleicos, y entrega redes, persistencias, correlaciones y comunidades.\n\n**FOXA1–ADN** es el **caso de estudio**: muestra que el método funciona y produce resultados interpretables.',
          analogy: 'Escribes una biblioteca y la validas con un dataset de benchmark. Nadie piensa que la biblioteca "solo sirve para ese dataset".',
        },
        {
          title: '¿Por qué FOXA1?',
          body:
            '- Tiene estructuras experimentales con ADN.\n- Su modo de unión (hélice alada) es conocido y permite comparar con la literatura.\n- Es biológicamente relevante (factor pionero; cáncer de mama y próstata).\n- Contrastes posibles: ADN específico vs no específico, o variantes mutantes.',
        },
        {
          title: 'Cómo se valida',
          body:
            '- **Pruebas unitarias** (test_oe1): cada regla, en positivo y negativo.\n- **Comparación** con herramientas existentes sobre la misma trayectoria.\n- **Robustez**: réplicas, semillas de Leiden, sensibilidad a cortes y resolución.\n- **Interpretación**: ¿los residuos destacados coinciden con lo que se sabe de la unión forkhead?',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: 'Te preguntan "¿y esto solo sirve para FOXA1?". ¿Qué respondes?',
          options: [
            '"Sí, está hecho a medida."',
            '"No: el método recibe cualquier topología + trayectoria proteína–ácido nucleico; FOXA1 es el caso de validación."',
            '"No sé."',
            '"Solo sirve para factores de transcripción."',
          ],
          answer: 1,
          explain: 'Separar método de caso de estudio es clave para defender la generalidad del aporte.',
        },
        {
          type: 'order',
          prompt: 'Ordena la validación de menor a mayor escala',
          items: ['Pruebas unitarias con 2 residuos', 'Trayectorias sintéticas cortas', 'Comparación con otras herramientas', 'Caso FOXA1 con réplicas'],
          explain: 'Primero correcto en lo chico, después robusto en lo grande.',
        },
        {
          type: 'tf',
          prompt: 'Correr Leiden una vez sobre una sola réplica es suficiente para afirmar que existe una comunidad mixta estable.',
          answer: false,
          explain: 'Hacen falta varias semillas, réplicas y un modelo nulo. Si no, la comunidad podría ser un artefacto.',
        },
        {
          type: 'match',
          prompt: 'Une cada pregunta del jurado con la idea central de la respuesta',
          pairs: [
            ['¿Por qué no cuántica?', 'Unión no covalente; factibilidad; método agnóstico'],
            ['¿Por qué FOXA1?', 'Estructuras disponibles, modo de unión conocido, relevancia'],
            ['¿Es general?', 'Recibe cualquier topología + trayectoria'],
            ['¿Cómo sabes que funciona?', 'Pruebas unitarias, comparación, réplicas'],
          ],
          explain: 'Ten estas cuatro respuestas ensayadas en voz alta.',
        },
        {
          type: 'fill',
          prompt: 'Un contraste útil para FOXA1 sería comparar ADN específico con ADN ___.',
          options: ['no específico', 'cuántico', 'periódico', 'sin agua'],
          answer: 0,
          explain: 'Si el método distingue la unión específica de la no específica, el resultado biológico gana fuerza.',
        },
        {
          type: 'mc',
          prompt: '¿Cuál es la mejor analogía para "método general vs caso de estudio"?',
          options: [
            'Un compilador y el único programa que compila',
            'Una biblioteca y el dataset de benchmark con que se valida',
            'Un servidor y su contraseña',
            'Un archivo y su extensión',
          ],
          answer: 1,
          explain: 'El benchmark demuestra que funciona; el aporte es la biblioteca.',
        },
      ],
    },
  ],
};
