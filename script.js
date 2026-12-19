/* =====================================================
   MI CURRICULUM — ESTILO PERSONA 3 RELOAD
   -----------------------------------------------------
   EDITA SOLO EL OBJETO "CV". Formatos disponibles:
     tipo: "texto"  -> parrafos + chips
     tipo: "filas"  -> filas estilo STATUS (tag / titulo / desc)
     tipo: "stats"  -> filas con barra de nivel
     tipo: "lista"  -> filas con badge y valor a la derecha
     tipo: "juegos" -> tarjetas con video de gameplay (clips)
   ===================================================== */

const P = n => `assets/personajes/T_UI_Camp_Status_Character_Glass_${String(n).padStart(4, "0")}.png`;
const J = n => `assets/juegos/${n}`;

const CV_ES = {
  sobremi: {
    menu: "SOBRE MÍ",
    titulo: "SOBRE MÍ",
    tipo: "texto",
    parrafos: [
      "Desarrollador de <b>videojuegos y software</b>. Programo gameplay en <b>Unity con C#</b>: IA de enemigos, combate, misiones y HUD. También construyo backends en Python (Django, FastAPI), interfaces en React y <b>agentes de IA</b> sobre la API de Claude. Estudio Ingeniería en Desarrollo de Videojuegos.",
      "Busco proyectos donde el código y el diseño se toquen: sistemas que funcionen de punta a punta, controles que se sientan bien y feedback inmediato. <b>Todos los juegos y proyectos de este CV los diseñé y programé yo.</b> Mira mis juegos en la sección JUEGOS."
    ],
    chips: ["UNITY", "C#", "C++", "HLSL", "OPENGL", "BLENDER", "ZBRUSH", "PYTHON", "DJANGO", "FASTAPI", "CLAUDE API", "JAVASCRIPT", "REACT", "SQL"],
    filas: [
      { img: P(1), tag: "LEADER", titulo: "Alberto Vázquez", desc: "Game & Software Developer · Monterrey, México" },
      { img: P(3), tag: "CLASE",  titulo: "Videojuegos + Software", desc: "Gameplay en Unity (C#), prototipos en Unreal, backends en Python, agentes de IA e interfaces web." },
      { img: P(7), tag: "ARMA",   titulo: "C# · C++ · Python · JavaScript · Blender", desc: "De la mecánica de juego y el backend al pulido visual." }
    ]
  },

  juegos: {
    menu: "JUEGOS",
    titulo: "JUEGOS",
    tipo: "juegos",
    juegos: [
      { tag: "UNITY · ANDROID", estado: "PRÓXIMAMENTE",
        titulo: "Rescate Z — Supervivencia móvil",
        pitch: "Juego de supervivencia con zombies para celular, próximamente en Google Play: cada nivel genera un mapa nuevo y una misión al azar.",
        clips: [
          { src: J("rescatez_mapas.mp4"), poster: J("rescatez_mapas.jpg"), label: "MAPAS" },
          { src: J("rescatez_juego.mp4"), poster: J("rescatez_juego.jpg"), label: "GAMEPLAY" }
        ],
        puntos: [
          "6 mapas procedurales (ciudad, hospital, pueblo, base militar, centro comercial y granja) con cuartos, muros y cofres distintos en cada partida.",
          "Misiones aleatorias: encender generadores, encontrar la radio, juntar medicinas, armar el mapa de escape o rescatar al doctor.",
          "Shader propio en HLSL para URP: ventanas procedurales que se encienden de noche, suciedad y efecto mojado con la lluvia.",
          "Look visual por mapa (gradación de color, luz de contorno, SSAO) con calidad gráfica ajustable para celulares de gama media.",
          "Controles táctiles con joystick virtual, armas cuerpo a cuerpo, tienda y progreso guardado."
        ],
        tech: ["UNITY 6", "C#", "HLSL", "URP", "ANDROID", "PROCEDURAL"],
        rol: { tag: "HECHO POR MÍ", texto: "Proyecto individual: diseñé y programé todo el juego — generación de mapas, misiones, shader HLSL, controles táctiles, tienda y UI." } },

      { tag: "UNITY", estado: "EN DESARROLLO",
        titulo: "Parkour — Supervivencia con zombies",
        pitch: "Juego en tercera persona: cruzas una ciudad infestada, rescatas a un doctor y lo escoltas a la zona segura.",
        clips: [
          { src: J("parkour.mp4"), poster: J("parkour.jpg"), label: "COMBATE" },
          { src: J("ciudad.mp4"),  poster: J("ciudad.jpg"),  label: "CIUDAD" }
        ],
        puntos: [
          "IA de zombies con máquina de estados: patrulla, detecta, persigue, ataca y busca, con NavMesh y puntos de patrulla.",
          "NPC doctor que hay que encontrar y escoltar; objetivos que se actualizan en pantalla.",
          "Combate en tercera persona: disparo, munición y recarga, vida, estamina, monedas y botiquines.",
          "Ciudad con ciclo día/noche y clima, menú de pausa, efectos visuales y audio."
        ],
        tech: ["UNITY 6", "C#", "NAVMESH", "ANIMATOR", "UI"],
        rol: { tag: "HECHO POR MÍ", texto: "Proyecto individual: programé la IA de los zombies, el combate, el NPC, los objetivos y los sistemas de la ciudad." },
        link: { url: "https://github.com/beto-worst/parkour-unity", label: "VER CÓDIGO EN GITHUB" } },

      { tag: "ROBLOX", estado: "PROTOTIPO",
        titulo: "Escape en la ciudad",
        pitch: "Prototipo jugable en Unity de un juego de escape para Roblox. La versión de Roblox cambia los zombies por una invasión alienígena y suma modos todos contra todos y por equipos.",
        clips: [
          { src: J("escape.mp4"), poster: J("escape.jpg"), label: "NOCHE" }
        ],
        puntos: [
          "Misiones encadenadas: enciende 3 generadores para abrir la zona segura y rescata al doctor de la clínica.",
          "Mapa de ciudad de noche con iluminación, clima y hora del día controlables.",
          "Siguiente paso: pasarlo a Roblox Studio con PvP, equipos, vehículos reparables y monetización."
        ],
        tech: ["UNITY 6", "C#", "ROBLOX STUDIO"],
        rol: { tag: "HECHO POR MÍ", texto: "Proyecto individual: diseñé las misiones, programé su lógica y armé el mapa, la iluminación y el clima." },
        link: { url: "https://github.com/beto-worst/parkour-unity", label: "VER CÓDIGO EN GITHUB" } },

      { tag: "UNITY", estado: "UVM",
        titulo: "El Changuito — Carrera de obstáculos 3D",
        pitch: "Juego de plataformas en tercera persona: llevas a un changuito por una pista de obstáculos contra reloj.",
        clips: [
          { src: J("changuito.mp4"), poster: J("changuito.jpg"), label: "GAMEPLAY" }
        ],
        puntos: [
          "Controlador en tercera persona con Starter Assets, Cinemachine, Animator y Blend Trees.",
          "HUD con temporizador y barra de estamina (TextMeshPro).",
          "Checkpoints, partículas de polvo, audio procedural y menú principal con cambio de escenas."
        ],
        tech: ["UNITY 6", "C#", "CINEMACHINE", "TEXTMESHPRO"],
        rol: { tag: "HECHO POR MÍ", texto: "Proyecto individual (UVM): programé el controlador, el HUD, los checkpoints, las partículas y el audio." } }
    ]
  },

  educacion: {
    menu: "EDUCACIÓN",
    titulo: "EDUCACIÓN",
    tipo: "filas",
    filas: [
      { img: P(4), tag: "CARRERA", titulo: "Ingeniería en Desarrollo de Videojuegos", desc: "Universidad del Valle de México (UVM) · En curso." },
      { img: P(6), tag: "PREMIO",  titulo: "Excelencia Académica en Programación", desc: "UVM · 2026." },
      { img: P(9), tag: "CERT.",   titulo: "Artificial Intelligence Engineer", desc: "IberoTech · 2025." },
      { img: P(5), tag: "CERT.",   titulo: "Introducción a la Inteligencia Artificial", desc: "IberoTech · 2025." },
      { img: P(8), tag: "CERT.",   titulo: "Curso especializado en Salesforce Agentforce", desc: "Salesforce." },
      { img: P(2), tag: "CERT.",   titulo: "Diseño UI / UX", desc: "Certificación en diseño de interfaces." }
    ]
  },

  habilidades: {
    menu: "HABILIDADES",
    titulo: "HABILIDADES",
    tipo: "filas",
    filas: [
      { img: P(5),  tag: "LENGUAJE", titulo: "Python",
        desc: "Avanzado · Django · FastAPI · APIs REST · integración con la API de Claude · agentes de IA con tool calling" },
      { img: P(10), tag: "LENGUAJE", titulo: "JavaScript",
        desc: "Intermedio · ES6+ · React · Next.js · manipulación del DOM · eventos · Web Audio API" },
      { img: P(1),  tag: "LENGUAJE", titulo: "HTML5 · CSS3",
        desc: "Maquetación responsiva · Flexbox · Grid · animaciones y transforms · mobile-first" },
      { img: P(3),  tag: "LENGUAJE", titulo: "SQL",
        desc: "MySQL · modelado de datos · consultas" },
      { img: P(7),  tag: "LENGUAJE", titulo: "C# · C++",
        desc: "C# para gameplay en Unity · C++ con OpenGL y GLFW (iluminación Phong, texturas) y en Unreal Engine" },
      { img: P(8),  tag: "MOTORES",  titulo: "Unreal Engine · Unity",
        desc: "Proyectos de videojuegos en Unreal Engine (C++) y Unity (C#) · shaders HLSL en URP · generación procedural de mapas · juegos para Android" },
      { img: P(4),  tag: "HERRAMIENTAS", titulo: "Git · Docker · AWS",
        desc: "Git/GitHub · contenedores Docker · despliegue en servidor AWS EC2" },
      { img: P(6),  tag: "3D", titulo: "Blender",
        desc: "Modelado · animación 3D · render" },
      { img: P(2),  tag: "3D", titulo: "ZBrush",
        desc: "Escultura digital · retopología · horneado de mapas normales high → low poly · exportación a motor" },
      { img: P(7),  tag: "DISEÑO", titulo: "Figma · Suite de Adobe",
        desc: "Prototipado · UI/UX · Photoshop · Illustrator · After Effects · Premiere Pro" },
      { img: P(9),  tag: "IDIOMAS", titulo: "Español · Inglés",
        desc: "Español nativo · Inglés B2 (intermedio alto)" }
    ]
  },

  proyectos: {
    menu: "PROYECTOS",
    titulo: "PROYECTOS",
    tipo: "lista",
    filas: [
      { img: P(5), tag: "IA", titulo: "Athena — Agente de IA inmobiliario",
        desc: "Producto propio, diseñado y programado por mí. Agente de IA con tool calling: el modelo decide por sí mismo cuándo buscar en el inventario de propiedades y responde con los resultados. Integración con la API de Claude y lectura de inventarios reales en Excel. Arquitectura multi-inquilino: un servidor atiende a varias inmobiliarias, cada una con su marca e inventario. Responde dudas y califica prospectos antes de pasarlos a un agente.",
        valor: "FastAPI · Claude API", badge: "NEW" },
      { img: P(2), tag: "WEB", titulo: "Este CV interactivo",
        desc: "Lo diseñé y programé yo: interfaz estilo Persona 3 navegable con teclado, con sonido generado y versiones en español e inglés, en HTML, CSS y JavaScript puro.",
        valor: "JS · CSS" },
      { img: P(6), tag: "3D", titulo: "Criatura para videojuego — de ZBrush al motor",
        desc: "Proyecto individual (UVM). Esculpí una criatura antropomórfica en ZBrush, hice yo la retopología del cuerpo y del rostro, horneé los mapas normales de high a low poly y la preparé para importarla a un motor de juego.",
        valor: "ZBrush" },
      { img: P(3), tag: "C++", titulo: "Gráficos 3D con OpenGL",
        desc: "Programé desde cero una escena 3D con iluminación Phong y varias primitivas, y un triángulo con textura que rota, en C++ con OpenGL y GLFW.",
        valor: "C++ · OpenGL" },
      { img: P(1), tag: "WEB", titulo: "Sitio web accesible — Casa Mejor Norte",
        desc: "Proyecto UVM. Diseñé y programé un sitio web aplicando los principios de accesibilidad POUR (perceptible, operable, comprensible y robusto) para un modelo de financiamiento de vivienda en Monterrey.",
        valor: "HTML · CSS" },
      { img: P(9), tag: "VIDEO", titulo: "Serie de cortos animados — Backrooms",
        desc: "Creo y publico en Instagram y TikTok una serie de historias animadas cortas: armo los guiones, genero la narración con voz de IA (ElevenLabs) y edito cada video.",
        valor: "ElevenLabs" },
      { img: P(10), tag: "3D", titulo: "Animaciones para videojuegos",
        desc: "Animación 3D en proyectos de videojuegos.",
        valor: "Blender" }
    ]
  },

  experiencia: {
    menu: "EXPERIENCIA",
    titulo: "EXPERIENCIA",
    tipo: "filas",
    filas: [
      { img: P(4), tag: "2026 – HOY", titulo: "Avalo Garantías Jurídicas · Project Manager & Developer",
        desc: "Monterrey (híbrido). Construí la plataforma de la empresa para expedientes, cobranzas e investigaciones, con módulos de personas, inmuebles y documentos (Django, MySQL). La puse en contenedores con Docker y la desplegué en un servidor AWS EC2." },
      { img: P(6), tag: "2025 – 2026", titulo: "RedNorte · Project Manager & Developer",
        desc: "Monterrey (híbrido). Construí el sitio web y el CRM en Next.js y React: inventario de propiedades con paginación y filtros. Desarrollé herramientas de estimación de valor y reportes de vendibilidad y de mercado, y la API de captación y gestión de prospectos." },
      { img: P(8), tag: "2025", titulo: "Salesforce · AI Trainer & Developer · Einstein",
        desc: "Remoto (Estados Unidos). Entrené Salesforce Einstein hasta su lanzamiento público: escribí y evalué respuestas del modelo, marcando salidas correctas e incorrectas y corrigiendo al modelo. Escribí código como parte del equipo de desarrollo de Einstein." },
      { img: P(10), tag: "2023 – HOY", titulo: "Freelance · Web Developer",
        desc: "Remoto. Construí el sitio web y el CRM de Tu Seminuevo, agencia de autos seminuevos (HTML, CSS), y sitios a medida con diseño responsivo y optimización de rendimiento." },
      { img: P(9), tag: "2023", titulo: "Customer Service Associate",
        desc: "Monterrey. Atención directa a clientes, soporte a usuarios y mantenimiento de equipos." }
    ]
  },

  contacto: {
    menu: "CONTACTO",
    titulo: "CONTACTO",
    tipo: "social",
    filas: [
      { icono: "GH", tag: "GITHUB", titulo: "github.com/beto-worst",
        valor: "ABRIR",
        url: "https://github.com/beto-worst" },
      { icono: "IN", tag: "LINKEDIN", titulo: "linkedin.com/in/alberto-vazquez",
        valor: "ABRIR",
        url: "https://www.linkedin.com/in/alberto-vazquez-590a5a43b/" },
      { icono: "@", tag: "EMAIL", titulo: "albertovazquezavl50@gmail.com",
        valor: "ESCRIBIR",
        url: "mailto:albertovazquezavl50@gmail.com" }
    ]
  }
};

