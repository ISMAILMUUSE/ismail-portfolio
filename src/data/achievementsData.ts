import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  Briefcase,
  Coffee,
  Code2,
  FolderKanban,
  GitCommit,
  GraduationCap,
  HeartHandshake,
  Layers,
  LineChart,
  Mail,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Twitter,
  Github,
  Linkedin,
  Wrench,
} from "lucide-react";

export type Stat = {
  label: string;
  value: string;
  icon: LucideIcon;
  gradient: string;
};

export type AchievementKind = "award" | "certification";

export type Achievement = {
  id: string;
  kind: AchievementKind;
  title: string;
  organization: string;
  description: string;
  year: string;
  verified?: boolean;
  icon: LucideIcon;
  gradient: string;
};

export type Skill = {
  name: string;
  category: "Frontend" | "Backend" | "Cloud" | "Testing" | "Tools";
  percent: number; // 0..100
  gradient: string;
};

export type Timeline = {
  year: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  gradient: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com/", icon: Twitter },
  { label: "Email", href: "mailto:hello@example.com", icon: Mail },
];

export const stats: Stat[] = [
  { label: "Years Experience", value: "5+", icon: Timer, gradient: "from-purple-500 via-pink-500 to-blue-500" },
  { label: "Projects Completed", value: "120+", icon: FolderKanban, gradient: "from-blue-500 via-cyan-400 to-teal-400" },
  { label: "Happy Clients", value: "80+", icon: HeartHandshake, gradient: "from-pink-500 via-rose-500 to-purple-500" },
  { label: "Code Commits", value: "10K+", icon: GitCommit, gradient: "from-teal-400 via-cyan-400 to-blue-500" },
];

export const achievements: Achievement[] = [
  {
    id: "award-1",
    kind: "award",
    title: "Top Performer Award",
    organization: "Frontend Guild",
    description: "Recognized for consistently shipping high-quality UI features and improving performance across key pages.",
    year: "2025",
    verified: true,
    icon: Trophy,
    gradient: "from-purple-500 via-pink-500 to-blue-500",
  },
  {
    id: "award-2",
    kind: "award",
    title: "UX Excellence",
    organization: "Design Systems Community",
    description: "Awarded for creating accessible, scalable components and documentation that accelerated team delivery.",
    year: "2024",
    icon: Sparkles,
    gradient: "from-fuchsia-500 via-purple-500 to-sky-500",
  },
  {
    id: "cert-1",
    kind: "certification",
    title: "Professional Frontend Certificate",
    organization: "Web Academy",
    description: "Advanced React patterns, TypeScript design, testing strategies, and performance optimization.",
    year: "2025",
    verified: true,
    icon: BadgeCheck,
    gradient: "from-blue-500 via-cyan-400 to-teal-400",
  },
  {
    id: "cert-2",
    kind: "certification",
    title: "Cloud Practitioner Foundations",
    organization: "Cloud Skills",
    description: "Core cloud concepts, security best practices, and deployment fundamentals for modern web apps.",
    year: "2024",
    icon: ShieldCheck,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  },
  {
    id: "cert-3",
    kind: "certification",
    title: "GraphQL & API Design",
    organization: "Dev Learning Lab",
    description: "Schema design, caching strategies, error handling, and building resilient client data layers.",
    year: "2024",
    icon: Layers,
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
  },
  {
    id: "award-3",
    kind: "award",
    title: "Delivery Champion",
    organization: "Product Team",
    description: "Led a cross-functional effort to migrate a UI suite to Tailwind and reduce bundle size.",
    year: "2023",
    icon: Rocket,
    gradient: "from-teal-400 via-sky-500 to-indigo-500",
  },
];

export const skills: Skill[] = [
  { name: "React", category: "Frontend", percent: 92, gradient: "from-purple-500 via-pink-500 to-blue-500" },
  { name: "Next.js", category: "Frontend", percent: 84, gradient: "from-sky-500 via-cyan-400 to-teal-400" },
  { name: "TypeScript", category: "Frontend", percent: 90, gradient: "from-blue-500 via-indigo-500 to-purple-500" },
  { name: "Tailwind CSS", category: "Frontend", percent: 88, gradient: "from-cyan-400 via-teal-400 to-blue-500" },
  { name: "Node.js", category: "Backend", percent: 72, gradient: "from-emerald-500 via-teal-500 to-cyan-500" },
  { name: "GraphQL", category: "Backend", percent: 70, gradient: "from-fuchsia-500 via-purple-500 to-indigo-500" },
  { name: "AWS", category: "Cloud", percent: 62, gradient: "from-amber-500 via-orange-500 to-rose-500" },
  { name: "Testing (Jest/RTL)", category: "Testing", percent: 78, gradient: "from-rose-500 via-pink-500 to-purple-500" },
];

export const timeline: Timeline[] = [
  {
    year: "2026",
    role: "Senior Frontend Developer",
    company: "Product Studio",
    description: "Owning UI architecture, performance budgets, and accessibility standards across multiple products.",
    highlights: ["Design system leadership", "Performance audits & improvements", "Mentoring and code reviews"],
    icon: Briefcase,
    gradient: "from-purple-500 via-pink-500 to-blue-500",
  },
  {
    year: "2025",
    role: "Frontend Developer",
    company: "SaaS Team",
    description: "Built production features, improved DX, and introduced testing + CI patterns for stable releases.",
    highlights: ["Reusable component library", "Typed API layer with TS", "Story-driven UI development"],
    icon: Wrench,
    gradient: "from-blue-500 via-cyan-400 to-teal-400",
  },
  {
    year: "2024",
    role: "UI Engineer",
    company: "Agency",
    description: "Delivered responsive landing pages and web apps with smooth interactions and modern UI polish.",
    highlights: ["Glass UI + motion systems", "SEO & performance improvements", "Client-facing iterations"],
    icon: LineChart,
    gradient: "from-teal-400 via-sky-500 to-indigo-500",
  },
  {
    year: "2023",
    role: "Frontend Intern",
    company: "Learning Lab",
    description: "Focused on fundamentals: React, styling systems, and clean component architecture.",
    highlights: ["Component patterns", "Accessibility basics", "First production deployments"],
    icon: GraduationCap,
    gradient: "from-fuchsia-500 via-purple-500 to-indigo-500",
  },
];

export const funStats = [
  { label: "Coffee Consumed", value: "1,250+", icon: Coffee, gradient: "from-amber-500 via-orange-500 to-rose-500" },
  { label: "Lines of Code", value: "450K+", icon: Code2, gradient: "from-blue-500 via-cyan-400 to-teal-400" },
  { label: "Problems Solved", value: "2,400+", icon: Target, gradient: "from-purple-500 via-pink-500 to-blue-500" },
  { label: "Courses Completed", value: "35+", icon: Award, gradient: "from-emerald-500 via-teal-500 to-cyan-500" },
];
