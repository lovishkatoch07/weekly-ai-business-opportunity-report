export interface Playbook {
  id: string;
  title: string;
  trend: string;
  opportunity: string;
  difficulty: "Easy" | "Medium" | "Hard";
  capital: "Zero" | "Low ($100-500)" | "Medium ($500+)";
  timeCommitment: "Under 5 hrs/wk" | "10-20 hrs/wk" | "Full-time potential";
  skillsRequired: string[];
  audienceTags: string[];
  monetization: string;
  actionSteps: string[];
  techStack: string[];
  potentialRevenue: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Markdown or plain text
  category: "Local Biz" | "SaaS Broker" | "Content" | "E-commerce";
  publishedDate: string;
  readingTime: string;
  featured: boolean;
  trendDetails: {
    name: string;
    growth: string;
    description: string;
  };
  opportunityDetails: {
    niche: string;
    angle: string;
  };
  playbookDetails: {
    stack: string[];
    steps: string[];
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: string;
  avatar: string;
  outcomes: string[];
}

export interface ToolItem {
  name: string;
  category: string;
  whyBest: string;
  setupCost: string;
  url?: string;
}

export interface CopyVariation {
  headline: string;
  subheadline: string;
  ctaText: string;
  tagline: string;
  description: string;
}