const CV_EN = {
  sobremi: {
    menu: "ABOUT ME",
    titulo: "ABOUT ME",
    tipo: "texto",
    parrafos: [
      "<b>Game and software developer</b>. I program gameplay in <b>Unity with C#</b>: enemy AI, combat, missions and HUD. I also build Python backends (Django, FastAPI), React interfaces and <b>AI agents</b> on the Claude API. Currently studying Video Game Development Engineering.",
      "I look for projects where code and design meet: systems that work end to end, controls that feel good, and immediate feedback. <b>Every game and project in this CV was designed and built by me.</b> See my games in the GAMES section."
    ],
    chips: ["UNITY", "C#", "C++", "HLSL", "OPENGL", "BLENDER", "ZBRUSH", "PYTHON", "DJANGO", "FASTAPI", "CLAUDE API", "JAVASCRIPT", "REACT", "SQL"],
    filas: [
      { img: P(1), tag: "LEADER", titulo: "Alberto Vázquez", desc: "Game & Software Developer · Monterrey, Mexico" },
      { img: P(3), tag: "CLASS",  titulo: "Games + Software", desc: "Gameplay in Unity (C#), Unreal prototypes, Python backends, AI agents and web interfaces." },
      { img: P(7), tag: "WEAPON", titulo: "C# · C++ · Python · JavaScript · Blender", desc: "From game mechanics and backend to visual polish." }
    ]
  },

  juegos: {
    menu: "GAMES",
    titulo: "GAMES",
    tipo: "juegos",
    juegos: [
      { tag: "UNITY · ANDROID", estado: "COMING SOON",
        titulo: "Rescate Z — Mobile survival",
        pitch: "Zombie survival game for mobile, coming soon to Google Play: every level generates a new map and a random mission.",
        clips: [
          { src: J("rescatez_mapas.mp4"), poster: J("rescatez_mapas.jpg"), label: "MAPS" },
          { src: J("rescatez_juego.mp4"), poster: J("rescatez_juego.jpg"), label: "GAMEPLAY" }
        ],
        puntos: [
          "6 procedural maps (city, hospital, town, military base, shopping mall and farm) with different rooms, walls and loot chests every run.",
          "Random missions: power generators, find the radio, collect medicine, piece together the escape map or rescue the doctor.",
          "Custom HLSL shader for URP: procedural windows that light up at night, grime and a wet look when it rains.",
          "Per-map visual look (color grading, rim light, SSAO) with adjustable graphics quality for mid-range phones.",
          "Touch controls with a virtual joystick, melee weapons, a shop and saved progress."
        ],
        tech: ["UNITY 6", "C#", "HLSL", "URP", "ANDROID", "PROCEDURAL"],
        rol: { tag: "MADE BY ME", texto: "Solo project: I designed and programmed the whole game — map generation, missions, HLSL shader, touch controls, shop and UI." } },

      { tag: "UNITY", estado: "IN DEVELOPMENT",
        titulo: "Parkour — Zombie survival",
        pitch: "Third-person game: cross an infested city, find a doctor and escort him to the safe zone.",
        clips: [
          { src: J("parkour.mp4"), poster: J("parkour.jpg"), label: "COMBAT" },
          { src: J("ciudad.mp4"),  poster: J("ciudad.jpg"),  label: "CITY" }
        ],
        puntos: [
          "Zombie AI with a state machine: patrol, detect, chase, attack and search, using NavMesh and patrol points.",
          "Doctor NPC to find and escort, with on-screen objectives that update as you progress.",
          "Third-person combat: shooting, ammo and reload, health, stamina, coins and health pickups.",
          "City with a day/night cycle and weather, pause menu, visual effects and audio."
        ],
        tech: ["UNITY 6", "C#", "NAVMESH", "ANIMATOR", "UI"],
        rol: { tag: "MADE BY ME", texto: "Solo project: I programmed the zombie AI, combat, the NPC, objectives and the city systems." },
        link: { url: "https://github.com/beto-worst/parkour-unity", label: "VIEW CODE ON GITHUB" } },

      { tag: "ROBLOX", estado: "PROTOTYPE",
        titulo: "City Escape",
        pitch: "Playable Unity prototype of an escape game for Roblox. The Roblox version swaps zombies for an alien invasion and adds free-for-all and team modes.",
        clips: [
          { src: J("escape.mp4"), poster: J("escape.jpg"), label: "NIGHT" }
        ],
        puntos: [
          "Chained missions: power 3 generators to open the safe zone, then rescue the doctor from the clinic.",
          "Night city map with lighting, plus controllable weather and time of day.",
          "Next step: port to Roblox Studio with PvP, teams, repairable vehicles and monetization."
        ],
        tech: ["UNITY 6", "C#", "ROBLOX STUDIO"],
        rol: { tag: "MADE BY ME", texto: "Solo project: I designed the missions, programmed their logic and built the map, lighting and weather." },
        link: { url: "https://github.com/beto-worst/parkour-unity", label: "VIEW CODE ON GITHUB" } },

      { tag: "UNITY", estado: "UVM",
        titulo: "El Changuito — 3D obstacle course",
        pitch: "Third-person platformer: guide a little monkey through an obstacle course against the clock.",
        clips: [
          { src: J("changuito.mp4"), poster: J("changuito.jpg"), label: "GAMEPLAY" }
        ],
        puntos: [
          "Third-person controller built with Starter Assets, Cinemachine, Animator and Blend Trees.",
          "HUD with a timer and stamina bar (TextMeshPro).",
          "Checkpoints, dust particles, procedural audio and a main menu with scene loading."
        ],
        tech: ["UNITY 6", "C#", "CINEMACHINE", "TEXTMESHPRO"],
        rol: { tag: "MADE BY ME", texto: "Solo project (UVM): I programmed the controller, HUD, checkpoints, particles and audio." } }
    ]
  },

  educacion: {
    menu: "EDUCATION",
    titulo: "EDUCATION",
    tipo: "filas",
    filas: [
      { img: P(4), tag: "DEGREE", titulo: "B.Eng. in Video Game Development", desc: "Universidad del Valle de México (UVM) · In progress." },
      { img: P(6), tag: "AWARD",  titulo: "Academic Excellence in Programming", desc: "UVM · 2026." },
      { img: P(9), tag: "CERT.",  titulo: "Artificial Intelligence Engineer", desc: "IberoTech · 2025." },
      { img: P(5), tag: "CERT.",  titulo: "Introduction to Artificial Intelligence", desc: "IberoTech · 2025." },
      { img: P(8), tag: "CERT.",  titulo: "Specialized Training Course in Salesforce Agentforce", desc: "Salesforce." },
      { img: P(2), tag: "CERT.",  titulo: "UI / UX Design", desc: "Interface design certification." }
    ]
  },

  habilidades: {
    menu: "SKILLS",
    titulo: "SKILLS",
    tipo: "filas",
    filas: [
      { img: P(5),  tag: "LANGUAGE", titulo: "Python",
        desc: "Advanced · Django · FastAPI · REST APIs · Claude API integration · AI agents with tool calling" },
      { img: P(10), tag: "LANGUAGE", titulo: "JavaScript",
        desc: "Intermediate · ES6+ · React · Next.js · DOM manipulation · events · Web Audio API" },
      { img: P(1),  tag: "LANGUAGE", titulo: "HTML5 · CSS3",
        desc: "Responsive layout · Flexbox · Grid · animations and transforms · mobile-first" },
      { img: P(3),  tag: "LANGUAGE", titulo: "SQL",
        desc: "MySQL · data modeling · queries" },
      { img: P(7),  tag: "LANGUAGE", titulo: "C# · C++",
        desc: "C# for Unity gameplay · C++ with OpenGL and GLFW (Phong lighting, textures) and in Unreal Engine" },
      { img: P(8),  tag: "ENGINES",  titulo: "Unreal Engine · Unity",
        desc: "Game projects in Unreal Engine (C++) and Unity (C#) · HLSL shaders in URP · procedural map generation · Android games" },
      { img: P(4),  tag: "TOOLS", titulo: "Git · Docker · AWS",
        desc: "Git/GitHub · Docker containers · AWS EC2 server deployment" },
      { img: P(6),  tag: "3D", titulo: "Blender",
        desc: "Modeling · 3D animation · rendering" },
      { img: P(2),  tag: "3D", titulo: "ZBrush",
        desc: "Digital sculpting · retopology · high → low poly normal map baking · export to engine" },
      { img: P(7),  tag: "DESIGN", titulo: "Figma · Adobe Suite",
        desc: "Prototyping · UI/UX · Photoshop · Illustrator · After Effects · Premiere Pro" },
      { img: P(9),  tag: "LANGUAGES", titulo: "Spanish · English",
        desc: "Spanish (native) · English B2 (upper intermediate)" }
    ]
  },

  proyectos: {
    menu: "PROJECTS",
    titulo: "PROJECTS",
    tipo: "lista",
    filas: [
      { img: P(5), tag: "AI", titulo: "Athena — AI agent for real estate",
        desc: "My own product, designed and built by me. AI agent with tool calling: the model decides on its own when to search the property inventory and answers from the results. Claude API integration and parsing of real Excel property inventories. Multi-tenant architecture: one server serves several agencies, each with its own brand and inventory. Answers questions and qualifies leads before handing them to an agent.",
        valor: "FastAPI · Claude API", badge: "NEW" },
      { img: P(2), tag: "WEB", titulo: "This interactive CV",
        desc: "Designed and coded by me: a keyboard-navigable Persona 3–style interface with generated sound and ES/EN versions, written in plain HTML, CSS and JavaScript.",
        valor: "JS · CSS" },
      { img: P(6), tag: "3D", titulo: "Game-ready creature — from ZBrush to engine",
        desc: "Solo project (UVM). I sculpted an anthropomorphic creature in ZBrush, did the body and face retopology myself, baked high-to-low poly normal maps and prepared it for import into a game engine.",
        valor: "ZBrush" },
      { img: P(3), tag: "C++", titulo: "3D graphics with OpenGL",
        desc: "Programmed from scratch a 3D scene with Phong lighting and several primitives, plus a rotating textured triangle, in C++ with OpenGL and GLFW.",
        valor: "C++ · OpenGL" },
      { img: P(1), tag: "WEB", titulo: "Accessible website — Casa Mejor Norte",
        desc: "UVM project. I designed and coded a website following the POUR accessibility principles (perceivable, operable, understandable, robust) for a home-improvement financing model in Monterrey.",
        valor: "HTML · CSS" },
      { img: P(9), tag: "VIDEO", titulo: "Animated short series — Backrooms",
        desc: "I create and post a series of short animated stories on Instagram and TikTok: I put together the scripts, generate the narration with AI voice (ElevenLabs) and edit every video.",
        valor: "ElevenLabs" },
      { img: P(10), tag: "3D", titulo: "Game animations",
        desc: "3D animation on game projects.",
        valor: "Blender" }
    ]
  },

  experiencia: {
    menu: "EXPERIENCE",
    titulo: "EXPERIENCE",
    tipo: "filas",
    filas: [
      { img: P(4), tag: "2026 – NOW", titulo: "Avalo Garantías Jurídicas · Project Manager & Developer",
        desc: "Monterrey (hybrid). Built the company platform for case files, collections and investigations, with modules for people, properties and documents (Django, MySQL). Containerized it with Docker and deployed it on an AWS EC2 server." },
      { img: P(6), tag: "2025 – 2026", titulo: "RedNorte · Project Manager & Developer",
        desc: "Monterrey (hybrid). Built the website and CRM in Next.js and React: property inventory with pagination and filters. Developed property value estimation and sellability report tools, market reports, and the lead capture and management API." },
      { img: P(8), tag: "2025", titulo: "Salesforce · AI Trainer & Developer · Einstein",
        desc: "Remote (United States). Trained Salesforce Einstein through its public release: wrote and evaluated model responses, flagging correct and incorrect outputs and correcting the model. Wrote code as part of the Einstein development team." },
      { img: P(10), tag: "2023 – NOW", titulo: "Freelance · Web Developer",
        desc: "Remote. Built the website and CRM for Tu Seminuevo, a used-car dealership (HTML, CSS), plus custom websites with responsive layout and performance optimization." },
      { img: P(9), tag: "2023", titulo: "Customer Service Associate",
        desc: "Monterrey. Direct customer attention, user support and equipment maintenance." }
    ]
  },

  contacto: {
    menu: "CONTACT",
    titulo: "CONTACT",
    tipo: "social",
    filas: [
      { icono: "GH", tag: "GITHUB", titulo: "github.com/beto-worst",
        valor: "OPEN",
        url: "https://github.com/beto-worst" },
      { icono: "IN", tag: "LINKEDIN", titulo: "linkedin.com/in/alberto-vazquez",
        valor: "OPEN",
        url: "https://www.linkedin.com/in/alberto-vazquez-590a5a43b/" },
      { icono: "@", tag: "EMAIL", titulo: "albertovazquezavl50@gmail.com",
        valor: "WRITE",
        url: "mailto:albertovazquezavl50@gmail.com" }
    ]
  }
};


