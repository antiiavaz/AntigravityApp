export const exercises = [
    {
        id: 'squat',
        name: 'Sentadilla con Barra (Barbell Squat)',
        category: 'Piernas',
        difficulty: 'Avanzado',
        description: 'El rey de los ejercicios de pierna. Un movimiento compuesto que trabaja cuádriceps, isquiotibiales y glúteos mientras activa el core para la estabilidad.',
        instructions: '1. Colócate la barra sobre los trapecios y separa los pies a la anchura de los hombros. 2. Inspira profundo y baja las caderas hacia atrás y abajo (como sentándote). 3. Baja hasta romper el paralelo (cadera bajo rodillas). 4. Empuja el suelo explosivamente para volver a subir.',
        muscles: {
            primary: ['Cuádriceps', 'Glúteo Mayor'],
            secondary: ['Isquiotibiales', 'Erectores Espinales', 'Aductores', 'Abdominales/Core']
        },
        phases: {
            eccentric: 'Baja las caderas hacia atrás y abajo, manteniendo el pecho erguido y la espalda neutra. Las rodillas siguen la dirección de los dedos de los pies.',
            concentric: 'Empuja con la planta del pie para extender caderas y rodillas, volviendo a la posición inicial.',
            keyPositions: ['Arriba: Caderas y rodillas extendidas', 'Abajo: Profundidad válida (pliegue de la cadera por debajo de la rodilla)']
        },
        keyPoints: [
            'Mantén el pecho arriba y la espalda recta.',
            'Empuja las rodillas hacia afuera para evitar que colapsen.',
            'Aprieta el core antes de cada repetición.',
            'Mantén la barra vertical sobre la mitad del pie.'
        ],
        commonErrors: [
            'Valgo de rodilla (rodillas hacia adentro)',
            'Butt wink (flexión lumbar al final)',
            'Levantar los talones del suelo',
            'Sentadilla "Buenos días" (caderas suben más rápido que el pecho)'
        ],
        imageUrl: '/images/squat-schema.png'
    },
    {
        id: 'bench-press',
        name: 'Press de Banca (Bench Press)',
        category: 'Pecho',
        difficulty: 'Intermedio',
        description: 'Ejercicio fundamental de empuje para el tren superior, enfocado en pecho, hombros y tríceps.',
        instructions: '1. Túmbate en el banco con los ojos bajo la barra. 2. Agarra la barra algo más ancho que los hombros. 3. Saca la barra y bájala controlada hasta tocar el esternón. 4. Empuja explosivamente hacia arriba hasta estirar los brazos.',
        muscles: {
            primary: ['Pectoral Mayor', 'Deltoides Anterior'],
            secondary: ['Tríceps Braquial', 'Serrato Anterior']
        },
        phases: {
            eccentric: 'Baja la barra controlado hacia la parte baja del pecho/esternón, codos a ~45-75 grados.',
            concentric: 'Presiona la barra hacia arriba y ligeramente hacia atrás, hacia la altura de los ojos.',
            keyPositions: ['Arriba: Brazos extendidos, escápulas retraídas', 'Abajo: Barra tocando el pecho']
        },
        keyPoints: [
            'Retrae las escápulas (junta los omóplatos).',
            'Mantén los pies firmes en el suelo.',
            'Mantén un ligero arco en la espalda baja.',
            'Muñecas neutras, alineando las articulaciones.'
        ],
        commonErrors: [
            'Abrir los codos demasiado (90 grados)',
            'Rebotar la barra en el pecho',
            'Levantar las caderas del banco',
            'Adelantar los hombros en la parte superior'
        ],
        imageUrl: '/images/bench-schema.png'
    },
    {
        id: 'deadlift',
        name: 'Peso Muerto (Deadlift)',
        category: 'Espalda/Piernas',
        difficulty: 'Avanzado',
        description: 'Constructor de fuerza total, enfocado en la cadena posterior.',
        instructions: '1. Pies bajo la barra (anchura caderas). 2. Agarra la barra por fuera de las piernas. 3. Baja caderas hasta que espinillas toquen barra. 4. Saca pecho y tira levantando el peso pegado a las piernas hasta quedar erguido.',
        muscles: {
            primary: ['Erectores Espinales', 'Glúteo Mayor', 'Isquiotibiales'],
            secondary: ['Cuádriceps', 'Dorsal Ancho', 'Trapecio', 'Antebrazos']
        },
        phases: {
            eccentric: 'Baja la barra flexionando primero la cadera, y luego las rodillas una vez que la barra las pasa.',
            concentric: 'Empuja el suelo, extendiendo caderas y rodillas simultáneamente. Bloquea la cadera arriba.',
            keyPositions: ['Inicio: Barra sobre mitad del pie, espinillas tocando barra', 'Bloqueo: Caderas extendidas, hombros atrás']
        },
        keyPoints: [
            'Mantén la barra pegada al cuerpo en todo momento.',
            'Activa los dorsales (protege las axilas).',
            'Columna neutra - no arquees la espalda.',
            'El tirón comienza con un empuje de piernas.'
        ],
        commonErrors: [
            'Redondear la espalda baja (gato)',
            'Apoyar la barra en los muslos (hitching)',
            'Empezar con la cadera demasiado baja (sentadilla)',
            'Hiperextender la espalda arriba'
        ],
        imageUrl: '/images/deadlift-schema.png'
    },
    {
        id: 'pull-up',
        name: 'Dominadas (Pull-Up)',
        category: 'Espalda',
        difficulty: 'Intermedio',
        description: 'El ejercicio definitivo de peso corporal para la espalda. Desarrolla la amplitud dorsal y la fuerza de agarre.',
        instructions: '1. Cuélgate de la barra con agarre prono a una anchura superior a los hombros. 2. Deprime las escápulas (hombros abajo). 3. Tira del pecho hacia la barra flexionando codos. 4. Baja controladamente hasta estirar brazos.',
        muscles: {
            primary: ['Dorsal Ancho', 'Redondo Mayor'],
            secondary: ['Bíceps', 'Trapecio Inferior', 'Romboides']
        },
        phases: {
            eccentric: 'Baja el cuerpo de forma controlada hasta que los brazos est&eacute;n completamente extendidos.',
            concentric: 'Tira de los codos hacia abajo y atrás para elevar el cuerpo hasta que la barbilla supere la barra.',
            keyPositions: ['Abajo: Brazos rectos (Dead hang)', 'Arriba: Pecho a la barra (idealmente)']
        },
        keyPoints: [
            'Inicia el movimiento bajando los hombros (depresión escapular).',
            'No uses inercia (kipping) si buscas hipertrofia/fuerza estricta.',
            'Mantén el core apretado para evitar balanceos.',
            'Rango de movimiento completo en cada repetición.'
        ],
        commonErrors: [
            'No estirar los brazos al bajar',
            'Impulsarse con las piernas',
            'Encoger los hombros hacia las orejas',
            'Adelantar la cabeza para pasar la barra'
        ],
        imageUrl: '/images/pullup-schema.png'
    },
    {
        id: 'overhead-press',
        name: 'Press Militar (Overhead Press)',
        category: 'Hombros',
        difficulty: 'Intermedio',
        description: 'Empuje vertical estricto. Fundamental para hombros fuertes y estabilidad del core.',
        instructions: '1. Barra sobre clavículas, agarre cerrado. 2. Codos apuntando al frente, no a los lados. 3. Empuja la barra verticalmente pasando cerca de la cara (aparta la cabeza). 4. Bloquea codos arriba y mete la cabeza bajo la barra.',
        muscles: {
            primary: ['Deltoides Anterior', 'Deltoides Medio'],
            secondary: ['Tríceps', 'Pectoral Superior', 'Serrato Anterior']
        },
        phases: {
            eccentric: 'Baja la barra controlado hacia la clavícula, manteniendo los codos ligeramente por delante de la barra.',
            concentric: 'Empuja la barra verticalmente, apartando la cabeza ligeramente hacia atrás al pasar por la cara.',
            keyPositions: ['Inicio: Barra en hombros/clavícula', 'Bloqueo: Barra sobre la cabeza, brazos extendidos']
        },
        keyPoints: [
            'Contrae glúteos y abdomen para no arquear la espalda.',
            'La barra debe viajar en línea recta vertical.',
            'Al bloquear arriba, la cabeza se asoma "por la ventana" de los brazos.',
            'No uses impulso de las piernas (eso sería Push Press).'
        ],
        commonErrors: [
            'Arquear excesivamente la espalda baja',
            'Empujar la barra hacia adelante en lugar de hacia arriba',
            'Doblar las muñecas hacia atrás',
            'No bloquear los codos al final'
        ],
        imageUrl: '/images/ohp-schema.png'
    },
    {
        id: 'dumbbell-row',
        name: 'Remo con Mancuerna (Dumbbell Row)',
        category: 'Espalda',
        difficulty: 'Principiante',
        description: 'Excelente para corregir desequilibrios y ganar grosor en la espalda.',
        instructions: '1. Apoya rodilla y mano contraria en banco. 2. Espalda plana, brazo colgando. 3. Tira del codo hacia la cadera/bolsillo. 4. Baja estirando el dorsal.',
        muscles: {
            primary: ['Dorsal Ancho', 'Romboides', 'Trapecio'],
            secondary: ['Bíceps', 'Deltoides Posterior']
        },
        phases: {
            eccentric: 'Deja bajar la mancuerna estirando el dorsal, manteniendo la espalda plana.',
            concentric: 'Trae la mancuerna hacia la cadera (como guardándola en el bolsillo), apretando la espalda.',
            keyPositions: ['Abajo: Brazo estirado, hombro relajado', 'Arriba: Codo sobrepasando el torso']
        },
        keyPoints: [
            'Mantén la espalda paralela al suelo o ligeramente inclinada.',
            'No rotes el torso al subir el peso.',
            'Piensa en tirar con el codo, no con la mano.',
            'Apoya la mano y rodilla contraria en un banco para estabilidad.'
        ],
        commonErrors: [
            'Usar demasiado impulso de torso',
            'Llevar la mancuerna al pecho en lugar de a la cadera',
            'Redondear la espalda',
            'Rango de movimiento corto'
        ],
        imageUrl: '/images/row-schema.png'
    },
    {
        id: 'lunge',
        name: 'Zancada (Lunge)',
        category: 'Piernas',
        difficulty: 'Principiante',
        description: 'Ejercicio unilateral fantástico para piernas y glúteos, mejora el equilibrio y la coordinación.',
        instructions: '1. De pie, da un paso largo hacia adelante. 2. Baja las caderas hasta que ambas rodillas formen 90 grados. 3. La rodilla trasera casi toca el suelo. 4. Empuja con fuerza para volver a la posición inicial.',
        muscles: {
            primary: ['Cuádriceps', 'Glúteo Mayor'],
            secondary: ['Isquiotibiales', 'Pantorrillas', 'Aductores']
        },
        phases: {
            eccentric: 'Da un paso y baja las caderas hasta que ambas rodillas estén a ~90 grados.',
            concentric: 'Empuja con el talón delantero para volver a la posición inicial (o avanzar en zancada caminando).',
            keyPositions: ['Inicio: De pie', 'Fondo: Rodilla trasera casi tocando el suelo']
        },
        keyPoints: [
            'Mantén el torso erguido.',
            'La rodilla delantera no debe tambalearse hacia adentro.',
            'Paso suficientemente largo para mantener el equilibrio.',
            'Controla la bajada, no golpees la rodilla contra el suelo.'
        ],
        commonErrors: [
            'Dar pasos muy cortos (rodilla sobrepasa mucho la punta)',
            'Dar pasos en "cuerda floja" (pies alineados en lugar de ancho de caderas)',
            'Inclinar el torso hacia adelante',
            'Levantar el talón delantero'
        ],
        imageUrl: '/images/lunge-schema.png'
    },
    {
        id: 'plank',
        name: 'Plancha Abdominal (Plank)',
        category: 'Core',
        difficulty: 'Principiante',
        description: 'Clásico isométrico para la estabilidad del núcleo (core) y salud de la espalda.',
        instructions: '1. Apoya antebrazos y puntas de los pies. 2. Cuerpo recto como una tabla. 3. Aprieta glúteos y abdomen fuertemente. 4. Mantén la posición el tiempo indicado.',
        muscles: {
            primary: ['Recto Abdominal', 'Transverso del Abdomen'],
            secondary: ['Hombros', 'Cuádriceps', 'Glúteos']
        },
        phases: {
            eccentric: 'N/A (Isométrico)',
            concentric: 'N/A (Isométrico)',
            keyPositions: ['Posición única: Cuerpo en línea recta desde cabeza a talones']
        },
        keyPoints: [
            'Codos debajo de los hombros.',
            'Aprieta glúteos y cuádriceps fuerte.',
            'Empuja el suelo con los antebrazos (protacción escapular).',
            'No dejes caer la cadera ni la subas tipo pirámide.'
        ],
        commonErrors: [
            'Arquear la espalda baja (hiperextensión lumbar)',
            'Mirar hacia adelante (tensa el cuello)',
            'Aguantar la respiración',
            'Dejar caer la cabeza'
        ],
        imageUrl: '/images/plank-schema.png'
    },
    {
        id: 'push-up',
        name: 'Flexiones (Push-Up)',
        category: 'Pecho',
        difficulty: 'Principiante',
        description: 'Ejercicio de empuje horizontal con peso corporal, esencial para el desarrollo de pecho y tríceps.',
        instructions: '1. Manos bajo los hombros, cuerpo en plancha. 2. Baja doblando codos 45 grados hasta tocar pecho con suelo. 3. Sube empujando hasta estirar brazos.',
        muscles: {
            primary: ['Pectoral Mayor', 'Tríceps'],
            secondary: ['Deltoides Anterior', 'Core']
        },
        phases: {
            eccentric: 'Baja el cuerpo controlado hasta que el pecho casi toque el suelo, manteniendo los codos a 45 grados.',
            concentric: 'Empuja el suelo para extender los codos y volver a la posición inicial.',
            keyPositions: ['Arriba: Brazos extendidos, cuerpo recto', 'Abajo: Pecho cerca del suelo']
        },
        keyPoints: [
            'Cuerpo en línea recta (como una plancha en movimiento).',
            'No abras los codos 90 grados (forma de T), mantenlos en flecha (45 grados).',
            'Rango de movimiento completo.'
        ],
        commonErrors: [
            'Hundir las caderas',
            'Cuello adelantado',
            'Rango de movimiento parcial'
        ],
        imageUrl: '/images/pushup-schema.png'
    },
    {
        id: 'incline-db-press',
        name: 'Press Inclinado c/ Mancuernas',
        category: 'Pecho',
        difficulty: 'Intermedio',
        description: 'Enfocado en la porción clavicular (superior) del pectoral.',
        instructions: '1. Banco a 30 grados. 2. Sube mancuernas sobre hombros. 3. Baja abriendo codos hasta que manos lleguen a nivel del pecho. 4. Empuja al centro arriba.',
        muscles: {
            primary: ['Pectoral Superior', 'Deltoides Anterior'],
            secondary: ['Tríceps']
        },
        phases: {
            eccentric: 'Baja las mancuernas controladamente hacia los lados del pecho.',
            concentric: 'Empuja las mancuernas hacia arriba y al centro sin chocarlas.',
            keyPositions: ['Banco: Inclinado a 30-45 grados']
        },
        keyPoints: [
            'Mantén los codos debajo de las muñecas.',
            'Retrae escápulas.',
            'No choques las mancuernas arriba (pierde tensión).'
        ],
        commonErrors: [
            'Inclinación excesiva del banco (trabaja más hombro)',
            'Bajar demasiado rápido'
        ],
        imageUrl: '/images/incline-db-press.png'
    },
    {
        id: 'db-fly',
        name: 'Aperturas con Mancuernas',
        category: 'Pecho',
        difficulty: 'Intermedio',
        description: 'Ejercicio de aislamiento para el pectoral mediante la aducción del húmero.',
        instructions: '1. Túmbate en banco plano con mancuernas arriba (palmas enfrentadas). 2. Abre brazos en arco con codos semireflexionados. 3. Baja hasta estirar pecho. 4. Cierra brazos como abrazando un árbol.',
        muscles: {
            primary: ['Pectoral Mayor'],
            secondary: ['Deltoides Anterior']
        },
        phases: {
            eccentric: 'Abre los brazos en arco hasta sentir un estiramiento en el pecho.',
            concentric: 'Cierra los brazos imaginando que abrazas un árbol.',
            keyPositions: ['Codos: Ligeramente flexionados siempre']
        },
        keyPoints: [
            'No conviertas el movimiento en un press.',
            'Céntrate en el estiramiento.',
            'Controla el peso en todo momento.'
        ],
        commonErrors: [
            'Bajar demasiado (riesgo de hombro)',
            'Usar demasiado peso',
            'Estirar los brazos completamente'
        ],
        imageUrl: '/images/fly.png'
    },
    {
        id: 'dips',
        name: 'Fondos en Paralelas (Dips)',
        category: 'Pecho/Tríceps',
        difficulty: 'Intermedio',
        description: 'Uno de los mejores ejercicios de empuje con peso corporal.',
        instructions: '1. Súbete a las barras paralelas. 2. Inclina torso adelante (para pecho) o recto (para tríceps). 3. Baja flexionando codos hasta 90 grados. 4. Empuja para subir.',
        muscles: {
            primary: ['Tríceps', 'Pectoral Inferior'],
            secondary: ['Deltoides Anterior']
        },
        phases: {
            eccentric: 'Baja el cuerpo flexionando codos e inclinando el torso adelante.',
            concentric: 'Empuja hasta extender los brazos.',
            keyPositions: ['Abajo: Hombro ligeramente por debajo del codo']
        },
        keyPoints: [
            'Inclina el torso para enfatizar pecho, mantente vertical para tríceps.',
            'Hombros lejos de las orejas.',
            'No bajes más allá de tu movilidad.'
        ],
        commonErrors: [
            'Hombros encogidos',
            'Balanceo de piernas',
            'Rango incompleto'
        ],
        imageUrl: '/images/dips.png'
    },
    {
        id: 'lat-pulldown',
        name: 'Jalón al Pecho',
        category: 'Espalda',
        difficulty: 'Principiante',
        description: 'Alternativa a las dominadas para desarrollar amplitud dorsal.',
        instructions: '1. Siéntate y ajusta rodillera. 2. Agarra barra amplia. 3. Inclínate un poco atrás y tira con codos hacia abajo. 4. Lleva barra a clavícula y sube despacio.',
        muscles: {
            primary: ['Dorsal Ancho'],
            secondary: ['Bíceps', 'Redondo Mayor']
        },
        phases: {
            eccentric: 'Deja subir la barra controladamente hasta estirar brazos.',
            concentric: 'Tira de la barra hacia la parte superior del pecho.',
            keyPositions: ['Torso: Ligeramente inclinado atrás']
        },
        keyPoints: [
            'Inicia con los codos.',
            'Lleva la barra al pecho, no a la nuca.',
            'No uses inercia excesiva.'
        ],
        commonErrors: [
            'Llevar barra tras nuca',
            'Impulso excesivo con la espalda baja'
        ],
        imageUrl: '/images/lat-pulldown.png'
    },
    {
        id: 'face-pull',
        name: 'Face Pull',
        category: 'Hombros',
        difficulty: 'Principiante',
        description: 'Esencial para la salud del hombro y postura.',
        instructions: '1. Pon la polea a la altura del rostro con cuerda. 2. Agarre neutro. 3. Tira la cuerda hacia la cara separando las manos y llevando codos atrás. 4. Siente la parte posterior del hombro.',
        muscles: {
            primary: ['Deltoides Posterior', 'Manguito Rotador', 'Trapecio Medio'],
            secondary: ['Romboides']
        },
        phases: {
            eccentric: 'Extiende brazos adelante.',
            concentric: 'Tira de la cuerda hacia la frente separando las manos.',
            keyPositions: ['Final: Manos a los lados de la cabeza, codos atrás']
        },
        keyPoints: [
            'Pulgares apuntan atrás al final.',
            'Céntrate en rotación externa.',
            'Peso ligero, altas repeticiones.'
        ],
        commonErrors: [
            'Tirar hacia el pecho en lugar de la cara',
            'Usar demasiado peso'
        ],
        imageUrl: '/images/face-pull.png'
    },
    {
        id: 't-bar-row',
        name: 'Remo en Barra T',
        category: 'Espalda',
        difficulty: 'Intermedio',
        description: 'Remo pesado para grosor de espalda.',
        instructions: '1. Pecho apoyado (si es máquina) o inclinado 45 grados. 2. Agarre neutro o prono. 3. Tira del peso hasta el abdomen contrayendo espalda. 4. Baja controladamente.',
        muscles: {
            primary: ['Dorsal Ancho', 'Trapecio', 'Romboides'],
            secondary: ['Bíceps', 'Erectores Espinales']
        },
        phases: {
            eccentric: 'Baja el peso estirando la espalda.',
            concentric: 'Tira del peso hacia el pecho/abdomen.',
            keyPositions: ['Espalda: Recta y estática']
        },
        keyPoints: [
            'No redondear la espalda.',
            'Mantener rodillas flexionadas.',
            'Apretar escápulas al final.'
        ],
        commonErrors: [
            'Impulso excesivo (bumping)',
            'Rango corto'
        ],
        imageUrl: '/images/tbar.png'
    },
    {
        id: 'leg-press',
        name: 'Prensa de Piernas',
        category: 'Piernas',
        difficulty: 'Principiante',
        description: 'Máquina para carga pesada en piernas sin cargar la columna.',
        instructions: '1. Siéntate con espalda y glúteo pegados al respaldo. 2. Pies en plataforma ancho hombros. 3. Desbloquea peso. 4. Baja rodillas hacia pecho. 5. Empuja sin bloquear rodillas.',
        muscles: {
            primary: ['Cuádriceps', 'Glúteos'],
            secondary: ['Isquiotibiales']
        },
        phases: {
            eccentric: 'Baja la plataforma hasta 90 grados en rodillas.',
            concentric: 'Empuja hasta casi estirar piernas.',
            keyPositions: ['Pies: Anchura de hombros']
        },
        keyPoints: [
            'No bloquees las rodillas bruscamente.',
            'Espalda baja pegada al respaldo siempre.',
            'No bajes tanto que la cadera se levante.'
        ],
        commonErrors: [
            'Bloquear rodillas (hiperextensión)',
            'Levantar glúteos del asiento',
            'Empujar con las manos en las rodillas'
        ],
        imageUrl: '/images/leg-press.png'
    },
    {
        id: 'rdl',
        name: 'Peso Muerto Rumano (RDL)',
        category: 'Piernas',
        difficulty: 'Intermedio',
        description: 'Varianter del peso muerto enfocada en isquiotibiales y glúteos.',
        instructions: '1. Saca la barra y quédate de pie. 2. Desbloquea rodillas (semiflexión fija). 3. Empuja cadera hacia el fondo de la sala mientras bajas barra pegada a piernas. 4. Sube empujando cadera adelante.',
        muscles: {
            primary: ['Isquiotibiales', 'Glúteos'],
            secondary: ['Erectores Espinales', 'Antebrazos']
        },
        phases: {
            eccentric: 'Empuja caderas atrás manteniendo piernas semi-rígidas. Baja barra hasta media espinilla.',
            concentric: 'Empuja caderas adelante para volver a erguirte.',
            keyPositions: ['Rodillas: Ligera flexión constante']
        },
        keyPoints: [
            'Movimiento de cadera (bisagra), no de sentadilla.',
            'Espalda plana.',
            'Barra pegada a las piernas.'
        ],
        commonErrors: [
            'Convertirlo en sentadilla',
            'Redondear espalda',
            'Bajar demasiado perdiendo tensión'
        ],
        imageUrl: '/images/rdl.png'
    },
    {
        id: 'calf-raise',
        name: 'Elevación de Talones',
        category: 'Piernas',
        difficulty: 'Principiante',
        description: 'Aislamiento para los gemelos.',
        instructions: '1. Apoya punteras en un escalón. 2. Deja caer talones lo máximo posible (estiramiento). 3. Impúlsate con las puntas hasta subir al máximo (contracción).',
        muscles: {
            primary: ['Gastrocnemio', 'Sóleo'],
            secondary: []
        },
        phases: {
            eccentric: 'Baja los talones por debajo de la plataforma.',
            concentric: 'Eleva los talones lo más alto posible.',
            keyPositions: ['Rango completo']
        },
        keyPoints: [
            'Pausa arriba y abajo.',
            'No rebotes.',
            'Rodillas estiradas para gastrocnemio, flexionadas para sóleo.'
        ],
        commonErrors: [
            'Rebotar',
            'Rango de movimiento corto'
        ],
        imageUrl: '/images/calf.png'
    },
    {
        id: 'leg-extension',
        name: 'Extensión de Cuádriceps',
        category: 'Piernas',
        difficulty: 'Principiante',
        description: 'Aislamiento puro para la parte frontal del muslo.',
        instructions: '1. Ajusta máquina para que rodilla coincida con eje. 2. Extiende piernas hasta bloquear rodillas. 3. Baja despacio controlando el peso.',
        muscles: {
            primary: ['Cuádriceps'],
            secondary: []
        },
        phases: {
            eccentric: 'Baja el peso controlado.',
            concentric: 'Extiende rodillas hasta bloquear.',
            keyPositions: ['Asiento: Ajustado a la rodilla']
        },
        keyPoints: [
            'No patees el peso.',
            'Mantén cadera pegada al asiento.',
            'Controla la bajada.'
        ],
        commonErrors: [
            'Usar inercia',
            'Levantar la cadera'
        ],
        imageUrl: '/images/leg-ext.png'
    },
    {
        id: 'leg-curl',
        name: 'Curl Femoral Tumbado',
        category: 'Piernas',
        difficulty: 'Principiante',
        description: 'Aislamiento para la parte posterior del muslo.',
        instructions: '1. Túmbate boca abajo en máquina. 2. Rodilla en el eje de rotación. 3. Flexiona piernas llevando talón al glúteo. 4. Baja despacio.',
        muscles: {
            primary: ['Isquiotibiales'],
            secondary: ['Gemelos']
        },
        phases: {
            eccentric: 'Baja el peso estirando piernas.',
            concentric: 'Flexiona rodillas llevando talones al glúteo.',
            keyPositions: ['Cadera: Pegada al banco']
        },
        keyPoints: [
            'No levantes la cadera al subir.',
            'Movimiento controlado.',
            'Pies en flexión dorsal o plantar (varía énfasis).'
        ],
        commonErrors: [
            'Arquear espalda baja',
            'Movimiento explosivo sin control'
        ],
        imageUrl: '/images/leg-curl.png'
    },
    {
        id: 'hip-thrust',
        name: 'Hip Thrust (Empuje de Cadera)',
        category: 'Piernas',
        difficulty: 'Intermedio',
        description: 'El mejor ejercicio para aislar y cargar glúteos.',
        instructions: '1. Espalda alta en banco, barra sobre caderas. 2. Pies ancho hombros. 3. Sube caderas empujando con talones hasta bloquear glúteo. 4. Rodillas a 90 grados arriba.',
        muscles: {
            primary: ['Glúteo Mayor'],
            secondary: ['Isquiotibiales', 'Cuádriceps']
        },
        phases: {
            eccentric: 'Baja caderas controladamente.',
            concentric: 'Extiende caderas explosivamente hasta bloquear arriba.',
            keyPositions: ['Arriba: Tibias verticales, torso paralelo al suelo']
        },
        keyPoints: [
            'Mentón pegado al pecho (mirada al frente).',
            'Empuja con los talones.',
            'No hiperextiendas la espalda baja.'
        ],
        commonErrors: [
            'Usar espalda baja en vez de glúteo',
            'Pies muy lejos (isquios) o muy cerca (cuádriceos)'
        ],
        imageUrl: '/images/hip-thrust.png'
    },
    {
        id: 'bulgarian-squat',
        name: 'Sentadilla Búlgara',
        category: 'Piernas',
        difficulty: 'Avanzado',
        description: 'Sentadilla unilateral con pie trasero elevado. Muy demandante.',
        instructions: '1. Pie trasero en banco, delantero adelantado. 2. Baja flexionando rodilla trasera hacia el suelo. 3. Inclina torso adelante para glúteo o recto para cuádriceps. 4. Sube con pierna delantera.',
        muscles: {
            primary: ['Cuádriceps', 'Glúteos'],
            secondary: ['Isquiotibiales', 'Adutores']
        },
        phases: {
            eccentric: 'Baja caderas hasta que rodilla trasera casi toque suelo.',
            concentric: 'Empuja con pierna delantera para subir.',
            keyPositions: ['Torso: Inclinado (glúteo) o recto (cuádriceps)']
        },
        keyPoints: [
            'Mayor parte del peso en pierna delantera.',
            'Mantén equilibrio y control.',
            'Profundidad es clave.'
        ],
        commonErrors: [
            'Perder equilibrio',
            'Excesiva presión en pie trasero'
        ],
        imageUrl: '/images/bulgarian.png'
    },
    {
        id: 'lateral-raise',
        name: 'Elevaciones Laterales',
        category: 'Hombros',
        difficulty: 'Principiante',
        description: 'Clave para la anchura de hombros (deltoides lateral).',
        instructions: '1. De pie con mancuernas a los lados. 2. Eleva brazos hacia fuera hasta altura de hombros. 3. Codos guía el movimiento (manos no suben más que codos). 4. Baja controlado.',
        muscles: {
            primary: ['Deltoides Lateral'],
            secondary: ['Trapecio']
        },
        phases: {
            eccentric: 'Baja brazos a los lados.',
            concentric: 'Eleva brazos hasta altura de hombros.',
            keyPositions: ['Codos: Ligera flexión']
        },
        keyPoints: [
            'Guía con los codos, no las manos.',
            'Como servir agua con jarras.',
            'No subas más de la paralela.'
        ],
        commonErrors: [
            'Usar inercia de piernas',
            'Brazos totalmente rectos',
            'Subir manos más que codos'
        ],
        imageUrl: '/images/lat-raise.png'
    },
    {
        id: 'front-raise',
        name: 'Elevaciones Frontales',
        category: 'Hombros',
        difficulty: 'Principiante',
        description: 'Aislamiento para la parte frontal del hombro.',
        instructions: '1. De pie, mancuernas o barra en muslos. 2. Eleva brazos al frente sin balancear cuerpo. 3. Sube hasta altura de ojos. 4. Baja despacio.',
        muscles: {
            primary: ['Deltoides Anterior'],
            secondary: ['Pectoral Superior']
        },
        phases: {
            eccentric: 'Baja controlado.',
            concentric: 'Eleva peso al frente hasta altura de ojos.',
            keyPositions: ['Agarre: Prono o neutro']
        },
        keyPoints: [
            'No columpies el torso.',
            'Controla la bajada.'
        ],
        commonErrors: [
            'Inercia excesiva',
            'Subir demasiado alto'
        ],
        imageUrl: '/images/front-raise.png'
    },
    {
        id: 'rear-delt-fly',
        name: 'Pájaros (Rear Delt Fly)',
        category: 'Hombros',
        difficulty: 'Intermedio',
        description: 'Trabaja la parte posterior del hombro, a menudo olvidada.',
        instructions: '1. Inclina el torso hasta casi paralelo al suelo. 2. Brazos colgando. 3. Abre brazos hacia los lados como alas invertidas. 4. Siente la parte trasera del hombro.',
        muscles: {
            primary: ['Deltoides Posterior'],
            secondary: ['Romboides', 'Trapecio Medio']
        },
        phases: {
            eccentric: 'Cierra brazos al centro.',
            concentric: 'Abre brazos hacia atrás y lados.',
            keyPositions: ['Torso: Inclinado casi paralelo']
        },
        keyPoints: [
            'Movimiento de apertura, no de remo.',
            'Mantén la tensión en el hombro posterior.'
        ],
        commonErrors: [
            'Juntar escápulas (usa más espalda que hombro)',
            'Impulso'
        ],
        imageUrl: '/images/rear-fly.png'
    },
    {
        id: 'barbell-curl',
        name: 'Curl con Barra',
        category: 'Brazos',
        difficulty: 'Principiante',
        description: 'Constructor de masa para bíceps.',
        instructions: '1. De pie, agarre supino (palmas arriba) ancho hombros. 2. Pega codos al costado. 3. Sube la barra flexionando codos sin moverlos de su sitio. 4. Baja estirando brazos.',
        muscles: {
            primary: ['Bíceps Braquial'],
            secondary: ['Antebrazos']
        },
        phases: {
            eccentric: 'Baja barra hasta estirar brazos.',
            concentric: 'Flexiona codos subiendo barra al pecho.',
            keyPositions: ['Codos: Pegados al costado']
        },
        keyPoints: [
            'No muevas los codos adelante/atrás.',
            'No columpies la espalda.',
            'Aprieta bíceps arriba.'
        ],
        commonErrors: [
            'Inercia lumbar',
            'Codos se separan del cuerpo'
        ],
        imageUrl: '/images/bb-curl.png'
    },
    {
        id: 'hammer-curl',
        name: 'Curl Martillo',
        category: 'Brazos',
        difficulty: 'Principiante',
        description: 'Enfatiza braquial y braquiorradial (grosor de brazo).',
        instructions: '1. De pie con mancuernas a los lados. 2. Palmas mirándose (neutro). 3. Sube una o ambas mancuernas manteniendo el agarre neutro. 4. Baja controlado.',
        muscles: {
            primary: ['Braquial', 'Braquiorradial'],
            secondary: ['Bíceps']
        },
        phases: {
            eccentric: 'Baja mancuernas lado del cuerpo.',
            concentric: 'Sube mancuernas con palmas enfrentadas.',
            keyPositions: ['Agarre: Neutro']
        },
        keyPoints: [
            'Mantén codos fijos.',
            'Controla el peso.'
        ],
        commonErrors: [
            'Balanceo',
            'Girar muñecas'
        ],
        imageUrl: '/images/hammer.png'
    },
    {
        id: 'tricep-pushdown',
        name: 'Extensiones de Tríceps',
        category: 'Brazos',
        difficulty: 'Principiante',
        description: 'Básico de polea para tríceps.',
        instructions: '1. Agarra cuerda o barra en polea alta. 2. Pega codos al cuerpo. 3. Extiende brazos hacia abajo hasta bloquear codos. 4. Sube solo antebrazos a 90 grados.',
        muscles: {
            primary: ['Tríceps'],
            secondary: []
        },
        phases: {
            eccentric: 'Sube antebrazo hasta 90 grados o más.',
            concentric: 'Extiende codo hasta bloquear.',
            keyPositions: ['Codos: Pegados al torso']
        },
        keyPoints: [
            'Solo se mueve el antebrazo.',
            'Codos fijos como bisagras.',
            'Abre la cuerda al final (si usas cuerda).'
        ],
        commonErrors: [
            'Mover los codos adelante/atrás',
            'Usar inercia del cuerpo'
        ],
        imageUrl: '/images/pushdown.png'
    },
    {
        id: 'skullcrusher',
        name: 'Press Francés',
        category: 'Brazos',
        difficulty: 'Intermedio',
        description: 'Gran constructor de la cabeza larga del tríceps.',
        instructions: '1. Túmbate en banco con barra Z. 2. Brazos verticales. 3. Flexiona codos bajando barra a la frente. 4. Extiende codos volviendo al inicio.',
        muscles: {
            primary: ['Tríceps (Cabeza Larga)'],
            secondary: []
        },
        phases: {
            eccentric: 'Baja barra a la frente o detrás de la cabeza.',
            concentric: 'Extiende codos volviendo a inicio.',
            keyPositions: ['Brazos: Ligeramente inclinados atrás']
        },
        keyPoints: [
            'Mantén codos cerrados.',
            'No abras los codos.'
        ],
        commonErrors: [
            'Abrir codos excesivamente',
            'Convertirlo en pullover'
        ],
        imageUrl: '/images/skullcrusher.png'
    },
    {
        id: 'russian-twist',
        name: 'Russian Twist',
        category: 'Core',
        difficulty: 'Intermedio',
        description: 'Trabajo rotacional para oblicuos.',
        instructions: '1. Siéntate en suelo, inclina torso atrás 45 grados. 2. Eleva pies del suelo (opcional). 3. Gira el torso llevando manos de un lado al otro. 4. Mantén abdomen en tensión.',
        muscles: {
            primary: ['Oblicuos'],
            secondary: ['Recto Abdominal', 'Flexores de Cadera']
        },
        phases: {
            eccentric: 'Gira torso a un lado.',
            concentric: 'Gira al otr lado.',
            keyPositions: ['Torso: Inclinado 45 grados, pies elevados']
        },
        keyPoints: [
            'Gira los hombros, no solo las manos.',
            'Controla el movimiento.'
        ],
        commonErrors: [
            'Solo mover brazos',
            'Espalda encorvada'
        ],
        imageUrl: '/images/russian-twist.png'
    }
];
