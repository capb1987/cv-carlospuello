import type { Skill } from "@/types/icon";

export type NavLink = {
  label: string;
  href: string;
};

export type AboutCard = {
  label: string;
  title: string;
  detail: string;
  icon: string;
};

export type Service = {
  title: string;
  description: string;
  icon: string;
};

export const navLinks: NavLink[] = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export const skills: Skill[] = [
  { name: "React", icon: "react" },
  { name: "Astro", icon: "astro" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Strapi", icon: "strapi" },
];

export type SocialLink = {
  label: string;
  href: string;
  icon: string;
  handle: string;
};

export const aboutCards: AboutCard[] = [
  {
    label: "Postgrado",
    title: "Especialista en Software",
    detail: "Universidad del Norte - Barranquilla",
    icon: "graduation",
  },
  {
    label: "Filosofía",
    title: "Zero-Bloat & APIs",
    detail: "Arquitectura Web Nativa",
    icon: "feather",
  },
  {
    label: "Rendimiento",
    title: "Optimización CWV 95+",
    detail: "Score verde garantizado",
    icon: "zap",
  },
  {
    label: "Iniciativa",
    title: "Fundador CAPB CODE",
    detail: "Desarrollo e innovación",
    icon: "terminal",
  },
];

const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/capb1987",
    icon: "github",
    handle: "@capb1987",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/carlos-puellobolano/",
    icon: "linkedin",
    handle: "Carlos Puello Bolaño",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/carlospb1987/",
    icon: "instagram",
    handle: "@carlospb1987",
  },
  {
    label: "Telegram",
    href: "https://t.me/ingcapb1987?text=Hola!%20Vi%20tu%20perfil%20y%20me%20encant%C3%B3%20tu%20trabajo.%20Soy%20desarrollador%20frontend%20y%20me%20apasiona%20la%20web%20%E2%80%94%20%C2%BFcharlamos%3F",
    icon: "telegram",
    handle: "@ingcapb1987",
  },
];

export const contact = {
  location: "Barranquilla, Colombia",
  email: "carlos.puellobolano@gmail.com",
  githubUrl: "https://github.com/capb1987",
  githubHandle: "@capb1987",
  socials,
  languages: "Español (Nativo), Inglés (Técnico B1+)",
};

export const services: Service[] = [
  {
    title: "Arquitectura & Frontend Moderno",
    description:
      "Desarrollo con React, Next.js y Astro priorizando Server-Driven UI, SSR/SSG y carga hiperrápida.",
    icon: "code",
  },
  {
    title: "Migración & Modernización",
    description:
      "Reemplazo de plataformas obsoletas por pilas modernas libres de bloat con retención total de SEO.",
    icon: "refresh",
  },
  {
    title: "Ecosistemas para MiPyMEs",
    description:
      "Soluciones web corporativas de alto impacto preparadas para captar clientes y escalar con costos mínimos.",
    icon: "leaf",
  },
  {
    title: "Infraestructura & Despliegue",
    description:
      "Integración de CI/CD, hosting perimetral en Cloudflare/Vercel y analítica orientada a privacidad.",
    icon: "cloud",
  },
];
