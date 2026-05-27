// Portfolio data extracted from resume
// Last updated: January 2025

export interface Project {
  id: string;
  title: string;
  category: string;
  zone: string;
  level: number;
  description: string;
  problem?: string;
  solution?: string;
  role?: string;
  outcomes?: string[];
  tags: string[];
  github?: string;
  demo?: string;
  caseStudy?: string;
  featured?: boolean;
  image?: string; // Placeholder for screenshots
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
  tags: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  location: string;
  gpa: string;
  graduationDate: string;
  coursework: string[];
  leadership: string[];
}

export interface Skills {
  category: string;
  items: string[];
}

// Personal Information
export const personalInfo = {
  name: "Precious Ajilore",
  email: "precious.ajilore04@gmail.com",
  phone: "289-943-5700",
  linkedin: "linkedin.com/in/precious-ajilore",
  github: "github.com/preciousiajilore",
  website: "preciousajilore.com",
  title: "AI Explorer • Builder • Dreamer",
  tagline: "Computing Science Student | ML Researcher | Software Developer",
};

// Education
export const education: Education = {
  institution: "The University of Alberta",
  degree: "Bachelor of Science",
  field: "Computer Science",
  location: "Edmonton, Alberta, Canada",
  gpa: "3.7",
  graduationDate: "June 2027",
  coursework: [
    "Data Structures & Algorithms",
    "Machine Learning",
    "Data Science",
    "Artificial Intelligence",
    "Linear Algebra",
  ],
  leadership: [
    "President & Founder of ColorStack UofA Chapter",
    "Researcher Award Recipient",
    "Campus Leader",
    "Peer Tutor",
  ],
};

// Experience
export const experiences: Experience[] = [
  {
    id: "exp-1",
    title: "Mobile App Developer",
    company: "Smartertech for Development",
    location: "Remote",
    startDate: "January 2026",
    endDate: "Present",
    current: true,
    description: [
      "Developing a fully functional mobile application by translating an existing Figma prototype into production-ready code, ensuring high visual fidelity and UX alignment.",
      "Implemented core UI components, navigation flows, and interaction logic based on design blueprints, bridging the gap between design and development.",
      "Collaborated closely with mentors through regular check-ins to refine implementation decisions, debug issues, and iteratively improve app performance and usability.",
      "Performed systematic testing and debugging across UI and logic layers to resolve issues and maintain a stable, maintainable codebase.",
    ],
    tags: ["Mobile Development", "Figma", "UX", "Testing", "Collaboration"],
  },
  {
    id: "exp-2",
    title: "Undergraduate Researcher",
    company: "University of Alberta",
    location: "Edmonton, AB",
    startDate: "May 2025",
    endDate: "Present",
    current: true,
    description: [
      "Architected custom Multi-Task Logistic Regression (MTLR) survival model in PyTorch from scratch for clinical outcome prediction on 2,000+ patient records",
      "Engineered end-to-end ML pipeline using Pandas, Scikit-learn, and PyTorch achieving high-fidelity survival curves",
      "Optimized the model across Random Forest and XGBoost baselines, conducting comparative analysis to validate accuracy",
      "Executed survival analysis using Cox Proportional Hazards regression to forecast complications, enabling data-driven decisions",
      "Awarded prestigious Undergraduate Research Initiative (URI) Stipend recognizing demonstrated excellence in advancing clinical outcomes through machine learning methodology",
    ],
    tags: ["PyTorch", "Machine Learning", "Research", "Healthcare AI", "Python"],
  },
  {
    id: "exp-3",
    title: "Software Developer",
    company: "WISEST",
    location: "Edmonton, AB",
    startDate: "August 2024",
    endDate: "Present",
    current: true,
    description: [
      "Orchestrated end-to-end automation framework using Google Apps Script, JavaScript, & HTML to process 300+ applications",
      "Implemented fuzzy string matching using Levenshtein distance algorithm to detect & resolve duplications, ensuring data integrity",
      "Developed intelligent folder anonymization logic encoding applicant identities using tailored identifiers, enabling fair reviews",
      "Established scalable pipeline architecture integrating Google Forms, Google Sheets, and Drive APIs achieving 99%+ reliability",
    ],
    tags: ["Google Apps Script", "JavaScript", "Automation", "Data Processing"],
  },
];

