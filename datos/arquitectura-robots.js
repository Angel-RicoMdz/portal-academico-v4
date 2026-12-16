// Arquitectura de Robots: 4 unidades temáticas, 16 semanas.
// U1-U2: semanas 1–8; U3-U4: semanas 9–16.
window.COURSE_DATA = {
  slug: "arquitectura-robots",
  name: "Arquitectura de Robots",
  category: "ROBÓTICA",
  description:
    "Estructura de manipuladores, transformaciones, cinemática, jacobiano y trayectorias.",
  semester: "Semestre por definir",
  units: [
    {
      id: "u1",
      title: "Fundamentos y geometría de robots",
      weeks: [1, 2, 3, 4],
    },
    {
      id: "u2",
      title: "Transformaciones y cinemática directa",
      weeks: [5, 6, 7, 8],
    },
    {
      id: "u3",
      title: "Cinemática inversa y Jacobiano",
      weeks: [9, 10, 11, 12],
    },
    {
      id: "u4",
      title: "Singularidades, trayectorias y proyecto integrador",
      weeks: [13, 14, 15, 16],
    },
  ],
  weeks: [
    {
      number: 1,
      title: "Introducción a la robótica",
      objective:
        "Identificar los conceptos, aplicaciones y tipos de robots manipuladores.",
      resources: [
        {
          type: "pdf",
          label: "Clase 1 · Introducción",
          url: "../materiales/ar/AR_Clase_1___Introduction (1).pdf",
        },
      ],
    },
    {
      number: 2,
      title: "Robots como dispositivos mecánicos",
      objective:
        "Reconocer los elementos estructurales y los componentes de los manipuladores.",
      resources: [
        {
          type: "pdf",
          label: "Clase 2 · Robots como dispositivos mecánicos",
          url: "../materiales/ar/AR_Clase_2___Robots_as_Mechanical_Devices.pdf",
        },
      ],
    },
    {
      number: 3,
      title: "Geometría de robots I",
      objective:
        "Describir configuraciones geométricas y sistemas de referencia.",
      resources: [
        {
          type: "pdf",
          label: "Clase 3 · Geometría de robots",
          url: "../materiales/ar/AR_Clase_3___THE_GEOMETRY_OF_ROBOTS.pdf",
        },
      ],
    },
    {
      number: 4,
      title: "Geometría de robots II",
      objective:
        "Analizar relaciones geométricas entre articulaciones y eslabones.",
      resources: [
        {
          type: "pdf",
          label: "Clase 4 · Geometría de robots, parte 2",
          url: "../materiales/ar/AR_Clase_4___The_geometry_of_robots_pt_2.pdf",
        },
      ],
    },
    {
      number: 5,
      title: "Transformaciones espaciales y matrices homogéneas",
      objective:
        "Relacionar sistemas de coordenadas mediante transformaciones rígidas.",
      resources: [
        {
          type: "pdf",
          label: "Clase 5 · Transformaciones espaciales",
          url: "../materiales/ar/AR_Clase__5___Spatial_transformations.pdf",
        },
        {
          type: "pdf",
          label: "Clase 6 · Matrices homogéneas",
          url: "../materiales/ar/AR_Clase_6___Homogeneous_matrix.pdf",
        },
      ],
    },
    {
      number: 6,
      title: "Introducción a la cinemática y convención Denavit–Hartenberg",
      objective:
        "Identificar variables articulares y establecer marcos de referencia.",
      resources: [
        {
          type: "pdf",
          label: "Clase 7 · Cinemática",
          url: "../materiales/ar/AR_Clase_7___Kinematics.pdf",
        },
        {
          type: "pdf",
          label: "Clase 8 · Denavit–Hartenberg",
          url: "../materiales/ar/AR_Clase_8___Denavit_Hartenberg__DH_.pdf",
        },
      ],
    },
    {
      number: 7,
      title: "Cinemática directa de un robot SCARA",
      objective: "Aplicar la convención Denavit–Hartenberg al robot SCARA.",
      resources: [
        {
          type: "pdf",
          label: "Clase 9 · SCARA y Denavit–Hartenberg",
          url: "../materiales/ar/AR_Clase_9___Scara_DH.pdf",
        },
      ],
    },
    {
      number: 8,
      title: "Cinemática directa de un manipulador FANUC",
      objective:
        "Desarrollar el modelo de cinemática directa de un robot industrial.",
      resources: [
        {
          type: "pdf",
          label: "Clase 10 · Cinemática y método DH para FANUC",
          url: "../materiales/ar/AR_Clase_10___Kinematics_DH_method_Fanuc.pdf",
        },
      ],
    },
    {
      number: 9,
      title: "Fundamentos de cinemática inversa",
      objective:
        "Analizar el problema de recuperar variables articulares desde una pose deseada.",
      resources: [
        {
          type: "pdf",
          label: "Clase 11 · Cinemática inversa de manipuladores",
          url: "../materiales/ar/AR_Clase_11___Inverse_manipulator_kinematics.pdf",
        },
      ],
    },
    {
      number: 10,
      title: "Cinemática inversa del robot SCARA",
      objective:
        "Resolver ejercicios de cinemática inversa para un manipulador SCARA.",
      resources: [
        {
          type: "pdf",
          label: "Clase 12 · Cinemática inversa SCARA",
          url: "../materiales/ar/AR_Clase_12___Inverse_Robot_SCARA.pdf",
        },
      ],
    },
    {
      number: 11,
      title: "Cinemática inversa: ejercicios y validación",
      objective:
        "Resolver y verificar soluciones de cinemática inversa con casos de prueba.",
      resources: [],
    },
    {
      number: 12,
      title: "Jacobiano del manipulador",
      objective:
        "Relacionar las velocidades articulares con la velocidad del efector final.",
      resources: [],
    },
    {
      number: 13,
      title: "Singularidades y trayectorias articulares",
      objective:
        "Identificar singularidades y plantear trayectorias en espacio articular.",
      resources: [],
    },
    {
      number: 14,
      title: "Planeación e interpolación de trayectorias",
      objective:
        "Comparar interpolación de trayectorias y validar movimientos del robot.",
      resources: [],
    },
    {
      number: 15,
      title: "Proyecto integrador: desarrollo y pruebas",
      objective:
        "Integrar cinemática y planeación de movimiento en el proyecto.",
      resources: [],
    },
    {
      number: 16,
      title: "Proyecto integrador: presentación y evaluación",
      objective: "Documentar, demostrar y evaluar los resultados del proyecto.",
      resources: [],
    },
  ],
  bibliography: [],
};