let CV = CV_ES;

/* Orden del menú apilado */
const ORDEN = ["sobremi", "juegos", "proyectos", "experiencia", "habilidades", "educacion", "contacto"];

/* ============ SONIDO ============
   Usa tu 'assets/persona3 menu sound.wav'.
   Si el archivo no está, cae a tonos generados con WebAudio. */
const SFX = (() => {
  let activo = true;
  let hayWav = true;
  let ctx = null;

  const base = new Audio("assets/persona3 menu sound.wav");
  base.preload = "auto";
  base.addEventListener("error", () => { hayWav = false; });

  const wav = (vol, rate) => {
    if (!hayWav) return false;
    const s = base.cloneNode();
    s.volume = vol;
    s.playbackRate = rate;
    s.play().catch(() => {});
    return true;
  };

  const ac = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };

  const tono = (freq, dur, tipo = "square", vol = 0.05) => {
    const a = ac();
    const osc = a.createOscillator();
    const gan = a.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, a.currentTime);
    gan.gain.setValueAtTime(vol, a.currentTime);
    gan.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
    osc.connect(gan).connect(a.destination);
    osc.start();
    osc.stop(a.currentTime + dur);
  };

  return {
    mover:  () => { if (!activo) return; if (!wav(0.35, 1.0)) tono(920, 0.06, "square", 0.04); },
    abrir:  () => { if (!activo) return; if (!wav(0.55, 0.85)) { tono(1320, 0.07); setTimeout(() => tono(1980, 0.16), 55); } },
    volver: () => { if (!activo) return; if (!wav(0.35, 1.25)) { tono(760, 0.07); setTimeout(() => tono(520, 0.14), 55); } },
    inicio: () => { if (!activo) return; if (!wav(0.6, 0.75)) { tono(660, 0.10, "triangle", 0.06); setTimeout(() => tono(990, 0.12, "triangle", 0.05), 90); } },
    desbloquear: () => { base.load(); },
    alternar: () => { activo = !activo; if (activo) wav(0.35, 1.0); return activo; }
  };
})();


