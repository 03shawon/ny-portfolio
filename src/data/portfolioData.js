// src/data/portfolioData.js

export const personalDetails = {
  name: "MD SHAWON ALI", 
  designation: "Full Stack Web Developer & Software Engineer", 
  location: "Middle Badda, Dhaka, Bangladesh", 
  email: "shawoncse5089@gmail.com",
  phone: "+880 1744550317",
  whatsapp: "+8801744550317", 
  github: "https://github.com/03shawon",
  linkedin: "https://linkedin.com/in/shawon03",
  resumeUrl: "/resume.pdf", // Link to resume PDF in your /public folder 
  about: {
    journey: "I am a Computer Science and Engineering graduate passionate about building scalable web applications . My journey began with core algorithms and cybersecurity  , which evolved into full-stack web development using React, Next.js, Node.js, and MongoDB.",
    workPreference: "I enjoy engineering robust RESTful APIs, crafting high-performance interactive interfaces, and managing secure authentication workflows.",
    futureGoals: "I aspire to contribute to open-source projects, explore cloud-native architectures, and continuously refine my skills in modern web technologies."
  }
};

export const skillsData = {
  frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js (App Router)", "Tailwind CSS", "Hero UI", "DaisyUI", "Framer Motion"], // 
  backend: ["Node.js", "Express.js", "MongoDB", "Mongoose", "RESTful APIs", "Firebase"], // 
  toolsAndAuth: ["Git", "GitHub", "VS Code", "JWT Authentication", "Better Auth", "Google OAuth", "Linux Fundamentals"] // 
};

export const projectsData = [
  {
    id: "studynook",
    title: "StudyNook", // 
    subtitle: "Full-Stack Study Space & Booking Platform", // 
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800", // Replace with real project screenshot [: 34]
    techStack: ["Next.js 16 (App Router)", "Node.js", "Express.js", "MongoDB", "Better Auth", "Framer Motion", "Tailwind CSS"], // [: 37, 71]
    description: "Engineered a full-stack study space reservation platform featuring real-time room booking, space listing management, and glassmorphism UI [: 72, 74].", // [: 38]
    liveLink: "https://studyknock-client.vercel.app", // [: 39]
    githubClient: "https://github.com/03shawon/StudyNook-Client", // [: 40]
    challenges: "Configuring seamless Google OAuth SSO authentication using Better Auth while managing complex date-range conflicts for room reservations [: 72, 73].", // [: 41]
    futurePlans: "Integrating real-time web-socket updates for instant room seat availability and payment gateway options[: 42]."
  },
  {
    id: "wanderlust",
    title: "Wanderlust", // [: 77]
    subtitle: "Full-Stack Travel Marketplace", // [: 76]
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800", // [: 34]
    techStack: ["Next.js (App Router)", "Node.js", "Express.js", "MongoDB", "Better Auth", "JWT", "Hero UI", "Tailwind CSS"], // [: 37, 76]
    description: "Decoupled travel marketplace architecture implementing full CRUD operations to catalog global itineraries and manage secure admin and user portals [: 76, 78].", // [: 38]
    liveLink: "https://wanderlust-travel.vercel.app", // [: 39]
    githubClient: "https://github.com/03shawon/wanderlust-client", // [: 40]
    challenges: "Building an automated multi-criteria floating search bar supporting dynamic queries across pricing, schedule, and capacity limits [: 79].", // [: 41]
    futurePlans: "Integrating online payment gateways and optimizing database index performance for high query scalability[: 81]."
  },
  {
    id: "ctf-security-hub",
    title: "Cyber Security Portal & CTF Showcase", // [: 33, 112]
    subtitle: "Interactive Security & Tech Dashboard", // [: 38]
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800", // [: 34]
    techStack: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Linux Scripting"], // [: 37, 64, 65]
    description: "A specialized platform displaying security tools, network monitoring dashboards, and CTF challenge solution writeups[: 38, 112].",
    liveLink: "https://ctf-portal.vercel.app", // [: 39]
    githubClient: "https://github.com/03shawon/ctf-security-portal", // [: 40]
    challenges: "Ensuring secure data transmission and building a responsive terminal emulator for viewing security writeups.", // [: 41]
    futurePlans: "Adding automated vulnerability scanners and real-time community leaderboard integration." // [: 42]
  }
];

export const experienceData = [
  {
    role: "Web Developer (Intern)", 
    company: "Nexsoft Solutions", 
    period: "June 2026", 
    location: "Remote", 
    responsibilities: [
      "Developed and maintained responsive web interfaces using React.js, Next.js, and Tailwind CSS[: 86].",
      "Built and structured RESTful APIs ensuring efficient data transitions between client components and MongoDB[: 87].",
      "Coded reusable UI components to accelerate development cycles and increase maintainability[: 88]."
    ]
  },

];

export const educationData = [
  {
    degree: "B.Sc. in Computer Science and Engineering", 
    institution: "Sonargaon University, Dhaka, Bangladesh", 
    year: "Graduated 2025", 
    score: "CGPA: 3.38 / 4.00" 
  },

];