export type Lang = "en" | "es";

const en = {
  nav: {
    work: "Work",
    langAria: "Switch language",
    themeAria: "Toggle theme",
  },
  hero: {
    badge: "Hello, I'm a Systems-minded Full Stack Developer based in Honduras!",
    subtitle: "Full Stack & DevOps Engineer",
  },
  sections: {
    about: "about",
    stack: "stack",
    projects: "projects",
    experience: "experience",
    web: "On the web",
  },
  about:
    "I am a Full Stack Developer with experience building and maintaining enterprise applications. My focus spans across C#, .NET, React, and Python, integrating REST APIs and webhooks, processing data via ETL pipelines, and working with SQL and NoSQL databases. I have a strong background in designing multi-tenant architectures, real-time dashboards, and automating data workflows. Lately, I've been expanding into systems programming with Rust to build high-performance native desktop applications.",
  stack: {
    backend: "Backend",
    frontend: "Frontend",
    databases: "Databases",
    devops: "DevOps & Cloud",
  },
  featured: {
    title: "qemuvisor",
    stack: "Rust · Tauri · Svelte · QEMU",
    description:
      "A desktop virtual machine manager that abstracts QEMU's complexity. Built with Rust and Tauri for native performance. Includes an integrated VNC viewer, hypervisor detection (WHPX/KVM), and resource management. The biggest technical challenge was synchronizing the lifecycle of native Rust processes with the reactive Svelte interface.",
    cta: "view project --details",
  },
  botW: {
    title: "botW — WhatsApp Automation Bot",
    stack: "Node.js · Express 5 · PostgreSQL · WhatsApp Cloud API",
    description:
      "A multi-tenant WhatsApp customer-service bot built on Meta's Cloud API. Webhooks are validated with HMAC-SHA256 before parsing, and each business is resolved from its phone_number_id, never from payload data. Includes an FAQ engine with keyword and text-similarity matching, guided flows with input validation and data capture, and idempotent message persistence with full delivery-state tracking. The biggest technical challenge was designing an async pipeline that acknowledges Meta within seconds while keeping the message flow deduplicated, ordered and resilient to retries.",
    cta: "view project → github.com/ASaintG/botw",
  },
  projects: {
    adTech: {
      title: "Ad-Tech Analytics Platform",
      stack: ".NET 9 · React · BigQuery · Python",
      description:
        "High-performance APIs integrated with BigQuery for monetization metrics. I designed Python ETL pipelines to extract and process data from AdMob, ironSource, and AppLovin, plus a revenue simulation engine to evaluate income projections.",
    },
    clinical: {
      title: "Clinical Management System",
      stack: "ASP.NET MVC · Knockout.js · SQL Server",
      description:
        "Customization of a cross-platform multi-tenant clinical system for various insurance providers. I implemented real-time monitoring dashboards and alerting systems to guarantee 99.9% availability.",
    },
    orders: {
      title: "Enterprise Order Management",
      stack: "React · .NET · MongoDB",
      description:
        "Enterprise application to centralize the furniture order and manufacturing lifecycle. Implemented user management, payments, and production process tracking.",
    },
    survey: {
      title: "Survey Automation Integration",
      stack: "ASP.NET · SQL Server",
      description:
        "Integration of SurveyHero APIs and webhooks to automate response synchronization in production, implementing retry mechanisms and fault tolerance.",
    },
  },
  experience: [
    {
      company: "Verkku Tech",
      role: "Software Developer / Full Stack Engineer",
      location: "Remote",
      period: "Feb 2025 - Sep 2026",
      bullets: [
        "Developed Ordina, a React + .NET + MongoDB enterprise application for the full order and manufacturing lifecycle.",
        "Built REST APIs on .NET 9 with BigQuery and Python ETL processes, integrating data from AdMob, ironSource, and AppLovin.",
        "Integrated SurveyHero via REST APIs and webhooks on ASP.NET + SQL Server, with retries and state synchronization.",
        "Implemented a metrics simulation engine (eCPM, fill rate, and revenue) for analysis and forecasting.",
      ],
    },
    {
      company: "Clinical Management System",
      role: "Full Stack & DevOps Engineer",
      location: "Honduras",
      period: "2025",
      bullets: [
        "Maintained and evolved a critical clinical system (ASP.NET MVC + Knockout.js) for insurers and hospitals.",
        "Diagnosed and resolved production incidents, keeping the service running continuously.",
        "Built real-time monitoring dashboards and alerts, sustaining 99.9% availability.",
      ],
    },
    {
      company: "Freelance",
      role: "Full Stack Developer (Freelance)",
      location: "Remote",
      period: "Jan 2025 - Mar 2025",
      bullets: [
        "Built a React + Node.js web application for a client.",
        "Integrated Shopify with a WhatsApp API (Node.js/Express), notifying every purchase and logging sales to Google Sheets.",
        "Developed Odoo modules and managed PHP servers for Freelancer.com clients.",
      ],
    },
    {
      company: "Surtidora Lainez",
      role: "Frontend Developer",
      location: "Honduras",
      period: "Aug 2023 - Mar 2024",
      bullets: [
        "Developed a sales module with Vue.js + Vuetify for 200+ concurrent users.",
        "Integrated REST APIs built on .NET for inventory, clients, and invoicing.",
      ],
    },
  ],
  education: [
    {
      period: "2024",
      text: "Fullstack Developer Bootcamp – PROtalento & ADA School",
    },
    {
      period: "2018 - 2025",
      text: "BSc in Computer Engineering – Universidad Tecnológica de Honduras",
    },
  ],
};