/* ============ IDIOMA ============ */
const UI = {
  es: {
    kicker: "CURRICULUM VITAE", rol: "GAME & SOFTWARE DEVELOPER", start: "PRESS START",
    mover: "MOVER", abrir: "ABRIR", sonido: "SONIDO",
    cambiar: "CAMBIAR", volver: "VOLVER", idioma: "ENGLISH",
    tocar: "TOCA UNA SECCIÓN", desliza: "DESLIZA PARA CAMBIAR",
    dias: ["DOMINGO", "LUNES", "MARTES", "MIÉRCOLES", "JUEVES", "VIERNES", "SÁBADO"]
  },
  en: {
    kicker: "CURRICULUM VITAE", rol: "GAME & SOFTWARE DEVELOPER", start: "PRESS START",
    mover: "MOVE", abrir: "OPEN", sonido: "SOUND",
    cambiar: "SWITCH", volver: "BACK", idioma: "ESPAÑOL",
    tocar: "TAP A SECTION", desliza: "SWIPE TO SWITCH",
    dias: ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"]
  }
};

/* Arranca en ingles; si el visitante ya eligio idioma, se respeta su eleccion. */
let lang = "en";
try { lang = localStorage.getItem("cv-lang") === "es" ? "es" : "en"; } catch (e) {}
CV = lang === "en" ? CV_EN : CV_ES;

