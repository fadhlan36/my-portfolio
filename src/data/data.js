export const about = {
  name: "Fadhlan Faidh",
  role: "Full Stack Developer",
  about:
    "Full Stack Developer with experience in building web applications using React.js, Next.js, Express.js, and Laravel. Skilled in Frontend and Backend development, REST API integration, and database management. Possesses strong problem-solving abilities and is enthusiastic about learning new technologies.",
  email: "fadhlanfaidh@gmail.com",
};

export const seo = {
  title: `${about.name} | ${about.role}`,
  description:
    "Minimal, clean Next.js portfolio template for developers seeking a simple, professional online presence without extra complexity.",
  keywords:
    "portfolio, web developer, Next.js, developer portfolio, minimal portfolio",
};

export const forms = {
  formspreeUrl: "https://formspree.io/f/<url>",
};

export const skills = [
  { name: "Html", alt: "html logo", icon: "/html.svg" },
  { name: "Css", alt: "css logo", icon: "/css.svg" },
  { name: "Js", alt: "js logo", icon: "/js.svg" },
  { name: "Tailwind", alt: "tailwind logo", icon: "/tailwind.svg" },
  { name: "React Js", alt: "react logo", icon: "/react.svg" },
  { name: "Next Js", alt: "nextjs logo", icon: "/nextjs.svg" },
];

export const socials = {
  github: "https://github.com/fadhlan36",
  instagram: "https://www.instagram.com",
  linkedin: "https://www.linkedin.com/in/fadhlan-faidh/",
  facebook: "https://www.facebook.com/imsachinbhujel",
};

export const projects = {
  pinProjects: [
    {
      title: "Xtation Studio",
      description:
        "An online reservation web platform for musicians to search, view, and book music studios in real time.",
      tags: ["Laravel", "MySQL", "Tailwind CSS"],
      link: "https://www.xtation.my.id",
      image: "/projects/xtation.jpeg",
    },
    {
      title: "Brick Store",
      description:
        "An e-commerce platform dedicated to LEGO enthusiasts, offering a wide selection of sets and exclusive products.",
      tags: ["Next.js", "React Js", "Supabase", "Tailwind CSS"],
      link: "https://brick-store-kappa.vercel.app",
      image: "/projects/brick.jpeg",
    },
  ],
  otherProjects: [
    {
      title: "Jourdy",
      description:
        "A smart digital journaling web app featuring AI-powered mood detection and personalized 7-day emotional insights.",
      tags: ["Next.js", "React Js", "Supabase", "Tailwind CSS"],
      link: "https://jourdy.vercel.app",
      image: "/projects/jourdy.jpeg",
    },
    {
      title: "Taskify",
      description:
        "A Trello-inspired visual project management platform engineered with interactive Kanban workflows.",
      tags: ["Express.js", "Prisma", "PostgreSQL", "Tailwind CSS", "React Js"],
      link: "https://taskify-task-seven.vercel.app",
      image: "/projects/taskify.jpeg",
    },
    {
      title: "Talka Talk",
      description:
        "A full-featured social media platform engineered for seamless story sharing.",
      tags: ["Express.js", "Prisma", "PostgreSQL", "Tailwind CSS", "React Js"],
      link: "https://talka-talk.vercel.app",
      image: "/projects/talka.jpeg",
    },
  ],
};

export const experience = [
  {
    title: "Full Stack Intern at PT DumbWays Indonesia Teknologi",
    description:
      "Developed full-stack web applications using modern JavaScript technologies and collaborated with teams to build responsive, scalable solutions.",
    date: "Apr 2026 - Jun 2026",
  },
  {
    title: "Learning Video Content Creator at University of Bhinneka Nusantara",
    description:
      "Created educational technology content, simplifying technical concepts while enhancing communication and presentation skills.",
    date: "Agu 2024 - Jan 2025",
  },
];

export const blogs = [
  {
    title: "How Prisma Simplifies Database Management",
    date: "05/06/2026",
    link: "https://medium.com/@fadhlanfaidh/prisma-membuat-pengelolaan-database-menjadi-lebih-mudah-df9ddbd41a29",
  },
];
