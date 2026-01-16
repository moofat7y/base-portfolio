import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description:
      "A high-performance e-commerce solution built with Next.js 15, Stripe, and PostgreSQL. Features real-time inventory and AI-powered recommendations.",
    techStack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
    imageUrl: "/projects/ecommerce.jpg",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    id: "2",
    title: "Task Management SaaS",
    description:
      "Collaborative project management tool with real-time updates using WebSockets and optimistic UI updates.",
    techStack: ["React 19", "Node.js", "Socket.io", "Redis", "Docker"],
    imageUrl: "/projects/task-saas.jpg",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    id: "3",
    title: "AI Content Generator",
    description:
      "SaaS application leveraging OpenAI API to generate marketing copy. Includes user authentication and subscription management.",
    techStack: ["Next.js", "OpenAI API", "Supabase", "Stripe"],
    imageUrl: "/projects/ai-gen.jpg",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
  },
  {
    id: "4",
    title: "Finance Dashboard",
    description:
      "Real-time financial data visualization dashboard with interactive charts and reports.",
    techStack: ["React", "D3.js", "Firebase", "Material UI"],
    imageUrl: "/projects/finance.jpg",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
  },
];