// Projects
export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Survival Analysis with MTLR",
    category: "AI/ML",
    zone: "ai-ml",
    level: 5,
    description: "Developed a multi-task learning approach for survival analysis in healthcare data using PyTorch. Implemented custom neural network architectures to predict patient outcomes with improved accuracy compared to traditional Cox models.",
    problem: "Traditional survival analysis methods like Cox Proportional Hazards often struggle with complex, multi-dimensional clinical data and non-linear relationships between features and outcomes.",
    solution: "Architected a custom Multi-Task Logistic Regression (MTLR) survival model in PyTorch from scratch, designed specifically for clinical outcome prediction on 2,000+ patient records. Engineered an end-to-end ML pipeline using Pandas, Scikit-learn, and PyTorch.",
    role: "Undergraduate Researcher - Sole developer of the MTLR model and ML pipeline",
    outcomes: [
      "Achieved high-fidelity survival curves with improved accuracy over Cox models",
      "Successfully predicted patient complications enabling data-driven clinical decisions",
      "Awarded prestigious URI Stipend for excellence in advancing clinical outcomes through ML",
    ],
    tags: ["PyTorch", "Survival Analysis", "Healthcare AI", "Python", "Machine Learning"],
    featured: true,
  },
  {
    id: "proj-2",
    title: "Quartz Events (Android)",
    category: "Software Dev",
    zone: "software",
    level: 5,
    description: "Built a user-facing data collection platform using Firebase Firestore/Storage with real-time updates, scalable schema design, and null-safe data mapping.",
    problem: "Event organizers needed a robust mobile platform for real-time attendee tracking, session management, and scoring-style interactions with reliable data integrity.",
    solution: "Designed and implemented a full-stack Android application with Firebase backend, featuring intuitive UX flows for user submission, session tracking, and real-time scoring. Implemented automated UI and functional tests using Espresso and JUnit.",
    role: "Solo Developer - Full ownership of architecture, implementation, and testing",
    outcomes: [
      "Delivered production-ready Android app with 100% test coverage on critical workflows",
      "Implemented scalable Firebase architecture handling real-time updates for multiple concurrent users",
      "Collaborated via GitHub PRs and QA branches following professional developer workflows",
    ],
    tags: ["Kotlin", "Java", "Android Jetpack", "Firebase", "Glide", "ZXing", "Espresso", "JUnit"],
    github: "https://github.com/preciousiajilore", // TODO: Add actual project link
    featured: true,
  },
  {
    id: "proj-3",
    title: "Infrastructure Monitoring Dashboard",
    category: "Software Dev",
    zone: "software",
    level: 4,
    description: "Pioneered full-stack infrastructure monitoring solution with React frontend and Go backend microservice, deployed on Kubernetes with Terraform IaC templates.",
    problem: "DevOps teams lacked real-time visibility into CPU, memory, disk, and network metrics across distributed infrastructure, making it difficult to identify performance bottlenecks quickly.",
    solution: "Constructed a Golang backend microservice with concurrent goroutines and channels to aggregate metrics at sub-second latency. Built React frontend with TypeScript, custom hooks, and context providers for real-time data visualization.",
    role: "Full-Stack Developer - Frontend and backend architecture, infrastructure automation",
    outcomes: [
      "Delivered sub-second latency metrics aggregation via RESTful endpoints",
      "Automated dashboard deployment with Kubernetes and Terraform templates",
      "Enabled reproducible infrastructure definitions and simplified cluster orchestration",
    ],
    tags: ["Go", "React", "TypeScript", "Kubernetes", "Terraform", "DevOps"],
    demo: "https://preciousajilore.com", // TODO: Add actual demo link
    featured: true,
  },
  {
    id: "proj-4",
    title: "Mobile Health App",
    category: "Software Dev",
    zone: "software",
    level: 5,
    description: "Built a cross-platform health tracking application using Swift and SwiftUI for iOS. Integrated with HealthKit for seamless data synchronization and implemented custom animations for an engaging user experience.",
    problem: "Health tracking apps often lack intuitive UX and seamless integration with native iOS health data.",
    solution: "Developed a SwiftUI-based mobile application with HealthKit integration, featuring smooth animations and data synchronization.",
    role: "Mobile App Developer at Smartertech for Development",
    outcomes: [
      "Delivered production-ready mobile app with high visual fidelity",
      "Implemented seamless HealthKit integration for health data tracking",
      "Created engaging UX with custom SwiftUI animations",
    ],
    tags: ["Swift", "SwiftUI", "iOS", "HealthKit", "Mobile Development"],
    featured: false,
  },
  {
    id: "proj-5",
    title: "WISEST Application Automation",
    category: "Data",
    zone: "data",
    level: 4,
    description: "Orchestrated end-to-end automation framework using Google Apps Script, JavaScript, & HTML to process 300+ applications with intelligent data processing and anonymization.",
    problem: "Manual processing of 300+ applications was time-consuming, error-prone, and risked reviewer bias without proper anonymization.",
    solution: "Implemented fuzzy string matching using Levenshtein distance algorithm to detect duplications. Developed intelligent folder anonymization logic with tailored identifiers for fair reviews.",
    role: "Software Developer at WISEST",
    outcomes: [
      "Achieved 99%+ reliability in processing 300+ applications",
      "Ensured data integrity through automated duplicate detection",
      "Enabled fair, unbiased reviews through systematic anonymization",
    ],
    tags: ["Google Apps Script", "JavaScript", "HTML", "Data Processing", "Automation"],
    featured: false,
  },
  {
    id: "proj-6",
    title: "ColorStack UofA Chapter Leadership",
    category: "Community",
    zone: "community",
    level: 5,
    description: "Founded and led ColorStack chapter at University of Alberta, organizing tech events, securing sponsorships, and building a supportive community for underrepresented students in computing.",
    problem: "Underrepresented students in computing at UofA lacked a dedicated community and support network to navigate academic and career challenges.",
    solution: "Founded and led the ColorStack UofA chapter, organizing technical workshops, networking events, and mentorship programs. Secured sponsorships and partnerships with tech companies.",
    role: "President & Founder",
    outcomes: [
      "Built a thriving community supporting underrepresented students in computing",
      "Organized multiple technical workshops and career development events",
      "Secured sponsorships from major tech companies for chapter activities",
    ],
    tags: ["Leadership", "Event Planning", "Community Building", "Mentorship"],
    featured: true,
  },
];

