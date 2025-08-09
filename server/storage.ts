import { 
  type Profile, type InsertProfile,
  type Service, type InsertService,
  type Accomplishment, type InsertAccomplishment,
  type Skill, type InsertSkill,
  type Technology, type InsertTechnology,
  type SocialLink, type InsertSocialLink,
  type ContactMessage, type InsertContactMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Profile
  getProfile(): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  updateProfile(profile: Partial<InsertProfile>): Promise<Profile | undefined>;

  // Services
  getServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;

  // Accomplishments
  getAccomplishments(): Promise<Accomplishment[]>;
  createAccomplishment(accomplishment: InsertAccomplishment): Promise<Accomplishment>;

  // Skills
  getSkills(): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;

  // Technologies
  getTechnologies(): Promise<Technology[]>;
  createTechnology(technology: InsertTechnology): Promise<Technology>;

  // Social Links
  getSocialLinks(): Promise<SocialLink[]>;
  createSocialLink(socialLink: InsertSocialLink): Promise<SocialLink>;

  // Contact Messages
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
}

export class MemStorage implements IStorage {
  private profile: Profile | undefined;
  private services: Map<string, Service> = new Map();
  private accomplishments: Map<string, Accomplishment> = new Map();
  private skills: Map<string, Skill> = new Map();
  private technologies: Map<string, Technology> = new Map();
  private socialLinks: Map<string, SocialLink> = new Map();
  private contactMessages: Map<string, ContactMessage> = new Map();

  constructor() {
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Initialize profile
    this.profile = {
      id: randomUUID(),
      name: "Paul",
      title: "ShouldCalPaul",
      tagline: "Public Speaker • Workshop Facilitator • AI Advocate • Software Developer",
      description: "Transforming ideas into impact through technology, leadership, and innovation. Let's build the future together.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      email: "hello@shouldcalpaul.com",
      phone: "+1 (555) 123-4567",
      location: "Available Worldwide",
      createdAt: new Date(),
    };

    // Initialize services
    const servicesData = [
      {
        title: "Public Speaking",
        description: "Engaging keynotes and presentations that inspire action and drive change in technology and leadership.",
        icon: "Mic",
        color: "blue",
        features: ["Keynote Presentations", "Conference Talks", "Panel Discussions"],
        order: 1
      },
      {
        title: "Workshop Facilitation",
        description: "Interactive workshops that build skills and foster collaboration in teams and organizations.",
        icon: "Users",
        color: "purple",
        features: ["Team Building", "Skills Development", "Strategic Planning"],
        order: 2
      },
      {
        title: "AI Advocacy",
        description: "Leading conversations about responsible AI development and implementation strategies.",
        icon: "Bot",
        color: "green",
        features: ["AI Strategy Consulting", "Ethics & Governance", "Implementation Planning"],
        order: 3
      },
      {
        title: "Software Development",
        description: "Building scalable solutions that solve real-world problems with modern technologies.",
        icon: "Code",
        color: "orange",
        features: ["Full-Stack Development", "Architecture Design", "Technical Leadership"],
        order: 4
      }
    ];

    servicesData.forEach(service => {
      const id = randomUUID();
      this.services.set(id, { id, ...service });
    });

    // Initialize accomplishments
    const accomplishmentsData = [
      {
        title: "Keynote Speaker at Tech Conference 2024",
        description: "Delivered keynote presentation to 500+ technology leaders on AI implementation strategies.",
        date: "March 2024",
        icon: "Trophy",
        color: "blue",
        order: 1
      },
      {
        title: "Innovation Award Winner",
        description: "Recognized for developing groundbreaking AI-powered solutions that improved efficiency by 40%.",
        date: "January 2024",
        icon: "Award",
        color: "green",
        order: 2
      },
      {
        title: "Workshop Series Leader",
        description: "Facilitated 25+ workshops for Fortune 500 companies, training over 2,000 professionals.",
        date: "2023-2024",
        icon: "Users",
        color: "purple",
        order: 3
      }
    ];

    accomplishmentsData.forEach(accomplishment => {
      const id = randomUUID();
      this.accomplishments.set(id, { id, ...accomplishment });
    });

    // Initialize skills
    const skillsData = [
      { name: "JavaScript/TypeScript", level: 95, category: "technical", color: "blue", order: 1 },
      { name: "Python/AI/ML", level: 90, category: "technical", color: "green", order: 2 },
      { name: "React/Node.js", level: 92, category: "technical", color: "purple", order: 3 },
      { name: "Cloud Architecture", level: 85, category: "technical", color: "orange", order: 4 },
      { name: "Public Speaking", level: 98, category: "soft", color: "red", order: 5 },
      { name: "Team Leadership", level: 94, category: "soft", color: "teal", order: 6 },
      { name: "Workshop Facilitation", level: 96, category: "soft", color: "indigo", order: 7 },
      { name: "Strategic Planning", level: 88, category: "soft", color: "pink", order: 8 }
    ];

    skillsData.forEach(skill => {
      const id = randomUUID();
      this.skills.set(id, { id, ...skill });
    });

    // Initialize technologies
    const technologiesData = [
      { name: "React", icon: "react", order: 1 },
      { name: "Node.js", icon: "nodejs", order: 2 },
      { name: "Python", icon: "python", order: 3 },
      { name: "AWS", icon: "aws", order: 4 },
      { name: "Docker", icon: "docker", order: 5 }
    ];

    technologiesData.forEach(tech => {
      const id = randomUUID();
      this.technologies.set(id, { id, ...tech });
    });

    // Initialize social links
    const socialLinksData = [
      { platform: "LinkedIn", url: "https://linkedin.com/in/shouldcalpaul", icon: "Linkedin", order: 1 },
      { platform: "Twitter", url: "https://twitter.com/shouldcalpaul", icon: "Twitter", order: 2 },
      { platform: "GitHub", url: "https://github.com/shouldcalpaul", icon: "Github", order: 3 },
      { platform: "Website", url: "https://shouldcalpaul.com", icon: "Globe", order: 4 }
    ];

    socialLinksData.forEach(link => {
      const id = randomUUID();
      this.socialLinks.set(id, { id, ...link });
    });
  }

