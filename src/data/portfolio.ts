export type SkillStage = 'using' | 'building' | 'exploring';

export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'Tools'
  | 'Interests';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  stage: SkillStage;
  note: string;
}

export interface ProjectFeatureGroup {
  inProgress: string[];
  planned: string[];
  learningFocus?: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  collaboration: string;
  status: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  languagesPlanned?: string[];
  featureBreakdown: ProjectFeatureGroup;
  /** Replace null with your GitHub repository URL once public */
  repoUrl: string | null;
  /** Replace null with your deployed live URL once launched */
  liveUrl: string | null;
  accentColor: 'blue' | 'violet' | 'cyan' | 'indigo';
  blueprintType: 'marketplace' | 'multilingual' | 'exam' | 'academic';
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  institutionOrContext: string;
  description: string;
  highlights: string[];
}

export interface ValueCard {
  index: string;
  title: string;
  description: string;
  focusAreas: string[];
}

export const portfolioData = {
  personal: {
    name: 'Mosisa Shifera',
    shortName: 'Mosisa',
    monogram: 'MS',
    title: 'Full-Stack Developer | Web Developer | Digital Marketing Enthusiast',
    location: 'Ethiopia',
    university: 'Ambo University',
    degreeProgram: 'Bachelor of Science in Computer Science (Third Year)',
    studyStatus: 'Currently Studying',
    email: 'mosisashifera6@gmail.com',
    /** Local verified assets */
    portraitImage: '/assets/aistudio/image_e5ff6a4a.png',
    portraitAlt: 'Portrait photograph of Mosisa Shifera',
    cvUrl: '/assets/aistudio/Mosisa_Shifera_Resume_84189328.pdf',
    cvDownloadName: 'Mosisa_Shifera_Resume.pdf',
    /** Update any social URL here without touching components */
    socials: {
      github: 'https://github.com/mosisashifera6-ai',
      linkedin: 'https://www.linkedin.com/in/mosisa-shifera-909695372',
      telegram: 'https://t.me/Mosisa777',
      email: 'mailto:mosisashifera6@gmail.com',
    },
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    eyebrow: "Hi! I'm Mosisa",
    name: 'Full-Stack Developer',
    headline: 'Mosisa Shifera',
    description:
      'I build modern web applications and digital solutions by combining creativity, problem-solving, and technology.',
    roles: [
      'Full-Stack Developer',
      'Web Developer',
      'Frontend Developer',
      'Backend Developer',
      'Digital Marketing Enthusiast',
    ],
    primaryCta: {
      label: 'View my projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get in touch',
      href: '#contact',
    },
  },

  about: {
    sectionTitle: 'About Me',
    headline: 'A developer driven by curiosity and creativity.',
    paragraphs: [
      "I'm Mosisa Shifera, a Computer Science student interested in building meaningful software solutions.",
      'My journey in technology is driven by curiosity, continuous learning, and practical experimentation.',
      'I enjoy working across frontend and backend development, understanding how applications work behind the scenes, and creating interfaces that provide a great user experience.',
      'I believe that becoming a good developer means more than writing code. It requires problem-solving, creativity, consistency, and understanding the needs of users.',
    ],
    pillars: [
      {
        index: '01',
        title: 'Problem Solver',
        description:
          'I enjoy breaking complex problems into smaller, manageable solutions.',
      },
      {
        index: '02',
        title: 'Continuous Learner',
        description:
          'I continuously explore technologies and improve my software development skills.',
      },
      {
        index: '03',
        title: 'Product Builder',
        description:
          'I enjoy turning ideas into practical applications that solve real problems.',
      },
    ],
    directionAreas: [
      'Full-Stack Web Development',
      'Frontend Development',
      'Backend Development',
      'Database Management',
      'Digital Marketing',
      'Software Engineering',
    ],
  },

  skills: {
    sectionTitle: 'My Tech Stack',
    subtitle:
      'A transparent overview of the languages, frameworks, and tools I work with alongside technologies I am actively learning and exploring.',
    stageLabels: {
      using: 'Currently Using',
      building: 'Learning & Building',
      exploring: 'Exploring',
    } as Record<SkillStage, string>,
    items: [
      // Frontend
      {
        name: 'HTML5',
        category: 'Frontend',
        stage: 'using',
        note: 'Semantic document structure and accessible web foundations',
      },
      {
        name: 'CSS3',
        category: 'Frontend',
        stage: 'using',
        note: 'Responsive layouts, Flexbox, Grid, and modern visual styling',
      },
      {
        name: 'JavaScript',
        category: 'Frontend',
        stage: 'using',
        note: 'Core interactive logic, DOM behavior, and modern ES6+ patterns',
      },
      {
        name: 'React',
        category: 'Frontend',
        stage: 'building',
        note: 'Component-driven interfaces and state management in active projects',
      },
      {
        name: 'Next.js',
        category: 'Frontend',
        stage: 'building',
        note: 'Full-stack React architecture used in Campus Market & MoSH School',
      },
      {
        name: 'Tailwind CSS',
        category: 'Frontend',
        stage: 'building',
        note: 'Utility-first styling and consistent responsive design tokens',
      },

      // Backend
      {
        name: 'Node.js',
        category: 'Backend',
        stage: 'building',
        note: 'Server-side JavaScript runtime for APIs and backend services',
      },
      {
        name: 'Express.js',
        category: 'Backend',
        stage: 'building',
        note: 'REST endpoints and middleware for educational platform backends',
      },
      {
        name: 'Python',
        category: 'Backend',
        stage: 'exploring',
        note: 'Backend scripting and API foundations for learning platforms',
      },
      {
        name: 'FastAPI',
        category: 'Backend',
        stage: 'exploring',
        note: 'Exploring high-speed Python APIs for educational tools',
      },
      {
        name: 'PHP',
        category: 'Backend',
        stage: 'building',
        note: 'Server-side scripting practiced in academic management systems',
      },

      // Databases
      {
        name: 'PostgreSQL',
        category: 'Databases',
        stage: 'using',
        note: 'Relational schema design and structured data modeling',
      },
      {
        name: 'Supabase',
        category: 'Databases',
        stage: 'using',
        note: 'Auth, storage, and Postgres backend for student marketplace workflows',
      },
      {
        name: 'Prisma',
        category: 'Databases',
        stage: 'using',
        note: 'Type-safe ORM schema modeling and database queries',
      },
      {
        name: 'MySQL',
        category: 'Databases',
        stage: 'building',
        note: 'Relational database design for academic registration projects',
      },
      {
        name: 'SQLite',
        category: 'Databases',
        stage: 'exploring',
        note: 'Lightweight embedded persistence for local prototypes',
      },

      // Development Tools
      {
        name: 'Git',
        category: 'Tools',
        stage: 'using',
        note: 'Version control, branching, and clean commit workflows',
      },
      {
        name: 'GitHub',
        category: 'Tools',
        stage: 'using',
        note: 'Code hosting, repository collaboration, and project tracking',
      },
      {
        name: 'VS Code',
        category: 'Tools',
        stage: 'using',
        note: 'Primary code editor and debugging workspace',
      },
      {
        name: 'Postman',
        category: 'Tools',
        stage: 'exploring',
        note: 'API request testing and endpoint verification',
      },

      // Additional Interests
      {
        name: 'Digital Marketing',
        category: 'Interests',
        stage: 'exploring',
        note: 'Audience positioning, growth fundamentals, and digital outreach',
      },
      {
        name: 'AI & Machine Learning',
        category: 'Interests',
        stage: 'exploring',
        note: 'Exploring intelligent workflows and practical software applications',
      },
      {
        name: 'UI/UX Design',
        category: 'Interests',
        stage: 'exploring',
        note: 'Usability, visual hierarchy, and human-centered interfaces',
      },
    ] as SkillItem[],
  },

  projects: {
    sectionTitle: 'Featured Projects',
    subtitle: 'Some of the applications and digital solutions I have been building.',
    items: [
      {
        id: 'campus-market',
        index: '01',
        name: 'Campus Market',
        category: 'Campus Marketplace',
        collaboration: 'Personal Project',
        status: 'In Development',
        summary:
          'A student-focused marketplace concept designed to connect university students through product listings and campus-based buying and selling.',
        technologies: ['Next.js', 'Supabase', 'JavaScript', 'TypeScript', 'Responsive UI'],
        highlights: [
          'Student-focused marketplace experience',
          'Product & service listings with image uploads',
          'Campus pickup options tailored to university communities',
          'Modern responsive frontend architecture',
        ],
        featureBreakdown: {
          inProgress: [
            'Student account flows and campus-oriented listing structure',
            'Product listing creation with image upload integration via Supabase',
            'Responsive marketplace browsing UI built with Next.js',
          ],
          planned: [
            'Campus pickup coordination options',
            'Search filtering by category and university campus availability',
            'Public repository release and live preview deployment',
          ],
        },
        repoUrl: null,
        liveUrl: null,
        accentColor: 'blue',
        blueprintType: 'marketplace',
      },
      {
        id: 'mosh-school',
        index: '02',
        name: 'MoSH School',
        category: 'Educational Technology',
        collaboration: 'Independent Concept',
        status: 'In Development',
        summary:
          'An educational learning platform concept designed to make digital learning accessible to school students, university students, and independent learners.',
        technologies: ['Next.js', 'React', 'Python', 'FastAPI', 'SQLite'],
        highlights: [
          'Multilingual learning experience',
          'Accessible educational resources structure',
          'Learning-focused interface for diverse student levels',
          'Built for school, university, and independent learners',
        ],
        languagesPlanned: ['Afaan Oromo', 'Amharic', 'English'],
        featureBreakdown: {
          inProgress: [
            'Platform architecture planning and learning content structure',
            'Frontend interface concepts with Next.js and React',
            'Exploring Python / FastAPI and SQLite data modeling',
          ],
          planned: [
            'Multilingual interface support for Afaan Oromo, Amharic, and English',
            'Structured courses and accessible study resources',
            'User-oriented progress and study tools',
          ],
        },
        repoUrl: null,
        liveUrl: null,
        accentColor: 'cyan',
        blueprintType: 'multilingual',
      },
      {
        id: 'freshman-exam-platform',
        index: '03',
        name: 'Freshman Exam Platform',
        category: 'Educational Technology',
        collaboration: 'Collaborative Project',
        status: 'In Development',
        summary:
          'An educational platform designed to help university students access learning materials and prepare for examinations.',
        technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'Telegram Bot API'],
        highlights: [
          'Course materials, notes, and examination preparation resources',
          'User authentication and access management',
          'Educational content organization',
          'Telegram bot integration exploration',
        ],
        featureBreakdown: {
          inProgress: [
            'Frontend interface with React / Vite for browsing course materials',
            'Node.js & Express.js backend connected to PostgreSQL via Prisma',
            'Structuring examination resources and user access management',
          ],
          planned: [
            'Premium content architecture',
            'Expanded Telegram Bot API integration for student study updates',
            'Public deployment after content and access verification',
          ],
        },
        repoUrl: null,
        liveUrl: null,
        accentColor: 'violet',
        blueprintType: 'exam',
      },
      {
        id: 'student-course-registration',
        index: '04',
        name: 'Student Course Registration System',
        category: 'Academic Management System',
        collaboration: 'Learning Project',
        status: 'Learning Project · In Development',
        summary:
          'A learning project focused on understanding how frontend interfaces, backend logic, and database systems work together to manage student course registration.',
        technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
        highlights: [
          'End-to-end client, server, and relational database flow',
          'Structured student and course enrollment tables in MySQL',
          'Form handling and server-side PHP logic',
          'Practical academic system modeling',
        ],
        featureBreakdown: {
          inProgress: [
            'Connecting HTML/CSS/JavaScript interfaces to PHP backend scripts',
            'Designing MySQL relational tables for students, courses, and registrations',
          ],
          planned: [
            'Validation workflows and conflict checks for course enrollment',
            'Clean administrative and student summary views',
          ],
          learningFocus: [
            'Understanding HTTP request-response lifecycles and relational joins',
          ],
        },
        repoUrl: null,
        liveUrl: null,
        accentColor: 'indigo',
        blueprintType: 'academic',
      },
    ] as ProjectItem[],
  },

  journey: {
    sectionTitle: 'My Journey',
    headline: 'Education & Learning Progression',
    education: {
      role: 'Computer Science Student',
      program: 'Bachelor of Science in Computer Science',
      institution: 'Ambo University',
      location: 'Ethiopia',
      stage: 'Third Year · Currently Studying',
      description:
        'Building a strong foundation in algorithms, data structures, databases, and software engineering principles while applying classroom concepts to real web projects.',
    },
    milestones: [
      {
        id: 'academic-foundation',
        phase: 'Academic Foundation',
        title: 'Computer Science Studies at Ambo University',
        institutionOrContext: 'Ambo University · Third Year',
        description:
          'Studying core computer science fundamentals including programming logic, Java, database systems, and software problem-solving.',
        highlights: ['Programming Foundations', 'Database Concepts', 'Structured Problem Solving'],
      },
      {
        id: 'web-fundamentals',
        phase: 'Web Development Learning',
        title: 'Frontend Foundations & Responsive Design',
        institutionOrContext: 'Self-Directed & Practical Study',
        description:
          'Mastering semantic HTML5, modern CSS3, JavaScript, and responsive layouts to translate visual ideas into accessible interfaces.',
        highlights: ['HTML5 & CSS3', 'JavaScript ES6+', 'Responsive UI'],
      },
      {
        id: 'practical-projects',
        phase: 'Building Practical Projects',
        title: 'From Classroom Concepts to Real Applications',
        institutionOrContext: 'Independent & Collaborative Projects',
        description:
          'Applying web technologies to solve real student challenges through Campus Market, Freshman Exam Platform, MoSH School, and academic database systems.',
        highlights: ['Campus Market', 'Freshman Exam Platform', 'MoSH School'],
      },
      {
        id: 'fullstack-exploration',
        phase: 'Full-Stack Exploration',
        title: 'Modern Frameworks, APIs & Databases',
        institutionOrContext: 'Frontend + Backend + Data',
        description:
          'Combining React and Next.js on the frontend with Node.js, Express, Python/FastAPI, PHP, PostgreSQL, Prisma, and Supabase on the backend.',
        highlights: ['Next.js & React', 'Node.js & Express', 'PostgreSQL & Supabase'],
      },
      {
        id: 'continuous-growth',
        phase: 'Continuous Development',
        title: 'Internship Readiness & Digital Product Craft',
        institutionOrContext: 'Looking Ahead',
        description:
          'Open to software development internships, junior opportunities, mentorship, and practical freelance collaborations while expanding skills in digital marketing and AI.',
        highlights: ['Internships & Collaboration', 'Digital Marketing', 'AI & UI/UX Curiosity'],
      },
    ] as JourneyMilestone[],
  },

  services: {
    sectionTitle: 'How I Can Create Value',
    subtitle:
      'Applying developing full-stack capabilities and digital curiosity to build clean, practical, user-focused solutions.',
    items: [
      {
        index: '01',
        title: 'Web Development',
        description:
          'Modern, responsive websites and web application development.',
        focusAreas: ['Responsive Interfaces', 'Accessible Semantics', 'Clean Frontend Code'],
      },
      {
        index: '02',
        title: 'Full-Stack Development',
        description:
          'Frontend and backend application development with database integration.',
        focusAreas: ['React & Next.js', 'REST APIs & Auth', 'PostgreSQL & Supabase'],
      },
      {
        index: '03',
        title: 'Digital Marketing',
        description:
          'Interest in helping digital products and businesses improve their online presence.',
        focusAreas: ['Product Positioning', 'Digital Reach', 'User-Centric Messaging'],
      },
    ] as ValueCard[],
  },

  contact: {
    sectionTitle: "Let's Build Something Great Together.",
    description:
      "Have an idea, a project, or an opportunity to collaborate? I'd be happy to connect and discuss how we can create something meaningful.",
    availabilityNote:
      'Open to software development internships, collaborative projects, and suitable freelance opportunities.',
  },

  footer: {
    tagline:
      'Designed and developed with curiosity, creativity, and code by Mosisa Shifera.',
  },
};
