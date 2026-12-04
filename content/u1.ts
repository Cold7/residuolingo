import type { UnitDef } from './types';

export const u1: UnitDef = {
  n: 1,
  title: 'Hola, mundo molecular',
  subtitle: 'Escalas, enlaces y para qué sirve todo esto',
  color: '#58cc02',
  lessons: [
    {
      slug: 'escalas',
      title: 'Átomos, moléculas y escalas',
      icon: '🔬',
      cards: [
        {
          title: 'Todo está hecho de átomos',
          body:
            'Una **molécula** es un grupo de átomos unidos por **enlaces covalentes**: pares de electrones compartidos. En biología casi todo se arma con pocos elementos: **C, H, O, N, P y S**.\n\nLas proteínas y el ADN son moléculas gigantes, con miles a millones de átomos.',
          analogy: 'Piensa en los átomos como tipos primitivos (int, char) y en las moléculas como structs: la estructura define qué puede hacer cada una.',
        },
        {
          title: 'Las unidades que vas a ver siempre',
          body:
            '- **Ångström (Å)** = 10⁻¹⁰ m. Un enlace C–C mide ~1,5 Å y un puente de hidrógeno ~2,8–3,0 Å entre átomos pesados.\n- **Nanómetro (nm)** = 10 Å. Una proteína típica mide unos pocos nm.\n- **Femtosegundo (fs)** = 10⁻¹⁵ s. Es el paso de tiempo de una simulación.\n- **Nanosegundo (ns)** y **microsegundo (µs)**: la duración típica de una simulación completa.',
          analogy: 'Simular 1 µs con pasos de 2 fs son 500 millones de iteraciones del bucle principal. Por eso las simulaciones corren en GPU durante días.',
        },
        {
          title: 'Covalente vs no covalente',
          body:
            'Los **enlaces covalentes** son fuertes (cientos de kJ/mol) y casi nunca se rompen a temperatura ambiente. Definen *qué* molécula es.\n\nLas **interacciones no covalentes** (puentes de hidrógeno, puentes salinos, van der Waals, apilamiento de anillos) son 10 a 100 veces más débiles. Se forman y se rompen constantemente, y deciden *cómo* se pliega una proteína y *con quién* se une.\n\nTu tesis trata de estas últimas.',
        },
      ],
      exercises: [
        {
          type: 'mc',
          prompt: '¿Cuántos ångström (Å) hay en 1 nanómetro?',
          options: ['1', '10', '100', '1000'],
          answer: 1,
          explain: '1 nm = 10⁻⁹ m y 1 Å = 10⁻¹⁰ m, así que 1 nm = 10 Å.',
        },
        {
          type: 'tf',
          prompt: 'Un puente de hidrógeno es más fuerte que un enlace covalente.',
          answer: false,
          explain: 'Es al revés. Un puente de H aporta del orden de 5–30 kJ/mol; un enlace covalente, cientos de kJ/mol. Justamente por ser débiles, las interacciones no covalentes pueden formarse y romperse durante una simulación.',
        },
        {
          type: 'match',
          prompt: 'Une cada cosa con su escala típica',
          pairs: [
            ['Enlace C–C', '~1,5 Å'],
            ['Paso de tiempo de una simulación', '~2 fs'],
            ['Simulación de producción', 'cientos de ns a µs'],
            ['Tamaño de una proteína pequeña', 'pocos nm'],
          ],
          explain: 'Estas cuatro escalas aparecen todo el tiempo. Ten en mente que el paso de tiempo es femtosegundos y la simulación completa llega a microsegundos: hay 9 órdenes de magnitud entre ambos.',
        },
        {
          type: 'fill',
          prompt: 'Las interacciones ___ deciden con quién se une una proteína, porque se forman y se rompen todo el tiempo.',
          options: ['covalentes', 'no covalentes', 'nucleares', 'magnéticas'],
          answer: 1,
          explain: 'Las no covalentes son reversibles a temperatura ambiente. Eso permite que una proteína se una a su ADN blanco y también que se suelte.',
        },
        {
          type: 'mc',
          prompt: 'Si una simulación usa pasos de 2 fs, ¿cuántos pasos necesita para cubrir 1 ns?',
          options: ['500', '5.000', '500.000', '5.000.000'],
          answer: 2,
          explain: '1 ns = 1.000.000 fs; dividido por 2 fs por paso = 500.000 pasos.',
        },
        {
          type: 'mc',
          prompt: '¿Cuál de estos elementos NO es uno de los seis principales en biomoléculas?',
          options: ['Nitrógeno (N)', 'Fósforo (P)', 'Hierro (Fe)', 'Azufre (S)'],
          answer: 2,
          explain: 'C, H, O, N, P y S forman casi toda la materia biológica. El hierro aparece en sitios puntuales (por ejemplo, en la hemoglobina), pero no es parte del esqueleto de proteínas ni de ADN.',
        },
      ],
    },
    {
      slug: 'dogma',
      title: 'El dogma central',
      icon: '🧬',
      cards: [
        {
          title: 'ADN → ARN → proteína',
          body:
            'El **ADN** guarda la información. Una parte de él (un **gen**) se copia a **ARN** (transcripción) y el ARN se traduce a **proteína** (traducción).\n\nLas proteínas hacen casi todo el trabajo de la célula: catalizan reacciones, transportan cosas, forman estructuras y regulan qué genes se encienden.',
          analogy: 'ADN = repositorio con el código fuente. ARN = una copia de trabajo de un archivo. Proteína = el programa ya ejecutándose, que es lo que realmente hace algo.',
        },
        {
          title: '¿Quién decide qué gen se copia?',
          body:
            'Los **factores de transcripción** son proteínas que se pegan a secuencias específicas del ADN y activan o reprimen genes.\n\n**FOXA1**, la proteína de la tesis, es un factor de transcripción. Para hacer su trabajo tiene que reconocer y unirse a un trozo particular de ADN. Entender *cómo* se sostiene esa unión es entender interacciones proteína–ADN.',
          analogy: 'Un factor de transcripción es como un `if` que lee una condición escrita en el propio ADN y decide si un gen se ejecuta.',
        },
      ],
      exercises: [
        {
          type: 'order',
          prompt: 'Ordena el flujo de la información',
          items: ['ADN', 'ARN', 'Proteína'],
          explain: 'Transcripción (ADN → ARN) y traducción (ARN → proteína). Es el "dogma central" de la biología molecular.',
        },
        {
          type: 'mc',
          prompt: '¿Qué hace un factor de transcripción?',
          options: [
            'Corta el ADN en pedazos',
            'Se une a secuencias específicas del ADN y regula qué genes se expresan',
            'Fabrica aminoácidos',
            'Transporta oxígeno en la sangre',
          ],
          answer: 1,
          explain: 'Los factores de transcripción "leen" el ADN uniéndose a secuencias concretas y así activan o reprimen genes. FOXA1 es uno de ellos.',
        },
        {
          type: 'tf',
          prompt: 'FOXA1 es una proteína que se une al ADN.',
          answer: true,
          explain: 'Sí. FOXA1 es un factor de transcripción de la familia forkhead; su dominio de unión al ADN es el que se estudia en la tesis.',
        },
        {
          type: 'match',
          prompt: 'Une cada molécula con su analogía informática',
          pairs: [
            ['ADN', 'Repositorio con el código fuente'],
            ['ARN mensajero', 'Copia de trabajo de un archivo'],
            ['Proteína', 'Programa en ejecución'],
            ['Factor de transcripción', 'Un if que decide qué se ejecuta'],
          ],
          explain: 'Las analogías no son perfectas, pero sirven: el ADN casi no "hace" nada por sí mismo; las proteínas son las que actúan.',
        },
        {
          type: 'fill',
          prompt: 'El paso de ARN a proteína se llama ___.',
          options: ['replicación', 'transcripción', 'traducción', 'mutación'],
          answer: 2,
          explain: 'Transcripción = ADN → ARN. Traducción = ARN → proteína (se "traduce" del idioma de 4 letras al de 20 aminoácidos).',
        },
        {
          type: 'mc',
          prompt: '¿Por qué importa estudiar cómo FOXA1 se une al ADN?',
          options: [
            'Porque de esa unión depende qué genes activa',
            'Porque FOXA1 es una molécula de ADN',
            'Porque así se fabrica el ADN',
            'No importa; es solo un ejemplo al azar',
          ],
          answer: 0,
          explain: 'Su función biológica depende de reconocer y mantenerse unido a sitios del ADN. FOXA1 además es relevante en cánceres de mama y próstata, lo que justifica estudiarlo como caso.',
        },
      ],
    },
    {
      slug: 'estructura',
      title: 'Estructura es función',
      icon: '🧩',
      cards: [
        {
          title: 'La forma 3D importa',
          body:
            'Una proteína es una cadena que se **pliega** en una forma 3D específica. Esa forma decide qué puede tocar y qué puede hacer: un cambio en un solo aminoácido puede deformarla o cambiar cómo se une al ADN.',
        },
        {
          title: 'De dónde salen las estructuras',
          body:
            'Las estructuras 3D se obtienen experimentalmente (**cristalografía de rayos X**, **criomicroscopía electrónica**, **RMN**) o se predicen (por ejemplo con AlphaFold). Se guardan en el **Protein Data Bank (PDB)** como archivos de texto con las coordenadas x, y, z de cada átomo.',
          analogy: 'Un archivo PDB es básicamente un CSV de ancho fijo: una fila por átomo con su nombre, residuo, cadena y coordenadas.',
        },
        {
          title: 'Una foto no es una película',
          body:
            'Una estructura experimental es **una foto promedio**. En la realidad, la proteína y el ADN se mueven, vibran y sus interacciones aparecen y desaparecen.\n\nLa **dinámica molecular** genera la película, y RIP-MD analiza esa película como una serie de redes de interacciones.',
        },
      ],
      exercises: [
        {
          type: 'tf',
          prompt: 'Una estructura del PDB muestra cómo se mueve una proteína en el tiempo.',
          answer: false,
          explain: 'Una estructura experimental es una foto (un promedio). Para ver el movimiento se necesita una simulación de dinámica molecular, que produce una trayectoria con muchos cuadros.',
        },
        {
          type: 'mc',
          prompt: '¿Qué contiene esencialmente un archivo PDB?',
          options: [
            'La secuencia de ADN de un organismo',
            'Coordenadas x, y, z de cada átomo, con su nombre, residuo y cadena',
            'Imágenes de microscopio',
            'La energía de cada enlace',
          ],
          answer: 1,
          explain: 'Cada línea ATOM tiene nombre de átomo, nombre y número del residuo, cadena y coordenadas en Å.',
        },
        {
          type: 'match',
          prompt: 'Une cada método con lo que entrega',
          pairs: [
            ['Cristalografía de rayos X', 'Estructura 3D experimental (una foto)'],
            ['Dinámica molecular', 'Trayectoria: muchos cuadros en el tiempo'],
            ['AlphaFold', 'Estructura 3D predicha'],
            ['RIP-MD', 'Redes de interacciones a partir de estructuras o trayectorias'],
          ],
          explain: 'RIP-MD no genera estructuras ni simulaciones: analiza lo que otros métodos producen.',
        },
        {
          type: 'fill',
          prompt: 'La forma 3D de una proteína se llama su ___ y determina su función.',
          options: ['secuencia', 'estructura', 'genoma', 'carga'],
          answer: 1,
          explain: 'Secuencia = orden de los aminoácidos (1D). Estructura = cómo se pliega en 3D. La función depende de la estructura.',
        },
        {
          type: 'mc',
          prompt: '¿Por qué no basta con mirar la estructura cristalográfica de FOXA1 unido al ADN?',
          options: [
            'Porque las estructuras cristalográficas siempre están mal',
            'Porque las interacciones cambian en el tiempo y una foto no muestra cuáles persisten',
            'Porque no existe ninguna estructura de un forkhead con ADN',
            'Porque el ADN no tiene coordenadas',
          ],
          answer: 1,
          explain: 'Una foto puede mostrar un contacto que en movimiento dura poco, o no mostrar uno que se forma seguido. La dinámica permite medir persistencia y correlaciones.',
        },
      ],
    },
  ],
};
