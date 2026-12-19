const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const img = (p) => `${base}${p}`;

export const site = {
  nombre: "Chaparra IT Solutions",
  logo: img("/logo1.png"),
  whatsapp: "51910130829", // 51 = Perú, sin espacios ni +
  telefono: "910 130 829",
  zonas: ["Chaparra", "Pampa Huara", "Quicacha", "Achanizo", "Molino", "Arasqui"],
  servicios: [
    {
      titulo: "Cámaras de seguridad",
      texto: "Instalación, configuración y revisión de sistemas de videovigilancia.",
      imagen: img("/Servicios/camaras.jpg"),
      detalles: ["Instalación de cámaras y DVR/NVR", "Cableado y fuentes de poder", "Acceso desde tu celular", "Revisión y mantenimiento"],
    },
    {
      titulo: "Computadoras",
      texto: "Reparación, mantenimiento, formateo y mejoras de rendimiento.",
      imagen: img("/Servicios/pc.jpg"),
      detalles: ["Formateo e instalación de programas", "Limpieza interna y cambio de pasta térmica", "Ampliación de memoria y disco", "Eliminación de virus"],
    },
    {
      titulo: "Laptops",
      texto: "Diagnóstico, cambio de pantalla, batería, disco y limpieza interna.",
      imagen: img("/Servicios/laptop.jpg"),
      detalles: ["Cambio de pantalla, batería y teclado", "Cambio de disco por uno más rápido", "Limpieza y mantenimiento", "Diagnóstico de fallas"],
    },
    {
      titulo: "Impresoras",
      texto: "Reparación, configuración y solución de errores de impresión.",
      imagen: img("/Servicios/impresora.jpg"),
      detalles: ["Configuración por cable y WiFi", "Limpieza de cabezales", "Solución de errores y atascos", "Sistemas de tinta continua"],
    },
    {
      titulo: "Redes e internet",
      texto: "Instalación de WiFi, cableado y mejora de señal en casa o negocio.",
      imagen: img("/Servicios/red.jpg"),
      detalles: ["Instalación de routers y repetidores", "Cableado de red", "Mejora de señal en toda la casa", "Configuración de seguridad"],
    },
    {
      titulo: "Páginas web",
      texto: "Diseño y creación de páginas web modernas para tu negocio.",
      imagen: img("/Servicios/web.jpg"),
      detalles: ["Diseño moderno para celular y PC", "Botón directo a WhatsApp", "Dominio y publicación", "Cambios y actualizaciones"],
    },
  ],
};

export const wsp = (mensaje = "Hola, necesito soporte técnico") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`;


export const horario = "Lunes a sábado, 8:00 a. m. a 7:00 p. m.";

export const clientes = [
  {
    nombre: "I.E. Nuestro Heroes de la Guerra del Pacífico",
    logo: img("/clientes/NHGP.jpg"),
    descripcion: "Soporte técnico y mantenimiento de equipos de oficina.",
    trabajos: [
      { imagen: img("/clientes/empresa1-1.jpg"), titulo: "Instalación de cámaras de seguridad", detalle: "4 cámaras con grabador y acceso desde el celular." },
      { imagen: img("/clientes/empresa1-2.jpg"), titulo: "Mantenimiento de computadoras", detalle: "Limpieza interna y formateo de 6 equipos." },
    ],
  },
  {
    nombre: "Coporacion ADC S.A.C.",
    logo: img("/clientes/adc.jpg"),
    descripcion: "Red de internet y WiFi para todo el local.",
    trabajos: [
      { imagen: img("/clientes/empresa2-1.jpg"), titulo: "Cableado y WiFi", detalle: "Red nueva con señal en todos los ambientes." },
    ],
  },
  {
    nombre: "Municipalidad Provincial de Tacna",
    logo: img("/clientes/munitacna.jpg"),
    descripcion: "Página web y soporte de impresoras.",
    trabajos: [
      { imagen: img("/clientes/empresa3-1.jpg"), titulo: "Página web del negocio", detalle: "Diseño moderno con botón de WhatsApp." },
    ],
  },
];
export const chat = {
  titulo: "Chaparra IT Solutions",
  estado: "Respuestas al instante",
  saludo: "¡Hola! Soy el asistente de Chaparra IT Solutions. ¿En qué te puedo ayudar?",
  menu: ["servicios", "zona", "falla", "precio", "domicilio", "web", "horario", "persona"],
  nodos: {
    servicios: {
      texto: "¿Qué servicios ofrecen?",
      respuesta: `Trabajamos con: ${site.servicios.map((s) => s.titulo).join(", ")}.`,
      wsp: "Hola, quiero información sobre sus servicios",
    },
    zona: {
      texto: "¿Llegan a mi zona?",
      respuesta: "Atendemos en varias zonas. Elige la tuya y te confirmo:",
      zonas: true,
    },
    falla: {
      texto: "Mi equipo tiene un problema",
      respuesta: "Cuéntanos por WhatsApp qué equipo es (cámara, PC, laptop, impresora o red) y qué le pasa. Una foto o video ayuda mucho.",
      wsp: "Hola, mi equipo tiene un problema y necesito ayuda",
    },
    precio: {
      texto: "¿Cuánto cuesta una revisión?",
      respuesta: "El costo depende del equipo y de la falla. Cuéntanos qué ocurre y te damos el precio antes de empezar.",
      wsp: "Hola, quiero saber cuánto cuesta una revisión",
    },
    domicilio: {
      texto: "¿Van a domicilio?",
      respuesta: "Sí, atendemos en tu casa o negocio dentro de nuestras zonas de cobertura.",
      wsp: "Hola, quiero que me visiten a domicilio",
    },
    web: {
      texto: "Quiero una página web",
      respuesta: "Creamos páginas web modernas para negocios, con botón de WhatsApp y listas para publicar. Cuéntanos de tu negocio.",
      wsp: "Hola, quiero una página web para mi negocio",
    },
    horario: {
      texto: "¿Cuál es el horario?",
      respuesta: "Atendemos de lunes a sábado, de 8:00 a. m. a 7:00 p. m.",
    },
    persona: {
      texto: "Hablar con una persona",
      respuesta: "Claro, te atendemos directamente por WhatsApp.",
      wsp: "Hola, quisiera hablar con una persona",
    },
  },
};