function aplicarTextosUI() {
  const t = UI[lang];
  document.querySelectorAll("[data-ui]").forEach(el => {
    const k = el.dataset.ui;
    if (t[k]) el.textContent = t[k];
  });
  document.documentElement.lang = lang;
  reloj();
}

function cambiarIdioma() {
  lang = lang === "es" ? "en" : "es";
  try { localStorage.setItem("cv-lang", lang); } catch (e) {}
  CV = lang === "en" ? CV_EN : CV_ES;
  SFX.abrir();

  aplicarTextosUI();
  const i = cursor;
  construirMenu();
  if (vista === "detalle") mostrarSeccion(i, true);
  else moverCursor(i, true);
}

/* ============ ELEMENTOS ============ */
const $ = (s) => document.querySelector(s);

const boot            = $("#boot");
const pantallaMenu    = $("#screen-menu");
const pantallaDetalle = $("#screen-detail");
const stack           = $("#stack");
const cuerpo          = $("#detail-body");
const tabActual       = $("#tab-current");
const tabPrevLbl      = $("#tab-prev-label");
const tabNextLbl      = $("#tab-next-label");

let cursor = 0;        // elemento resaltado en el menú
let vista = "boot";    // boot | menu | detalle

/* ============ MENÚ APILADO ============ */
let itemsMenu = [];

