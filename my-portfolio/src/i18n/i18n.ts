import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Gallery from "../assets/images/strigger.png";
import imgShop from "../assets/images/exampleShop.png";
import imgMiniThesis from "../assets/images/mini_proyecto_003.png";

const resources = {
  en: {
    translation: {
      nav: {
        about: "About Me",
        tech: "Technologies",
        projects: "Projects",
        contact: "Contact",
      },
      hero: {
        intro: "Hi! I am",
        name: "Isaac Villafuerte",
        desc: "Web and Software Developer",
      },
      aboutMe: {
        mainTitle: "A little bit about me",
        sections: [
          {
            title: "Beginnings",
            desc: [
              "It all started in my free time with a Hello World tutorial on YouTube.",
              "That initial search led me to explore web development and eventually turn programming into my career.",
            ],
          },
          {
            title: "Present",
            desc: [
              "I finished my Software Development studies at Cibertec and am currently in the process of getting my degree.",
              "I build modular ERP systems with TypeScript and tailor them to what each client asks for.",
            ],
          },
          {
            title: "Fun Facts",
            desc: [
              "My favorite hobby is swimming, especially during the summer. I tried swimming once in winter, never again.",
              "Writing plain JavaScript without TypeScript feels weird to me now.",
              "Souls-like games stress me out quite a bit, but I love them.",
            ],
          },
        ],
      },
      technologies: {
        mainTitle: "Technologies",
        stack: [
          {
            category: "Front-end",
            skills: ["HTML", "React", "JavaScript", "TypeScript", "Next.js"],
          },
          {
            category: "Styling and design",
            skills: ["CSS", "Tailwind", "Sass"],
          },
          {
            category: "Back-end and databases",
            skills: [
              "C# - ASP.NET MVC",
              "Java",
              "Node.js",
              "PostgreSQL",
              "Microsoft SQL",
              "MySQL",
              "Supabase - Cloud",
            ],
          },
          {
            category: "Libraries and tools",
            skills: ["TanStack Query", "Zustand", "React Hook Form", "Prisma"],
          },
        ],
      },
      projects: {
        mainTitle: "Projects",
        mainDescription:
          "Some of my projects, including my <1>portfolio</1>, published on GitHub",
        myprojects: [
          {
            img: imgMiniThesis,
            tech: [
              "Next.js",
              "React",
              "Typescript",
              "NextAuth",
              "SCSS",
              "Prisma",
              "Supabase",
              "React Hook Form",
              "Axios",
            ],
            title: "Axon System",
            description: [
              "• Web-based sales management system for small businesses.",
              "• Developed as part of my thesis.",
              "• Includes authentication, product and customer management, and sales reports.",
            ],
            github: "https://github.com/Isaviil/sistema-gestion-ventas",
            imgClick: "https://sistema-gestion-ventas-r63a.vercel.app",
          },
          {
            img: imgShop,
            tech: [
              "Next.js",
              "React",
              "Typescript",
              "NextAuth",
              "SCSS",
              "Prisma",
              "Supabase",
            ],
            title: "E-Strive shop",
            description: [
              "• Digital e-commerce for downloadable content (DLCs).",
              "• Remake of one of my earliest projects, originally built with HTML, CSS, and JavaScript.",
              "• Remade using TypeScript as a way to learn and practice the language.",
            ],
            github: "https://github.com/Isaviil/next-shop",
            imgClick:
              "https://next-shop-alyuog2lt-isaacs-projects-8d680544.vercel.app/",
          },
          {
            img: Gallery,
            tech: ["React", "TypeScript", "SCSS", "Tailwind", "GSAP"],
            title: "Simple Gallery",
            description: [
              "• Unsplash-style gallery I started as an early React practice and finished later on.",
              "• Built to experiment with ScrollTrigger and Parallax effects using GSAP.",
            ],
            github: "https://github.com/Isaviil/Galeria-parallax",
            imgClick: "https://isaviil.github.io/Galeria-parallax/",
          },
        ],
      },
      contact: {
        title: "Contact",
        message: [
          {
            subtitle: "Aiming to...",
            text: "Grow professionally and take on new challenges in real-world environments.",
          },
          {
            subtitle: "Let's talk!",
            text: "I always check my Gmail and phone messages. Feel free to reach out anytime!",
          },
        ],
      },
      resume: {
        file: "/PortfolioV2/docs/Isaac_Villafuerte_Resume_ENG.pdf",
      },
    },
  },
  es: {
    translation: {
      nav: {
        about: "Sobre mí",
        tech: "Tecnologías",
        projects: "Proyectos",
        contact: "Contacto",
      },
      hero: {
        intro: "Hola! Soy",
        name: "Isaac Villafuerte",
        desc: "Desarrollador web y de software",
      },
      aboutMe: {
        mainTitle: "Un poco sobre mí",
        sections: [
          {
            title: "Inicios",
            desc: [
              "Todo empezó en mis tiempos libres, con un primer tutorial de Hello World en YouTube.",
              "Esa búsqueda inicial me llevó a explorar el desarrollo web y, con el tiempo, a convertir la programación en mi profesión.",
            ],
          },
          {
            title: "Actualmente",
            desc: [
              "Culminé mis estudios de Computación e Informática en Cibertec y me encuentro en proceso de obtener mi título.",
              "Desarrollo sistemas ERP modulares con TypeScript y los adapto según lo solicitado por cada cliente.",
            ],
          },
          {
            title: "Curiosidades",
            desc: [
              "Mi hobby favorito es nadar, especialmente durante los veranos. Intenté nadar una vez en invierno; nunca más.",
              "Ya se me hace extraño escribir código sin TypeScript.",
              "Los juegos Souls-like me estresan bastante, pero me gustan.",
            ],
          },
        ],
      },

      technologies: {
        mainTitle: "Tecnologías",
        stack: [
          {
            category: "Front-end",
            skills: ["HTML", "React", "JavaScript", "TypeScript", "Next.js"],
          },
          {
            category: "Estilos y diseño",
            skills: ["CSS", "Tailwind", "Sass"],
          },
          {
            category: "Back-end y bases de datos",
            skills: [
              "C# - ASP.NET MVC",
              "Java",
              "Node.js",
              "PostgreSQL",
              "Microsoft SQL",
              "MySQL",
              "Supabase",
            ],
          },
          {
            category: "Librerías y herramientas",
            skills: ["TanStack Query", "Zustand", "React Hook Form", "Prisma"],
          },
        ],
      },

      projects: {
        mainTitle: "Proyectos",
        mainDescription:
          "Algunos proyectos, además de mi <1>portafolio</1>, que publiqué en Github",
        myprojects: [
          {
            img: imgMiniThesis,
            tech: [
              "Next.js",
              "React",
              "Typescript",
              "NextAuth",
              "SCSS",
              "Prisma",
              "Supabase",
              "React Hook Form",
              "Axios",
            ],
            title: "Sistema Axon  ",
            description: [
              "• Sistema web de gestión de ventas para pequeñas empresas.",
              "• Desarrollado como parte de mi tesis.",
              "• Incluye autenticación, gestión de productos, clientes y reportes de ventas.",
            ],
            github: "https://github.com/Isaviil/sistema-gestion-ventas",
            imgClick: "https://sistema-gestion-ventas-r63a.vercel.app",
          },
          {
            img: imgShop,
            tech: [
              "Next.js",
              "React",
              "Typescript",
              "NextAuth",
              "SCSS",
              "Prisma",
              "Supabase",
            ],
            title: "E-Strive shop",
            description: [
              "• E-commerce de contenido descargable (DLCs).",
              "• Remake de uno de mis primeros proyectos, originalmente desarrollado con HTML, CSS y JavaScript.",
              "• Rehecho con TypeScript como forma de aprendizaje y práctica del lenguaje.",
            ],
            github: "https://github.com/Isaviil/next-shop",
            imgClick:
              "https://next-shop-alyuog2lt-isaacs-projects-8d680544.vercel.app/",
          },
          {
            img: Gallery,
            tech: ["React", "TypeScript", "SCSS", "Tailwind", "GSAP"],
            title: "Galería simple",
            description: [
              "• Galería estilo Unsplash que empecé como práctica en React y terminé tiempo después.",
              "• Hecha para experimentar con ScrollTrigger y efectos Parallax usando GSAP.",
            ],
            github: "https://github.com/Isaviil/Galeria-parallax",
            imgClick: "https://isaviil.github.io/Galeria-parallax/",
          },
        ],
      },
      contact: {
        title: "Contacto",
        message: [
          {
            subtitle: "En búsqueda..",
            text: "De seguir creciendo profesionalmente y asumir nuevos retos.",
          },
          {
            subtitle: "Conversemos!",
            text: "Siempre reviso mis mensajes en Gmail o en el teléfono. Escríbeme cuando quieras!",
          },
        ],
      },
      resume: {
        file: "/PortfolioV2/docs/Isaac_Villafuerte_Resume_ESP.pdf",
      },
    },
  },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: "es",
  interpolation: { escapeValue: false },
});

export default i18n;