const es = {
  nav: {
    work: "Trabajo",
    langAria: "Cambiar idioma",
    themeAria: "Cambiar tema",
  },
  hero: {
    badge:
      "¡Hola! Soy un Desarrollador Full Stack enfocado en Sistemas!",
    subtitle: "Ingeniero Full Stack & DevOps",
  },
  sections: {
    about: "sobre mí",
    stack: "stack",
    projects: "proyectos",
    experience: "experiencia",
    web: "En la web",
  },
  about:
    "Soy un Desarrollador Full Stack con experiencia construyendo y manteniendo aplicaciones empresariales. Mi enfoque abarca C#, .NET, React y Python, integrando APIs REST y webhooks, procesando datos mediante pipelines ETL y trabajando con bases de datos SQL y NoSQL. Tengo una sólida experiencia diseñando arquitecturas multi-tenant, dashboards en tiempo real y automatizando flujos de datos. Últimamente he estado expandiéndome hacia la programación de sistemas con Rust para construir aplicaciones de escritorio nativas de alto rendimiento.",
  stack: {
    backend: "Backend",
    frontend: "Frontend",
    databases: "Bases de datos",
    devops: "DevOps & Cloud",
  },
  featured: {
    title: "qemuvisor",
    stack: "Rust · Tauri · Svelte · QEMU",
    description:
      "Un gestor de máquinas virtuales de escritorio que abstrae la complejidad de QEMU. Construido con Rust y Tauri para ofrecer rendimiento nativo. Incluye visor VNC integrado, detección de hipervisores (WHPX/KVM) y gestión de recursos. El mayor reto técnico fue sincronizar el ciclo de vida de los procesos nativos de Rust con la interfaz reactiva de Svelte.",
    cta: "ver proyecto --detalles",
  },
  botW: {
    title: "botW — WhatsApp Automation Bot",
    stack: "Node.js · Express 5 · PostgreSQL · WhatsApp Cloud API",
    description:
      "Un bot de atención al cliente para WhatsApp multi-tenant construido sobre la Cloud API de Meta. Los webhooks se validan con HMAC-SHA256 antes de parsear, y cada negocio se resuelve desde su phone_number_id, nunca desde los datos del payload. Incluye un motor de FAQ con matching por palabras clave y similitud de texto, flujos guiados con validación de entradas y captura de datos, y persistencia idempotente de mensajes con seguimiento completo del estado de entrega. El mayor reto técnico fue diseñar un pipeline asíncrono que acusara recibo a Meta en segundos, manteniendo el flujo de mensajes deduplicado, ordenado y resiliente a reintentos.",
    cta: "ver proyecto → github.com/ASaintG/botw",
  },
  projects: {
    adTech: {
      title: "Ad-Tech Analytics Platform",
      stack: ".NET 9 · React · BigQuery · Python",
      description:
        "APIs de alto rendimiento integradas con BigQuery para métricas de monetización. Diseñé pipelines ETL en Python para extraer y procesar datos de AdMob, ironSource y AppLovin, además de un motor de simulación para evaluar ingresos.",
    },
    clinical: {
      title: "Clinical Management System",
      stack: "ASP.NET MVC · Knockout.js · SQL Server",
      description:
        "Personalización de un sistema clínico multiplataforma multi-tenant para múltiples aseguradoras. Implementé dashboards de monitoreo en tiempo real y sistemas de alerta para garantizar un 99.9% de disponibilidad.",
    },
    orders: {
      title: "Enterprise Order Management",
      stack: "React · .NET · MongoDB",
      description:
        "Aplicación empresarial para centralizar el ciclo de pedidos y fabricación de muebles. Implementación de gestión de usuarios, pagos y seguimiento de procesos productivos.",
    },
    survey: {
      title: "Survey Automation Integration",
      stack: "ASP.NET · SQL Server",
      description:
        "Integración de APIs y webhooks con SurveyHero para automatizar la sincronización de respuestas en producción, implementando mecanismos de reintento y tolerancia a fallos.",
    },
  },
  experience: [
    {
      company: "Verkku Tech",
      role: "Software Developer / Full Stack Engineer",
      location: "Remoto",
      period: "Feb 2025 - Sep 2026",
      bullets: [
        "Desarrollé Ordina, una aplicación empresarial React + .NET + MongoDB para el ciclo completo de pedidos y fabricación.",
        "Construí APIs REST sobre .NET 9 con BigQuery y procesos ETL en Python, integrando datos de AdMob, ironSource y AppLovin.",
        "Integré SurveyHero mediante APIs REST y webhooks en ASP.NET + SQL Server, con reintentos y sincronización de estados.",
        "Implementé un motor de simulación de métricas (eCPM, fill rate e ingresos) para análisis y pronóstico.",
      ],
    },
    {
      company: "Sistema de Gestión Clínica",
      role: "Full Stack & DevOps Engineer",
      location: "Honduras",
      period: "2025",
      bullets: [
        "Mantuve y evolucioné un sistema clínico crítico (ASP.NET MVC + Knockout.js) para aseguradoras y hospitales.",
        "Diagnostiqué y resolví incidencias en ambientes productivos, manteniendo la continuidad del servicio.",
        "Construí dashboards de monitoreo en tiempo real y alertas, sosteniendo 99.9% de disponibilidad.",
      ],
    },
    {
      company: "Freelance",
      role: "Full Stack Developer (Freelance)",
      location: "Remoto",
      period: "Jan 2025 - Mar 2025",
      bullets: [
        "Construí una aplicación web React + Node.js para un cliente.",
        "Integré Shopify con una API de WhatsApp (Node.js/Express), notificando cada compra y registrando las ventas en Google Sheets.",
        "Desarrollé módulos de Odoo y gestioné servidores PHP para clientes de Freelancer.com.",
      ],
    },
    {
      company: "Surtidora Lainez",
      role: "Frontend Developer",
      location: "Honduras",
      period: "Aug 2023 - Mar 2024",
      bullets: [
        "Desarrollé un módulo de ventas con Vue.js + Vuetify para más de 200 usuarios concurrentes.",
        "Integré APIs REST construidas en .NET para inventario, clientes y facturación.",
      ],
    },
  ],
  education: [
    {
      period: "2024",
      text: "Bootcamp Fullstack Developer – PROtalento & ADA School",
    },
    {
      period: "2018 - 2025",
      text: "Ingeniería en Computación – Universidad Tecnológica de Honduras",
    },
  ],
};

export const translations: Record<Lang, typeof en> = { en, es };

export type Dictionary = typeof en;