  async getProfile(): Promise<Profile | undefined> {
    return this.profile;
  }

  async createProfile(profile: InsertProfile): Promise<Profile> {
    const newProfile: Profile = {
      id: randomUUID(),
      ...profile,
      createdAt: new Date(),
    };
    this.profile = newProfile;
    return newProfile;
  }

  async updateProfile(profileData: Partial<InsertProfile>): Promise<Profile | undefined> {
    if (!this.profile) return undefined;
    this.profile = { ...this.profile, ...profileData };
    return this.profile;
  }

  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values()).sort((a, b) => a.order - b.order);
  }

  async createService(service: InsertService): Promise<Service> {
    const newService: Service = { id: randomUUID(), ...service };
    this.services.set(newService.id, newService);
    return newService;
  }

  async getAccomplishments(): Promise<Accomplishment[]> {
    return Array.from(this.accomplishments.values()).sort((a, b) => a.order - b.order);
  }

  async createAccomplishment(accomplishment: InsertAccomplishment): Promise<Accomplishment> {
    const newAccomplishment: Accomplishment = { id: randomUUID(), ...accomplishment };
    this.accomplishments.set(newAccomplishment.id, newAccomplishment);
    return newAccomplishment;
  }

  async getSkills(): Promise<Skill[]> {
    return Array.from(this.skills.values()).sort((a, b) => a.order - b.order);
  }

  async createSkill(skill: InsertSkill): Promise<Skill> {
    const newSkill: Skill = { id: randomUUID(), ...skill };
    this.skills.set(newSkill.id, newSkill);
    return newSkill;
  }

  async getTechnologies(): Promise<Technology[]> {
    return Array.from(this.technologies.values()).sort((a, b) => a.order - b.order);
  }

  async createTechnology(technology: InsertTechnology): Promise<Technology> {
    const newTechnology: Technology = { id: randomUUID(), ...technology };
    this.technologies.set(newTechnology.id, newTechnology);
    return newTechnology;
  }

  async getSocialLinks(): Promise<SocialLink[]> {
    return Array.from(this.socialLinks.values()).sort((a, b) => a.order - b.order);
  }

  async createSocialLink(socialLink: InsertSocialLink): Promise<SocialLink> {
    const newSocialLink: SocialLink = { id: randomUUID(), ...socialLink };
    this.socialLinks.set(newSocialLink.id, newSocialLink);
    return newSocialLink;
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const newMessage: ContactMessage = {
      id: randomUUID(),
      ...message,
      createdAt: new Date(),
    };
    this.contactMessages.set(newMessage.id, newMessage);
    return newMessage;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort((a, b) => 
      (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }
}

export const storage = new MemStorage();
