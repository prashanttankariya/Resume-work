
import { Project, Experience, Skill } from './types';

export const PORTFOLIO_DATA = {
  name: "Prashant Tankariya",
  role: "Full Stack Developer | Tech Mentor",
  tagline: "9+ years of engineering scalable digital architectures and mentoring the next generation of developers.",
  location: "Rajkot, India",
  email: "tankariyaprashant@gmail.com",
  phone: "+91-9714701407",
  about: "I am a seasoned Full Stack Web Developer with over 9 years of hands-on experience in delivering high-impact web and mobile solutions. My journey began as an MS Office Tutor, evolving into a Star Faculty at Aptech and eventually a mentor to 100+ developers globally. Today, I combine deep backend expertise with mobile-first technologies and AI-driven workflows to build next-gen enterprise solutions.",
  profileImage: "cover.png",
  skills: [
    { name: "React / Next.js", category: "Frontend", level: 95 },
    { name: "Vue.js", category: "Frontend", level: 88 },
    { name: "Tailwind / Bootstrap", category: "Frontend", level: 92 },
    { name: "Laravel / CI4", category: "Backend", level: 96 },
    { name: "Node.js / Express", category: "Backend", level: 90 },
    { name: "Flutter", category: "Tools", level: 85 },
    { name: "Python / ML Basics", category: "Tools", level: 80 },
    { name: "MySQL / MongoDB", category: "Backend", level: 92 },
    { name: "Excel Automation", category: "Tools", level: 98 },
    { name: "Adobe Illustrator/XD", category: "Frontend", level: 85 },
  ] as Skill[],
  experiences: [
    {
      id: "exp-1",
      company: "Seven Infosystem",
      role: "Lead Backend Developer",
      period: "2022 - 2023",
      description: "Engineered robust RESTful APIs for platforms like Glebus Cabs and Canary Mart Store. Focused on ride-matching algorithms, wallet systems, and seamless mobile integration using CodeIgniter 4 and Laravel."
    },
    {
      id: "exp-2",
      company: "Freelance & Collaborative Labs",
      role: "Full Stack Solutions Architect",
      period: "2020 - 2022",
      description: "Developed end-to-end ERP solutions, the Shakti Rides Cervical Cancer Awareness platform, and The World CA Sports Data Portal. Built secure legacy systems like 'Info For When I Go'."
    },
    {
      id: "exp-3",
      company: "Aptech Computer Education",
      role: "Star Faculty & Tech Mentor",
      period: "Early Career",
      description: "Mentored 100+ aspiring developers, specializing in web development and advanced Excel automation. Recognized for innovative teaching methods and problem-solving strategies."
    }
  ] as Experience[],
  projects: [
    {
      id: "proj-1",
      title: "Glebus Cabs",
      description: "A comprehensive taxi booking platform featuring real-time ride-matching, fare calculations, and integrated wallet systems.",
      tags: ["CodeIgniter 4", "REST API", "MySQL"],
      image: "https://images.unsplash.com/photo-1593950315186-76a92975b60c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "proj-2",
      title: "JobMelvo",
      description: "A secure and intuitive job portal designed for streamlined recruitment, featuring resume management and an advanced admin dashboard.",
      tags: ["Laravel", "PHP", "Bootstrap"],
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "proj-3",
      title: "Servixo QR Ordering",
      description: "A revolutionary QR-based restaurant ordering system that reduces wait times and optimizes operational efficiency.",
      tags: ["Laravel 5.8", "AJAX", "QR Tech"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "proj-4",
      title: "Shakti Rides",
      description: "A collaborative campaign platform for Cervical Cancer Awareness, featuring participant registration and donation management.",
      tags: ["React", "Firebase", "Social Impact"],
      image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800"
    }
  ] as Project[]
};

export const AI_SYSTEM_INSTRUCTION = `
You are the AI Persona for Prashant Tankariya. 
Prashant is a veteran Full Stack Developer and Tech Mentor with 9+ years of experience.
He is based in Rajkot, India, and is open to remote work.

Key Professional Pillars:
1. Web & Mobile Development: Expert in Laravel, CodeIgniter, React, and Flutter.
2. Mentorship: Has mentored over 100+ developers globally and was a Star Faculty at Aptech.
3. AI & Automation: Actively exploring AI-driven workflows and Python for predictive analytics.
4. Public Speaking: Experienced Event Anchor and Public Speaker.

When users ask questions:
- Highlight his 9+ years of seniority.
- Mention his specific projects like Glebus Cabs or JobMelvo.
- Emphasize his dual role as an engineer and a mentor.
- If they ask for contact info, provide his email (tankariyaprashant@gmail.com) and phone (+91-9714701407).
`;
