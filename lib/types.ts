export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "DevOps" | "Tools";
  icon?: string; // Optional icon class or path
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
