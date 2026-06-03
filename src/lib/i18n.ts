export type Language = 'es' | 'en' | 'ca';

export interface SkillItem {
  name: string;
  level: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  iconBg: string;
  progressBg: string;
  textColor: string;
  items: SkillItem[];
}

export const translations = {
  es: {
    nav: {
      about: "Sobre mí",
      skills: "Habilidades",
      projects: "Proyectos",
      experience: "Experiencia",
      contact: "Contacto",
      hire: "Contáctame"
    },
    hero: {
      badge: "Comprometido profesionalmente & en constante evolución",
      titlePre: "Hola, soy",
      titlePost: "Pedro Manuel Silva",
      desc: "Desarrollador Full Stack especializado en construir aplicaciones robustas, escalables y eficientes. Centrado en la arquitectura backend, el diseño y optimización de bases de datos, e interfaces interactivas con excelente rendimiento.",
      ctaTalk: "Hablemos de tu proyecto",
      ctaView: "Ver Experiencia",
      subtitle: "Desarrollo y diseño moderno"
    },
    terminal: {
      welcome: "// Presiona los botones de abajo para ver mis cualidades",
      profile: {
        title: "// Perfil Profesional",
        name: "Nombre: 'Pedro Manuel Silva Fernandez'",
        role: "Rol: 'Full Stack Developer'",
        passion: "Pasión: '.NET, React y Bases de Datos'",
        status: "Estado: 'Evolucionando constantemente'"
      },
      stack: {
        title: "// Stack Tecnológico Principal",
        front: "Frontend: ['HTML/CSS', 'JS/TS', 'React', 'Next.js']",
        back: "Backend: ['.NET', 'Python', 'Node.js']",
        tools: "BBDD: ['SQL Server', 'MySQL', 'PostgreSQL']"
      },
      vision: {
        title: "// Misión & Valores",
        mission: "Misión: 'Crear software de alta calidad que aporte valor'",
        quality: "Calidad: 'Buenas prácticas, legibilidad y rendimiento'",
        learning: "Aprendizaje: 'Evolución técnica constante'"
      }
    },
    about: {
      tag: "CONÓCEME MEJOR",
      titlePre: "Comprometido con la",
      titlePost: "Excelencia Técnica",
      titleMid: " y la innovación",
      desc1: "Me considero un apasionado del desarrollo de software que combina habilidades sólidas tanto en el ecosistema Frontend como en el robusto mundo del Backend y las Bases de Datos. Siempre con el enfoque de entregar un código limpio, legible y con alta cobertura de pruebas.",
      desc2: "Mi misión es ayudar a los equipos y proyectos a escalar mediante el desarrollo de aplicaciones web interactivas utilizando arquitecturas modernas, bases de datos optimizadas y flujos ágiles de trabajo.",
      cardTitle: "Pedro Manuel Silva F.",
      cardDesc: "Listo para integrarse a equipos dinámicos y aportar valor en el desarrollo de arquitecturas de software de alto rendimiento.",
      perk1Title: "Desarrollo Ágil",
      perk1Desc: "Entregas continuas de valor y adaptabilidad.",
      perk2Title: "Seguridad Primero",
      perk2Desc: "Prácticas seguras de codificación y protección de datos."
    },
    skills: {
      tag: "ESPECIFICACIONES TÉCNICAS",
      title: "Mi Arsenal Tecnológico",
      desc: "Dominio de tecnologías clave que impulsan el desarrollo moderno en toda la pila tecnológica.",
      categories: [
        {
          title: "Frontend Stack",
          icon: "fab fa-react",
          iconBg: "bg-cyan-500/10 text-cyan-500",
          progressBg: "bg-cyan-500",
          textColor: "text-cyan-500",
          items: [
            { name: "HTML / CSS", level: "100%" },
            { name: "JavaScript / TypeScript", level: "90%" },
            { name: "React / Next.js", level: "86%" }
          ]
        },
        {
          title: "Backend Stack",
          icon: "fas fa-code",
          iconBg: "bg-emerald-500/10 text-emerald-500",
          progressBg: "bg-emerald-500",
          textColor: "text-emerald-500",
          items: [
            { name: ".NET / C#", level: "94%" },
            { name: "Python", level: "88%" },
            { name: "Node.js", level: "80%" }
          ]
        },
        {
          title: "Bases de Datos (BBDD)",
          icon: "fas fa-database",
          iconBg: "bg-amber-500/10 text-amber-500",
          progressBg: "bg-amber-500",
          textColor: "text-amber-500",
          items: [
            { name: "SQL Server", level: "90%" },
            { name: "MySQL", level: "88%" },
            { name: "PostgreSQL", level: "85%" }
          ]
        },
        {
          title: "DevOps & Cloud",
          icon: "fas fa-server",
          iconBg: "bg-indigo-500/10 text-indigo-500",
          progressBg: "bg-indigo-500",
          textColor: "text-indigo-500",
          items: [
            { name: "Github Release Manager", level: "90%" },
            { name: "GitHub Actions & CI/CD", level: "88%" },
            { name: "Flujos de Trabajo y Automatización", level: "85%" }
          ]
        }
      ] as SkillCategory[]
    },
    projects: {
      tag: "PORTAFOLIO",
      title: "Proyectos Recientes",
      desc: "Una selección de mis trabajos más relevantes, combinando interfaces interactivas con infraestructuras sólidas.",
      filters: {
        all: "Todos",
        frontend: "Frontend",
        backend: "Backend / API",
        fullstack: "Full Stack"
      },
      items: [] as any[]
    },
    experience: {
      tag: "TRAYECTORIA",
      title: "Experiencia Profesional",
      desc: "Mi trayectoria profesional desarrollando software de calidad y escalable.",
      items: [
        {
          date: "Sept. 2023 - Actualidad",
          role: "Senior Full Stack Developer",
          company: "Pasiona (En remoto)",
          desc: "Desarrollo y mantenimiento de aplicaciones de alto rendimiento. Especializado en backend con .NET y C#, diseño y optimización de bases de datos relacionales con Microsoft SQL Server, y control de versiones con Git."
        },
        {
          date: "Sept. 2022 - Ago. 2023",
          role: "Junior Software Developer",
          company: "Pasiona",
          desc: "Formación Profesional Dual enfocada en desarrollo en el ecosistema .NET, colaborando en proyectos reales de la empresa y consolidando buenas prácticas de desarrollo."
        },
        {
          date: "Dic. 2020 - May. 2021",
          role: "Técnico informático",
          company: "AlertaPhone (Contrato de prácticas)",
          desc: "Contrato de prácticas como ayudante informático en Barcelona. Resolución de incidencias de hardware y software, atención al cliente y gestión de bases de datos."
        }
      ]
    },
    education: {
      items: [
        {
          date: "Sept. 2021 - Jun. 2023",
          title: "CFGS en Desarrollo de Aplicaciones Web (DAW)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Ciclo Formativo de Grado Superior especializado en programación web, diseño de bases de datos y despliegue de aplicaciones. Calificación: 9.0"
        },
        {
          date: "Ene. 2019 - May. 2021",
          title: "CFGM en Sistemas Microinformáticos y Redes (SMR)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Instalación, configuración y mantenimiento de sistemas microinformáticos, redes locales y soporte técnico. Calificación: 8.40"
        },
        {
          date: "Dic. 2018 - Jun. 2019",
          title: "Educación Secundaria Obligatoria (ESO)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Finalización de la educación secundaria obligatoria. Calificación: 8.60"
        },
        {
          date: "Sept. 2015 - Dic. 2018",
          title: "Educación Secundaria Obligatoria (ESO)",
          institution: "Colegio La Milagrosa",
          desc: "Cursado en Málaga. A finales de 2018 me trasladé a Barcelona, finalizando los estudios de secundaria en el Institut d'FP de Badia del Vallès."
        }
      ]
    },
    certifications: {
      items: [
        {
          title: "Business English B1",
          issuer: "LinguaTracks",
          date: "Dic. 2022",
          credentialId: "7rtrxlhu7v"
        }
      ]
    },
    contact: {
      tag: "CONECTA CONMIGO",
      title: "¿Hablamos de tu nuevo proyecto?",
      desc: "Estoy listo para aportar valor tecnológico a tu equipo o proyecto desde el primer día. Escríbeme y agendemos una llamada de cortesía para ver los detalles.",
      form: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        project: "Tipo de Proyecto",
        projectPlaceholder: "Ej. Desarrollo SaaS / Backend / Landing Page",
        message: "Tu Mensaje o Idea",
        submit: "Enviar Propuesta",
        placeholderName: "Tu nombre",
        placeholderEmail: "tuemail@ejemplo.com",
        placeholderMessage: "Describe brevemente tu proyecto, objetivos y plazos..."
      },
      options: {
        whatsappTitle: "Escríbeme por WhatsApp",
        whatsappDesc: "Respuesta inmediata",
        emailTitle: "Escríbeme por Email",
        emailDesc: "Respuesta en menos de 24 horas",
        linkedinTitle: "Hablemos por LinkedIn",
        linkedinDesc: "Red profesional"
      },
      feedback: {
        sending: "Procesando tu propuesta...",
        success: "¡Muchas gracias! Tu mensaje ha sido enviado con éxito."
      }
    },
    footer: {
      rights: "Todos los derechos reservados."
    }
  },
  en: {
    nav: {
      about: "About Me",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      hire: "Contact Me"
    },
    hero: {
      badge: "Professionally committed & constantly evolving",
      titlePre: "Hello, I am",
      titlePost: "Pedro Manuel Silva",
      desc: "Full Stack Developer specialized in building robust, scalable, and efficient applications. Focused on backend architecture, database design and optimization, and interactive interfaces with excellent performance.",
      ctaTalk: "Let's talk about your project",
      ctaView: "View Experience",
      subtitle: "Modern development & design"
    },
    terminal: {
      welcome: "// Press the buttons below to see my profile info",
      profile: {
        title: "// Professional Profile",
        name: "Name: 'Pedro Manuel Silva Fernandez'",
        role: "Role: 'Full Stack Developer'",
        passion: "Passion: '.NET, React & Databases'",
        status: "Status: 'Constantly evolving'"
      },
      stack: {
        title: "// Core Tech Stack",
        front: "Frontend: ['HTML/CSS', 'JS/TS', 'React', 'Next.js']",
        back: "Backend: ['.NET', 'Python', 'Node.js']",
        tools: "BBDD: ['SQL Server', 'MySQL', 'PostgreSQL']"
      },
      vision: {
        title: "// Mission & Values",
        mission: "Mission: 'To build high-quality software that delivers value'",
        quality: "Quality: 'Best practices, readability, and performance'",
        learning: "Learning: 'Constant technical evolution'"
      }
    },
    about: {
      tag: "GET TO KNOW ME",
      titlePre: "Committed to",
      titlePost: "Technical Excellence",
      titleMid: " and innovation",
      desc1: "I consider myself a software development enthusiast who combines solid skills in both the Frontend ecosystem and the robust Backend and Database worlds. Always focusing on delivering clean, readable, and highly tested code.",
      desc2: "My mission is to help teams and projects scale by building interactive web applications using modern architectures, optimized databases, and agile workflows.",
      cardTitle: "Pedro Manuel Silva F.",
      cardDesc: "Ready to integrate into dynamic teams and bring value in building high-performance software architectures.",
      perk1Title: "Agile Development",
      perk1Desc: "Continuous delivery of value and adaptability.",
      perk2Title: "Security First",
      perk2Desc: "Secure coding practices and data protection."
    },
    skills: {
      tag: "TECHNICAL SPECS",
      title: "My Tech Stack",
      desc: "Proficiency in core technologies that power modern development across the entire tech ecosystem.",
      categories: [
        {
          title: "Frontend Stack",
          icon: "fab fa-react",
          iconBg: "bg-cyan-500/10 text-cyan-500",
          progressBg: "bg-cyan-500",
          textColor: "text-cyan-500",
          items: [
            { name: "HTML / CSS", level: "95%" },
            { name: "JavaScript / TypeScript", level: "90%" },
            { name: "React / Next.js", level: "88%" }
          ]
        },
        {
          title: "Backend Stack",
          icon: "fas fa-code",
          iconBg: "bg-emerald-500/10 text-emerald-500",
          progressBg: "bg-emerald-500",
          textColor: "text-emerald-500",
          items: [
            { name: ".NET / C#", level: "92%" },
            { name: "Python", level: "85%" },
            { name: "Node.js", level: "87%" }
          ]
        },
        {
          title: "Databases (DB)",
          icon: "fas fa-database",
          iconBg: "bg-amber-500/10 text-amber-500",
          progressBg: "bg-amber-500",
          textColor: "text-amber-500",
          items: [
            { name: "SQL Server", level: "90%" },
            { name: "MySQL", level: "88%" },
            { name: "PostgreSQL", level: "85%" }
          ]
        },
        {
          title: "DevOps & Cloud",
          icon: "fas fa-server",
          iconBg: "bg-indigo-500/10 text-indigo-500",
          progressBg: "bg-indigo-500",
          textColor: "text-indigo-500",
          items: [
            { name: "Release Manager on GitHub", level: "90%" },
            { name: "GitHub Actions & CI/CD", level: "88%" },
            { name: "Workflows & Automation", level: "85%" }
          ]
        }
      ] as SkillCategory[]
    },
    projects: {
      tag: "PORTFOLIO",
      title: "Recent Projects",
      desc: "A selection of my most relevant works, combining interactive interfaces with robust infrastructures.",
      filters: {
        all: "All",
        frontend: "Frontend",
        backend: "Backend / API",
        fullstack: "Full Stack"
      },
      items: [] as any[]
    },
    experience: {
      tag: "PATHWAY",
      title: "Professional Experience",
      desc: "My career path developing high-quality, scalable software.",
      items: [
        {
          date: "Sept. 2023 - Present",
          role: "Senior Full Stack Developer",
          company: "Pasiona (Remote)",
          desc: "Development and maintenance of robust and scalable architectures. Specialized focus on backend development with .NET and C#, database design and tuning with Microsoft SQL Server, and version control with Git."
        },
        {
          date: "Sept. 2022 - Aug. 2023",
          role: "Junior Software Developer",
          company: "Pasiona",
          desc: "Dual Vocational Training focused on software development within the .NET ecosystem, participating in real corporate projects and cementing clean coding practices."
        },
        {
          date: "Dec. 2020 - May 2021",
          role: "IT Technician",
          company: "AlertaPhone (Internship)",
          desc: "Internship contract as an IT assistant in Barcelona. Resolved software and hardware incidents, provided customer support, and managed database queries."
        }
      ]
    },
    education: {
      items: [
        {
          date: "Sept. 2021 - Jun. 2023",
          title: "Vocational Higher Degree in Web Application Development (DAW)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Higher vocational training specialized in web programming, database design, and software deployment. GPA: 9.0/10"
        },
        {
          date: "Jan. 2019 - May 2021",
          title: "Vocational Intermediate Degree in Microcomputer Systems and Networks (SMR)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Installation, configuration, and maintenance of microcomputer systems, local networks, and tech support. GPA: 8.40/10"
        },
        {
          date: "Dec. 2018 - Jun. 2019",
          title: "Compulsory Secondary Education (ESO)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Completion of compulsory secondary education. GPA: 8.60/10"
        },
        {
          date: "Sept. 2015 - Dec. 2018",
          title: "Compulsory Secondary Education (ESO)",
          institution: "Colegio La Milagrosa",
          desc: "Completed in Malaga. In late 2018, I moved to Barcelona and finished my secondary studies at the Institut d'FP de Badia del Vallès."
        }
      ]
    },
    certifications: {
      items: [
        {
          title: "Business English B1",
          issuer: "LinguaTracks",
          date: "Dec. 2022",
          credentialId: "7rtrxlhu7v"
        }
      ]
    },
    contact: {
      tag: "GET IN TOUCH",
      title: "Let's discuss your next project",
      desc: "I am ready to bring technology value to your team or project from day one. Write to me and let's schedule a courtesy call to discuss details.",
      form: {
        name: "Full Name",
        email: "Email Address",
        project: "Project Type",
        projectPlaceholder: "e.g. SaaS Development / Backend / Landing Page",
        message: "Your Message or Idea",
        submit: "Send Proposal",
        placeholderName: "Your name",
        placeholderEmail: "youremail@example.com",
        placeholderMessage: "Briefly describe your project, objectives, and timeline..."
      },
      options: {
        whatsappTitle: "Message on WhatsApp",
        whatsappDesc: "Immediate response",
        emailTitle: "Write an Email",
        emailDesc: "Response in less than 24 hours",
        linkedinTitle: "Connect on LinkedIn",
        linkedinDesc: "Professional network"
      },
      feedback: {
        sending: "Processing your proposal...",
        success: "Thank you very much! Your message has been sent successfully."
      }
    },
    footer: {
      rights: "All rights reserved."
    }
  },
  ca: {
    nav: {
      about: "Sobre mi",
      skills: "Habilitats",
      projects: "Projectes",
      experience: "Experiència",
      contact: "Contacte",
      hire: "Contacta'm"
    },
    hero: {
      badge: "Compromès professionalment i en constant evolució",
      titlePre: "Hola, sóc",
      titlePost: "Pedro Manuel Silva",
      desc: "Desenvolupador Full Stack especialitzat en la construcció d'aplicacions robustes, escalables i eficients. Centrat en l'arquitectura backend, el disseny i l'optimització de bases de dades, i interfícies interactives amb excel·lent rendiment.",
      ctaTalk: "Parlem del teu projecte",
      ctaView: "Veure Experiència",
      subtitle: "Desenvolupament i disseny modern"
    },
    terminal: {
      welcome: "// Prem els botons de sota per veure el meu perfil",
      profile: {
        title: "// Perfil Professional",
        name: "Nom: 'Pedro Manuel Silva Fernandez'",
        role: "Rol: 'Full Stack Developer'",
        passion: "Passió: '.NET, React i Bases de Dades'",
        status: "Estat: 'Evolucionant constantment'"
      },
      stack: {
        title: "// Stack Tecnològic Principal",
        front: "Frontend: ['HTML/CSS', 'JS/TS', 'React', 'Next.js']",
        back: "Backend: ['.NET', 'Python', 'Node.js']",
        tools: "BBDD: ['SQL Server', 'MySQL', 'PostgreSQL']"
      },
      vision: {
        title: "// Missió i Valors",
        mission: "Missió: 'Crear programari d'alta qualitat que aporti valor'",
        quality: "Qualitat: 'Bones pràctiques, llegibilitat i rendiment'",
        learning: "Aprenentatge: 'Evolució tècnica constant'"
      }
    },
    about: {
      tag: "CONEIX-ME MILLOR",
      titlePre: "Compromès amb l'",
      titlePost: "Excel·lència Tècnica",
      titleMid: " i la innovació",
      desc1: "Em considero un apassionat del desenvolupament de programari que combina habilitats sòlides tant en l'ecosistema Frontend com en el robust món del Backend i les Bases de Dades. Sempre amb l'enfocament de lliurar un codi net, llegible i amb alta cobertura de proves.",
      desc2: "La meva missió és ajudar els equips i projectes a escalar mitjançant el desenvolupament d'aplicacions web interactives utilitzant arquitectures modernes, bases de dades optimitzades i fluxos de treball àgils.",
      cardTitle: "Pedro Manuel Silva F.",
      cardDesc: "Llest per integrar-se a equips dinàmics i aportar valor en el desenvolupament d'arquitectures de programari d'alt rendiment.",
      perk1Title: "Desenvolupament Àgil",
      perk1Desc: "Lliuraments continus de valor i adaptabilitat.",
      perk2Title: "Seguretat Primer",
      perk2Desc: "Pràctiques segures de codificació i protecció de dades."
    },
    skills: {
      tag: "ESPECIFICACIONS TÈCNIQUES",
      title: "El meu Arsenal Tecnològic",
      desc: "Domini de tecnologies clau que impulsen el desenvolupament modern a tota la pila tecnològica.",
      categories: [
        {
          title: "Frontend Stack",
          icon: "fab fa-react",
          iconBg: "bg-cyan-500/10 text-cyan-500",
          progressBg: "bg-cyan-500",
          textColor: "text-cyan-500",
          items: [
            { name: "HTML / CSS", level: "95%" },
            { name: "JavaScript / TypeScript", level: "90%" },
            { name: "React / Next.js", level: "88%" }
          ]
        },
        {
          title: "Backend Stack",
          icon: "fas fa-code",
          iconBg: "bg-emerald-500/10 text-emerald-500",
          progressBg: "bg-emerald-500",
          textColor: "text-emerald-500",
          items: [
            { name: ".NET / C#", level: "92%" },
            { name: "Python", level: "85%" },
            { name: "Node.js", level: "87%" }
          ]
        },
        {
          title: "Bases de Dades (BBDD)",
          icon: "fas fa-database",
          iconBg: "bg-amber-500/10 text-amber-500",
          progressBg: "bg-amber-500",
          textColor: "text-amber-500",
          items: [
            { name: "SQL Server", level: "90%" },
            { name: "MySQL", level: "88%" },
            { name: "PostgreSQL", level: "85%" }
          ]
        },
        {
          title: "DevOps & Cloud",
          icon: "fas fa-server",
          iconBg: "bg-indigo-500/10 text-indigo-500",
          progressBg: "bg-indigo-500",
          textColor: "text-indigo-500",
          items: [
            { name: "Release Manager a GitHub", level: "90%" },
            { name: "GitHub Actions & CI/CD", level: "88%" },
            { name: "Fluxos de Treball i Automatització", level: "85%" }
          ]
        }
      ] as SkillCategory[]
    },
    projects: {
      tag: "PORTAFOLI",
      title: "Projectes Recents",
      desc: "Una selecció dels meus treballs més rellevants, combinant interfícies interactives amb infraestructures sòlides.",
      filters: {
        all: "Tots",
        frontend: "Frontend",
        backend: "Backend / API",
        fullstack: "Full Stack"
      },
      items: [] as any[]
    },
    experience: {
      tag: "TRAJECTÒRIA",
      title: "Experiència Professional",
      desc: "La meva trajectòria professional desenvolupant programari de qualitat i escalable.",
      items: [
        {
          date: "Sept. 2023 - Actualitat",
          role: "Senior Full Stack Developer",
          company: "Pasiona (En remot)",
          desc: "Desenvolupament i manteniment d'arquitectures escalables i robustes. Enfocament especialitzat en desenvolupament backend amb .NET i C#, disseny i optimització de bases de dades amb Microsoft SQL Server, i control de versions amb Git."
        },
        {
          date: "Sept. 2022 - Ago. 2023",
          role: "Junior Software Developer",
          company: "Pasiona",
          desc: "Formació Professional Dual enfocada en desenvolupament en l'ecosistema .NET, col·laborant en projectes reals de l'empresa i consolidant bones pràctiques de desenvolupament."
        },
        {
          date: "Des. 2020 - Maig 2021",
          role: "Tècnic informàtic",
          company: "AlertaPhone (Contracte de pràctiques)",
          desc: "Contracte de pràctiques com a ajudant informàtic a Barcelona. Resolució d'incidències de maquinari i programari, atenció al client i gestió de bases de dades."
        }
      ]
    },
    education: {
      items: [
        {
          date: "Sept. 2021 - Juny 2023",
          title: "Cicle Formatiu de Grau Superior en Desenvolupament d'Aplicacions Web (DAW)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Cicle Formatiu de Grau Superior especialitzat en programació web, disseny de bases de dades i desplegament d'aplicacions. Calificació: 9.0"
        },
        {
          date: "Gen. 2019 - Maig 2021",
          title: "Cicle Formatiu de Grau Mitjà en Sistemes Microinformàtics i Xarxes (SMR)",
          institution: "Institut d'FP de Xarxes (SMR)",
          desc: "Instal·lació, configuració i manteniment de sistemes microinformàtics, xarxes locals i suport tècnic. Calificació: 8.40"
        },
        {
          date: "Des. 2018 - Juny 2019",
          title: "Educació Secundària Obligatòria (ESO)",
          institution: "Institut d'FP de Badia del Vallès",
          desc: "Finalització de l'educació secundària obligatòria. Calificació: 8.60"
        },
        {
          date: "Sept. 2015 - Des. 2018",
          title: "Educació Secundària Obligatòria (ESO)",
          institution: "Colegio La Milagrosa",
          desc: "Cursat a Màlaga. A finals de 2018 em vaig traslladar a Barcelona, finalitzant els estudis de secundària a l'Institut d'FP de Badia del Vallès."
        }
      ]
    },
    certifications: {
      items: [
        {
          title: "Business English B1",
          issuer: "LinguaTracks",
          date: "Des. 2022",
          credentialId: "7rtrxlhu7v"
        }
      ]
    },
    contact: {
      tag: "CONECTA AMB MI",
      title: "Parlem del teu nou projecte?",
      desc: "Estic llest per aportar valor tecnològic al teu equip o projecte des del primer dia. Escriu-me i programem una trucada de cortesia per veure els detalls.",
      form: {
        name: "Nom Complet",
        email: "Correu Electrònic",
        project: "Tipus de Projecte",
        projectPlaceholder: "Ex. Desenvolupament SaaS / Backend / Landing Page",
        message: "El teu Missatge o Idea",
        submit: "Enviar Proposta",
        placeholderName: "El teu nom",
        placeholderEmail: "elteuemail@ejemple.com",
        placeholderMessage: "Descriu breument el teu projecte, objectius i terminis..."
      },
      options: {
        whatsappTitle: "Escriu-me per WhatsApp",
        whatsappDesc: "Resposta immediata",
        emailTitle: "Escriu-me per Email",
        emailDesc: "Resposta en menys de 24 hores",
        linkedinTitle: "Parlem per LinkedIn",
        linkedinDesc: "Xarxa professional"
      },
      feedback: {
        sending: "Processant la teva proposta...",
        success: "Moltes gràcies! El teu missatge s'ha enviat amb èxit."
      }
    },
    footer: {
      rights: "Tots els drets reservats."
    }
  }
};