function construirMenu() {
  stack.innerHTML = "";
  ORDEN.forEach((id, i) => {
    const li = document.createElement("li");
    li.className = "stack-item";
    li.style.setProperty("--i", i);
    li.style.setProperty("--n", ORDEN.length - 1);
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", "false");
    li.innerHTML = `<span class="txt"><span class="idx">${String(i + 1).padStart(2, "0")}</span>${CV[id].menu}</span>`;
    li.addEventListener("mouseenter", () => moverCursor(i));
    li.addEventListener("click", () => abrir(i));
    stack.appendChild(li);
  });
  itemsMenu = [...stack.children];
}
construirMenu();

function moverCursor(i, silencioso = false) {
  if (i === cursor && itemsMenu[i] && itemsMenu[i].classList.contains("active")) return;
  cursor = i;
  itemsMenu.forEach((el, n) => {
    el.classList.toggle("active", n === i);
    el.setAttribute("aria-selected", n === i ? "true" : "false");
  });
  if (!silencioso) SFX.mover();
}

/* Cambiar el hash falla al abrir el archivo con file:// en algunos
   navegadores. No es critico, asi que si truena seguimos igual. */
function irAlHash(h) {
  try {
    history.replaceState(null, "", h || location.pathname);
  } catch (e) {
    /* sin permalink, pero la pagina funciona */
  }
}

