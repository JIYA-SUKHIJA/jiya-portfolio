import profilePhoto from '@/assets/profile-img.jpg';
import showxImg from '@/assets/showx-screenshot.png';
// TODO: Apne actual screenshot filenames yahan update kar lena
import inferaImg from '@/assets/infera-screenshot.png';
import mentorhubImg from '@/assets/mentorhub-screenshot.png';

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  cardTechStack: string[];
  modalTechStack: string[];
  highlights: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  caseStudyNote: string;
}

export interface ExperienceItem {
  role: string;
  companyLine: string;
  responsibilities: string[];
  certificateUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  scoreAndYear: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  certificateUrl?: string;
}

export const PROFILE_DATA = {
  name: 'Jiya Sukhija',
  heroHeading: "Hi, I'm Jiya",
  roles: [
    'Full-Stack Developer',
    'Software Developer',
    'React & JavaScript Developer',
  ],
  heroSummary:
    'MCA student building responsive, database-driven applications with the MERN stack.',
  email: 'sukhijajiya1703@gmail.com',
  github: 'https://github.com/JIYA-SUKHIJA',
  linkedin: 'https://www.linkedin.com/in/jiya-sukhija-170603j/',
  resumePath: '/files/Jiya_Sukhija_Resume.pdf',
  profileImage: profilePhoto,
};

export const HERO_TECH_STRIP = [
  { code: 'Re', name: 'React' },
  { code: 'JS', name: 'JavaScript' },
  { code: 'TS', name: 'TypeScript' },
  { code: 'No', name: 'Node.js' },
  { code: 'Ex', name: 'Express' },
  { code: 'Mo', name: 'MongoDB' },
  { code: 'My', name: 'MySQL' },
  { code: 'Gi', name: 'Git' },
];

