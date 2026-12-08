
const portfolioData = {
    personal: {
        nombre: "Andres Esteban Benitez",
        titulo: "Desarrollador de Software",
        saludo: "Bienvenido Este es mi rincón digital. Mirá en qué estuve trabajando y charlemos sobre cómo impulsar tu próximo proyecto.",
        sobreMi: "Técnico en Programación egresado de la UTN. Más allá de cualquier lenguaje, lo que me mueve es la lógica detrás de los sistemas: entender cómo conectar las piezas, estructurar bien los datos y resolver problemas reales con código claro, ordenado y pensado para durar.",
        
         datosSobreMi: [
        {
            icono: "🎓",
            titulo: "Formación",
            principal: "Técnico en Programación",
            detalle: "UTN FRGP"
        },
        {
            icono: "💻",
            titulo: "Enfoque",
            principal: "Desarrollo Full Stack",
            detalle: ".NET / React / TypeScript"
        },
        {
            icono: "⚡",
            titulo: "Objetivo",
            principal: "Crecimiento Profesional",
            detalle: "Aprendizaje continuo"
        }
    ]
    },

    skills: [
    { 
        nombre: "C++", 
        imagen: "Imagenes/c.png",
        categoria: "Lenguaje"
    },
    { 
        nombre: "C#", 
        imagen: "Imagenes/csharpU.png",
        categoria: "Lenguaje"
    },
     { 
        nombre: ".NET", 
        imagen: "Imagenes/dotnet.png",
        categoria: "Plataforma"
    },

    {
        nombre: "React",
        imagen: "Imagenes/react.png",
        categoria: "Frontend"
    },
    {
        nombre: "TypeScript",
        imagen: "Imagenes/typescript.png",
        categoria: "Lenguaje"
    },
    {
        nombre: "ASP.NET",
        imagen: "Imagenes/aspnet.png",
        categoria: "Framework Web"
    },
    {
        nombre: "API REST",
        imagen: "Imagenes/api-rest.png",
        categoria: "Backend"
    },
    { 
        nombre: "SQL Server", 
        imagen: "Imagenes/sqlserver.png",
        categoria: "Base de datos"
    },
    { 
        nombre: "MySQL", 
        imagen: "Imagenes/mysql.png",
        categoria: "Base de datos"
    },

    { 
        nombre: "Java", 
        imagen: "Imagenes/java.png",
        categoria: "Lenguaje"
    },
    { 
        nombre: "HTML5", 
        imagen: "Imagenes/html-5.png",
        categoria: "Frontend"
    },
    { 
        nombre: "CSS3", 
        imagen: "Imagenes/css-3.png",
        categoria: "Frontend"
    },
    { 
        nombre: "JavaScript", 
        imagen: "Imagenes/JavaScript-logo.png",
        categoria: "Frontend"
    },
     { 
        nombre: "Tailwind CSS", 
        imagen: "Imagenes/tailwind.png",
        categoria: "Frontend"
    },
    { 
        nombre: "Bootstrap", 
        imagen: "Imagenes/bootstrap.png",
        categoria: "Frontend"
    },

    { 
        nombre: "Git / GitHub", 
        imagen: "Imagenes/github.png",
        categoria: "Herramienta"
    }


],

    proyectos: [
        {
        titulo: "Brotai",
        descripcion: "Sitio web responsive de servicios de jardinería,  orientado a la digitalización de servicios y la integración con WhatsApp.",

        imagenes: [
            "Imagenes/brotai1.png",
            "Imagenes/brotai2.png",
            "Imagenes/brotai3.png"
        ],

        tags: ["React", "TypeScript", "Tailwind CSS"],
        github: ""
    },
    {
        titulo: "Sublipoint",
        descripcion: "Proyecto de comercio electrónico de indumentaria, con catálogo de productos, categorías, filtros, buscador y carrito de compras.",

        imagenes: [
            "Imagenes/sublipoint1.png",
            "Imagenes/sublipoint2.png",
            "Imagenes/sublipoint3.png"
        ],

        tags: ["React", "TypeScript", "Tailwind CSS", "API REST"],
        github: ""
    },
    {
        titulo: "Ruvexal Logística",
        descripcion: "Proyecto de una aplicación Full Stack para la gestión logística, administración de clientes, seguimiento de envíos y estados de entrega.",

        imagenes: [
            "Imagenes/ruvexal1.png",
            "Imagenes/ruvexal2.png",
            "Imagenes/ruvexal3.png"
        ],

        tags: ["React", "TypeScript", "C#", ".NET", "SQL Server", "API REST"],
        github: ""
    },
    {
        titulo: "ProyectaComercio",
        descripcion: "Sistema web de gestión comercial e inventario para agro/jardinería. Permite administrar productos, ventas, compras, clientes y proveedores, con vistas diferenciadas según el rol del usuario, alertas de stock bajo y generación de reportes en PDF.",
        
        imagenes: [
            "Imagenes/Proyecta comercio.png",
            "Imagenes/Proyectacomercio1.png",
            "Imagenes/Proyectacomercio2.png",
            "Imagenes/Proyectacomercio3.png",
            "Imagenes/Proyectacomercio4.png"
        ],

        tags: ["C#", "ASP.NET", "SQL Server", "Bootstrap"],
        github: "https://github.com/AndresBenz/ProyectaComercio.git"
    },

    {
    titulo: "Tienda Mundo Shop",
    descripcion: "Aplicación web de catálogo de productos y carrito de compras desarrollada en equipo con compañeros. Utilizamos C# y ASP.NET Web Forms sobre .NET Framework 4.8, con SQL Server para almacenar artículos, marcas, categorías e imágenes. Permite buscar productos, consultar sus detalles y agregarlos al carrito.",

    imagenes: [
        "Imagenes/Mundoshop.png",
        "Imagenes/Mundoshop1.png",
        "Imagenes/Mundoshop2.png"
    ],

    tags: ["C#", "ASP.NET Web Forms", ".NET Framework", "SQL Server"],
    github: "https://github.com/AndresBenz/Tp-Carrito-equipo-O1.git"
},

    {
        titulo: "PlantasSabias",
        descripcion: "Sitio web educativo y comercial sobre jardinería y cuidado botánico, desarrollado con HTML5 y CSS3, con diseño orientado a una navegación simple y clara.",

        imagenes: [
            "Imagenes/PlantaSabias.png",
            "Imagenes/PlantasSabias.png",
            "Imagenes/PlantasSabias1.png",
            "Imagenes/PlantasSabias2.png"
        ],

        tags: ["HTML5", "CSS3"],
        github: "https://github.com/AndresBenz/PlantasSabias.git"
    },

    {
        titulo: "Aterrizar.com",
        descripcion: "Proyecto web académico de una etapa anterior de mi formación, desarrollado junto a dos compañeros de la facultad con ASP.NET y C#, utilizando SQL Server como base de datos.",

        imagenes: [
            "Imagenes/aterrizar1.png",
            "Imagenes/aterrizar2.png",
            "Imagenes/aterrizar3.png",
            "Imagenes/aterrizar4.png"
        ],

        tags: ["ASP.NET", "C#", "SQL Server"],
        github: "https://github.com/AndresBenz/Aterrizar.com.git"
    }
    ],

    contacto: {
    subtitulo: "CONTACTO",

    titulo: "Trabajemos",
    tituloDestacado: "juntos",

    

    miniTitulo: "HABLEMOS",

    pregunta: "¿Tenés una idea",
    preguntaDestacada: "en mente?",

    texto: "Si querés contactarme por una oportunidad laboral, proyecto o colaboración, completá el formulario y el mensaje llegará directamente a mi correo."
},

    redes: {
    github: "https://github.com/AndresBenz",
    linkedin: "https://www.linkedin.com/in/andres-esteban-benitez"
},

cv: {
    texto: "Descargar CV",
    archivo: "Imagenes/CV-Andres-Benitez.pdf"
},

};