/* ============ RENDER DEL DETALLE ============ */
function esc(t) {
  return String(t ?? "").replace(/&(?![a-z#]+;)/gi, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function filaHTML(f, tipo, retardo, indice) {
  const estilo = `style="animation-delay:${retardo}ms;--i:${indice}"`;
  const esLink = Boolean(f.url);
  const externo = /^https?:/i.test(f.url || "") ? ` target="_blank" rel="noopener"` : "";
  const etiqueta = esLink ? "a" : "div";
  const attrs = esLink ? ` href="${esc(f.url)}"${externo}` : "";

  const conValor = tipo === "lista" || tipo === "social";

  let derecha = "";
  if (conValor && (f.valor || f.badge)) {
    const num = f.etiqueta
      ? `<em class="rv-label">${esc(f.etiqueta)}</em><b class="rv-num">${esc(f.valor || "")}</b>`
      : `<span>${esc(f.valor || "")}</span>`;
    derecha = `<div class="row-value">
        ${f.badge ? `<em class="row-badge"><span>${esc(f.badge)}</span></em>` : ""}
        ${num}
      </div>`;
  }

  /* img: "assets/loquesea.png" pinta el retrato dentro del recuadro negro.
     Si no hay img se usan las iniciales de 'icono'. */
  const mini = f.img
    ? `<div class="row-thumb"><img src="${esc(f.img)}" alt="" loading="lazy"></div>`
    : (f.icono ? `<div class="row-thumb"><span>${esc(f.icono)}</span></div>` : "");

  const barra = tipo === "stats"
    ? `<div class="row-bar"><i style="width:${Number(f.nivel) || 0}%;animation-delay:${retardo + 180}ms"></i></div>`
    : "";

  return `<${etiqueta} class="row${esLink ? " is-link" : ""}${f.img ? " con-img" : ""}" ${estilo}${attrs}>
    ${mini}
    ${f.tag ? `<div class="row-tag"><span>${esc(f.tag)}</span></div>` : ""}
    <div class="row-main">
      <div class="row-title">${esc(f.titulo)}</div>
      ${f.desc ? `<div class="row-desc">${esc(f.desc)}</div>` : ""}
      ${barra}
    </div>
    ${derecha}
  </${etiqueta}>`;
}

/* Tarjeta de juego: video de gameplay + que programe + tecnologia */
function juegoHTML(g, retardo, indice) {
  const clips = g.clips || [];
  const c0 = clips[0] || {};
  const tabs = clips.length > 1
    ? `<div class="game-clips">${clips.map((c, n) =>
        `<button class="game-clip${n === 0 ? " on" : ""}" data-src="${esc(c.src)}" data-poster="${esc(c.poster)}">${esc(c.label)}</button>`
      ).join("")}</div>`
    : "";

  return `<article class="game" style="animation-delay:${retardo}ms;--i:${indice}">
    <div class="game-media">
      <video src="${esc(c0.src)}" poster="${esc(c0.poster)}" autoplay muted loop playsinline preload="metadata"></video>
      ${tabs}
    </div>
    <div class="game-info">
      <div class="game-head">
        <span class="game-tag">${esc(g.tag)}</span>
        ${g.estado ? `<span class="game-estado">${esc(g.estado)}</span>` : ""}
      </div>
      <h3 class="game-title">${esc(g.titulo)}</h3>
      <p class="game-pitch">${esc(g.pitch)}</p>
      ${g.rol ? `<p class="game-rol"><b>${esc(g.rol.tag)}</b><span>${esc(g.rol.texto)}</span></p>` : ""}
      <ul class="game-puntos">${(g.puntos || []).map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="chips">${(g.tech || []).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      ${g.link ? `<a class="game-link" href="${esc(g.link.url)}" target="_blank" rel="noopener">${esc(g.link.label)} ↗</a>` : ""}
    </div>
  </article>`;
}

/* Cambiar de clip dentro de una tarjeta */
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest(".game-clip");
  if (!b) return;
  const caja = b.closest(".game-media");
  const v = caja.querySelector("video");
  caja.querySelectorAll(".game-clip").forEach(x => x.classList.toggle("on", x === b));
  v.poster = b.dataset.poster;
  v.src = b.dataset.src;
  v.play().catch(() => {});
  SFX.mover();
});

function render(id) {
  const d = CV[id];
  let html = "";
  let r = 0;

  if (d.tipo === "juegos") {
    (d.juegos || []).forEach((g, i) => { html += juegoHTML(g, r, i); r += 90; });
  }

  if (d.tipo === "texto") {
    html += `<div class="prose" style="animation-delay:0ms">` +
      d.parrafos.map(p => `<p>${p}</p>`).join("") +
      (d.chips ? `<div class="chips">${d.chips.map(c => `<span class="chip">${esc(c)}</span>`).join("")}</div>` : "") +
      `</div>`;
    r = 90;
  }

  (d.filas || []).forEach((f, i) => {
    html += filaHTML(f, d.tipo, r, i);
    r += 65;
  });

  cuerpo.innerHTML = html;
  cuerpo.scrollTop = 0;
}

function mostrarSeccion(i, silencioso = false) {
  cursor = (i + ORDEN.length) % ORDEN.length;
  const id = ORDEN[cursor];

  tabActual.textContent = CV[id].titulo;
  tabPrevLbl.textContent = CV[ORDEN[(cursor - 1 + ORDEN.length) % ORDEN.length]].menu;
  tabNextLbl.textContent = CV[ORDEN[(cursor + 1) % ORDEN.length]].menu;

  render(id);
  moverCursor(cursor, true);
  irAlHash("#" + id);
  contarVisita("seccion/" + id, "Sección: " + CV_ES[id].titulo);
  if (!silencioso) SFX.mover();
}

/* ============ NAVEGACIÓN ENTRE PANTALLAS ============ */
function iniciar() {
  if (vista !== "boot") return;
  SFX.desbloquear();
  $("#bg-video").play().catch(() => {});   // por si el navegador bloqueo el autoplay
  SFX.inicio();
  boot.classList.add("hidden");
  vista = "menu";
  pantallaMenu.hidden = false;

  const destino = location.hash.replace("#", "");
  const i = ORDEN.indexOf(destino);
  if (i >= 0) {
    moverCursor(i, true);
    setTimeout(() => abrir(i, true), 420);
  } else {
    setTimeout(() => moverCursor(0, true), 420);
  }
}

function abrir(i, silencioso = false) {
  if (!silencioso) SFX.abrir();
  vista = "detalle";
  pantallaMenu.hidden = true;
  pantallaDetalle.hidden = false;
  mostrarSeccion(i, true);
}

function volverAlMenu() {
  if (vista !== "detalle") return;
  SFX.volver();
  vista = "menu";
  pantallaDetalle.hidden = true;
  pantallaMenu.hidden = false;
  irAlHash("");
  moverCursor(cursor, true);
}

/* Si un retrato no existe, se quita el recuadro en vez de dejar la imagen rota */
cuerpo.addEventListener("error", (e) => {
  const img = e.target;
  if (!img.matches || !img.matches(".row-thumb img")) return;
  const fila = img.closest(".row");
  img.closest(".row-thumb").remove();
  if (fila) fila.classList.remove("con-img");
}, true);

$("#tab-prev").addEventListener("click", () => mostrarSeccion(cursor - 1));
$("#tab-next").addEventListener("click", () => mostrarSeccion(cursor + 1));
document.querySelectorAll("[data-lang-btn]").forEach(b =>
  b.addEventListener("click", (e) => { e.stopPropagation(); cambiarIdioma(); }));

$("#boot-press").addEventListener("click", iniciar);
boot.addEventListener("click", iniciar);

/* ============ TECLADO ============ */
document.addEventListener("keydown", (e) => {
  const k = e.key;

  if (vista === "boot") {
    if (k !== "Tab") iniciar();
    return;
  }

  if (k.toLowerCase() === "m") { SFX.alternar(); return; }
  if (k.toLowerCase() === "l") { cambiarIdioma(); return; }

  if (vista === "menu") {
    if (k === "ArrowDown" || k === "ArrowRight") { e.preventDefault(); moverCursor((cursor + 1) % ORDEN.length); }
    else if (k === "ArrowUp" || k === "ArrowLeft") { e.preventDefault(); moverCursor((cursor - 1 + ORDEN.length) % ORDEN.length); }
    else if (k === "Enter" || k === " ") { e.preventDefault(); abrir(cursor); }
    else if (/^[1-9]$/.test(k) && Number(k) <= ORDEN.length) { abrir(Number(k) - 1); }
    return;
  }

  if (vista === "detalle") {
    if (k === "ArrowRight") { e.preventDefault(); mostrarSeccion(cursor + 1); }
    else if (k === "ArrowLeft") { e.preventDefault(); mostrarSeccion(cursor - 1); }
    else if (k === "Escape" || k === "Backspace") { e.preventDefault(); volverAlMenu(); }
    else if (/^[1-9]$/.test(k) && Number(k) <= ORDEN.length) { mostrarSeccion(Number(k) - 1); }
  }
});


/* ============ GESTOS (movil) ============ */
/* Deslizar de lado cambia de seccion; deslizar hacia abajo regresa al menu. */
(function gestos() {
  let x0 = 0, y0 = 0, t0 = 0;

  document.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    x0 = t.clientX; y0 = t.clientY; t0 = Date.now();
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (vista !== "detalle") return;
    const t = e.changedTouches[0];
    const dx = t.clientX - x0, dy = t.clientY - y0;
    if (Date.now() - t0 > 700) return;              // demasiado lento, no es gesto

    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      mostrarSeccion(cursor + (dx < 0 ? 1 : -1));   // izquierda = siguiente
    } else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.6 && cuerpo.scrollTop <= 0) {
      volverAlMenu();
    }
  }, { passive: true });
})();