export const ABOUT_DATA = {
  paragraphs: [
    'Jiya is an MCA student and Full-Stack Developer focused on MERN stack development and responsive, database-driven applications. Her technical focus includes React.js, JavaScript, TypeScript, Node.js, Express.js, REST APIs, MongoDB, MySQL, JWT authentication, Google OAuth, role-based access control and payment workflows.',
    'She has academic knowledge of Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems and Computer Networks.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming languages',
    items: ['C', 'C++', 'Java', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'React Native', 'Next.js', 'Tailwind CSS', 'Redux', 'Redux Toolkit', 'Framer Motion'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'Socket.io', 'JWT Authentication', 'bcrypt', 'Google OAuth', 'Mongoose'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'MongoDB Atlas', 'MySQL'],
  },
  {
    title: 'Developer tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
  {
    title: 'Deployment',
    items: ['Vercel', 'Render'],
  },
  {
    title: 'Core computer science',
    items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'infera-ai',
    slug: 'infera-ai',
    title: 'Infera AI — Enterprise Knowledge Management Platform',
    shortDescription:
      'An AI-powered enterprise document intelligence platform with role-based admin & member portals and RAG-based Q&A.',
    fullDescription:
      'Developed the React-based admin frontend for an AI-powered enterprise knowledge management platform featuring role-based portals for administrators and organization members, integrated with RAG-based question answering and source-backed AI responses.',
    cardTechStack: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'PostgreSQL', 'RAG'],
    modalTechStack: [
      'React.js',
      'Vite',
      'JavaScript',
      'Tailwind CSS',
      'Lucide React',
      'Framer Motion',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'RAG',
    ],
    highlights: [
      'Developed the React-based admin frontend featuring 2 role-based portals for administrators and organization members',
      'Built admin interfaces covering 4 management areas: organization members, document management, folder organization, and access permissions',
      'Implemented responsive and interactive UI components with React.js, JavaScript, Tailwind CSS, and Vite',
      'Integrated role-based document access with RAG-based question answering and source-backed AI responses',
      'Member Panel Live URL: https://member-panel.vercel.app/',
    ],
    liveUrl: 'https://infera-ai-plum.vercel.app/login',
    githubUrl: 'https://github.com/Kumarrohit93/Infera-AI',
    image: inferaImg,
    caseStudyNote: 'Team Project — Admin Panel (infera-ai-plum.vercel.app) & Member Panel (member-panel.vercel.app).',
  },
  {
    id: 'mentorhub',
    slug: 'mentorhub',
    title: 'MentorHub — AI-Assisted Student-Mentor Platform',
    shortDescription:
      'A full-stack mentorship platform with booking, real-time chat, feedback, and AI-generated learning roadmaps using the Gemini API.',
    fullDescription:
      'Built and deployed a full-stack mentorship platform covering authentication, mentor profiles, booking, real-time chat, feedback, and AI-generated learning roadmaps powered by the Gemini API.',
    cardTechStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Gemini API'],
    modalTechStack: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.io',
      'JWT',
      'Google OAuth',
      'Gemini API',
      'Vercel',
      'Render',
    ],
    highlights: [
      'Built and deployed 6 core features: authentication, mentor profiles, booking, real-time chat, feedback, and AI-generated learning roadmaps (Gemini API)',
      'Owned end-to-end backend development with RESTful APIs, MongoDB schemas, and Postman API validation',
      'Role-based booking and availability system for students and mentors with conflict prevention and JWT-authenticated Socket.io chat',
      'Implemented JWT and Google OAuth authentication with server-side role-based access control',
      'Integrated rate limiting, input sanitization, and centralized validation; resolved production CORS and environment issues',
    ],
    liveUrl: 'https://mentorhub-connect.vercel.app/',
    githubUrl: 'https://github.com/sr2219947-ctrl/mentorhub',
    image: mentorhubImg,
    caseStudyNote: 'Full-stack mentorship platform deployed on Vercel and Render.',
  },
  {
    id: 'showx',
    slug: 'showx',
    title: 'ShowX CinemaHub — Full-Stack Movie Ticket Booking Platform',
    shortDescription:
      'A full-stack MERN movie ticket booking platform covering movies, theatres, shows, bookings, payments and user management.',
    fullDescription:
      'A full-stack MERN movie ticket booking platform covering movies, theatres, shows, bookings, payments and user management.',
    cardTechStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose'],
    modalTechStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose'],
    highlights: [
      '20+ screens/modules and 60+ reusable React components',
      '25+ REST APIs',
      'Seat locking and booking conflict prevention',
      'Razorpay payments with HMAC-SHA256 verification',
      'Role-Based Access Control and admin dashboard',
      'PDF ticket generation',
      'Deployed on Vercel and Render',
    ],
    liveUrl: 'https://showx-the-cinema-hub.vercel.app/',
    githubUrl: 'https://github.com/JIYA-SUKHIJA/showx-the-cinema-hub',
    image: showxImg,
    caseStudyNote: 'Full case-study pages (/projects/showx, /projects/infera-ai, /projects/mentorhub) belong in the next build.',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Full-Stack Trainee Intern',
    companyLine: 'Codways Technologies LLP, Noida, India • June 1 – July 15, 2026 (45 days)',
    responsibilities: [
      'Worked with 15+ technologies and tools.',
      'Built responsive interfaces and single-page applications with HTML5, CSS3, Bootstrap, JavaScript and React.',
      'Developed backend REST APIs with Node.js and Express.',
      'Worked with MongoDB and MySQL.',
      'Used Postman and Git/GitHub.',
      'Worked with deployment platforms including Netlify, Heroku and Render.',
    ],
    certificateUrl: '/files/Codways_Internship_Certificate.pdf',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: 'Geeta University',
    degree: 'Master of Computer Applications (MCA)',
    scoreAndYear: 'CGPA 8.9 • 2025–2027 (Expected)',
    location: 'Panipat, Haryana',
  },
  {
    institution: 'DAV PG College',
    degree: 'Bachelor of Computer Applications (BCA)',
    scoreAndYear: 'CGPA 7.9 • 2022–2025',
    location: 'Karnal, Haryana',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: 'Smart India Hackathon (SIH) 2025',
    issuer: 'MoE Innovation Cell • Team ZeroIndex',
    date: 'Sep 2025',
    certificateUrl: '/files/certificates/sih-2025.pdf',
  },
  {
    title: 'NexHack — National Level Hackathon',
    issuer: 'Geeta Technical Hub & SCSE',
    date: 'Nov 2025',
    certificateUrl: '/files/certificates/nexhack-2025.pdf',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud & Simplilearn',
    date: 'May 2026',
    credentialId: '10196734',
    certificateUrl: '/files/certificates/google-cloud-genai.pdf',
  },
  {
    title: 'Data Structures in C++',
    issuer: 'Scaler Topics',
    date: 'May 2026',
    certificateUrl: 'https://moonshot.scaler.com/s/sl/aqefbA5AKR',
  },
  {
    title: 'Docker Foundations Course',
    issuer: 'ScholarHat',
    date: 'Dec 2026',
    credentialId: 'GBER021226',
    certificateUrl: '/files/certificates/docker-foundations.pdf',
  },
  {
    title: 'Red Hat Training: Getting Started with Linux Fundamentals (RH104)',
    issuer: 'Red Hat',
    date: 'Mar 2026',
    credentialId: '361f25b2-d932-42a2-98b7-4a35c5e44159',
    certificateUrl: 'https://www.credly.com/badges/361f25b2-d932-42a2-98b7-4a35c5e44159',
  },
];