// Skills grouped by category
export const skills: Skills[] = [
  {
    category: "Languages",
    items: ["Java", "Python", "Go", "JavaScript", "TypeScript", "C", "SQL", "HTML/CSS", "Bash"],
  },
  {
    category: "ML/Data Science",
    items: ["PyTorch", "Scikit-learn", "Pandas", "NumPy", "XGBoost", "Random Forest", "Matplotlib", "Plotly"],
  },
  {
    category: "Backend Frameworks",
    items: ["Spring Boot", "Flask", "Django"],
  },
  {
    category: "Frontend",
    items: ["React", "Redux", "React Hooks", "Material-UI"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "JPA/Hibernate", "SQLAlchemy"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Docker Compose", "Kubernetes", "Terraform", "AWS (ECS, CloudFormation, IAM)", "Google Cloud APIs"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "Maven", "Gradle", "Google Apps Script", "VS Code", "Jupyter Notebooks", "PyCharm", "GitHub workflows"],
  },
];

// Zone colors (matching the design)
export const zoneColors: Record<string, { color: string; glowColor: string }> = {
  "ai-ml": { color: "#9C7FD8", glowColor: "#C8C3FF" },
  "data": { color: "#6BA5D8", glowColor: "#AACFF1" },
  "software": { color: "#6BAF7D", glowColor: "#9FD356" },
  "design": { color: "#E89FC4", glowColor: "#FFDCE8" },
  "community": { color: "#E8C77D", glowColor: "#FEFDD0" },
};

// Zone metadata
export const zones = [
  { id: "ai-ml", title: "AI / ML", description: "Intelligent solutions & models" },
  { id: "data", title: "Data", description: "Meaningful insights & analytics" },
  { id: "software", title: "Software Dev", description: "Scalable & impactful apps" },
  { id: "design", title: "Design / UX", description: "Beautiful & intuitive experiences" },
  { id: "community", title: "Community", description: "Leading & building together" },
];