/* ============ RELOJ ============ */
function reloj() {
  const n = new Date();
  $("#corner-day").textContent = UI[lang].dias[n.getDay()];
  $("#corner-clock").textContent =
    String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0");
}
aplicarTextosUI();
setInterval(reloj, 15000);

/* ============ VIDEO DE FONDO ============ */
(function video() {
  const v = $("#bg-video");
  const listo = () => {
    v.classList.add("ready");
    document.body.classList.add("has-video");
  };
  if (v.readyState >= 2) listo();
  v.addEventListener("loadeddata", listo);
  v.play().catch(() => {});
})();


/* ============ ESTADÍSTICAS (GoatCounter) ============
   Panel: https://worst0n1.goatcounter.com
   Cuenta qué secciones abren y qué enlaces pulsan. */
function contarVisita(path, title) {
  try {
    if (window.goatcounter && window.goatcounter.count)
      window.goatcounter.count({ path, title, event: true });
  } catch (e) { /* el contador nunca debe romper la página */ }
}

document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[href]");
  if (!a) return;
  const url = a.getAttribute("href");
  if (/github\.com/.test(url))        contarVisita("clic/github", "Clic: " + url);
  else if (/linkedin\.com/.test(url)) contarVisita("clic/linkedin", "Clic: LinkedIn");
  else if (/^mailto:/.test(url))      contarVisita("clic/email", "Clic: Email");
});
