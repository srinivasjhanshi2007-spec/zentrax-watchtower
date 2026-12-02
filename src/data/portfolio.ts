export type ProjectCategory = "Java" | "Web Development" | "Other";

export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  visual: "records" | "calculator" | "gallery";
  repositoryUrl: string | null;
  demoUrl: string | null;
};

export const portfolioData = {
  profile: {
    name: "Vadde Jhanshi",
    firstName: "Jhanshi",
    title: "Java Developer | Software Developer",
    education: "B.Tech in Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    graduationYear: 2028,
    introduction: "I build software, solve problems, and explore the future of technology.",
    about: [
      "I'm Vadde Jhanshi, a Computer Science student specializing in Artificial Intelligence and Machine Learning.",
      "I'm passionate about software development, problem-solving, and building practical applications using programming.",
      "I enjoy exploring Java, Python, data structures, and modern technologies while continuously improving my technical skills.",
      "My goal is to grow as a software developer, build meaningful projects, and contribute to innovative technology solutions.",
      "Currently, I'm focused on strengthening my programming fundamentals, practicing DSA, and developing projects that turn ideas into useful applications.",
    ],
  },
  links: {
    email: null as string | null,
    github: null as string | null,
    linkedin: null as string | null,
    resumePath: null as string | null,
  },
  skills: [
    {
      name: "Programming languages",
      icon: "code",
      items: ["Java", "Python"],
    },
    {
      name: "Computer science fundamentals",
      icon: "braces",
      items: ["Data Structures and Algorithms", "Object-Oriented Programming", "Programming Fundamentals", "Problem Solving"],
    },
    {
      name: "Development tools",
      icon: "terminal",
      items: ["Git", "GitHub", "Visual Studio Code"],
    },
    {
      name: "Web technologies",
      icon: "layout",
      items: ["HTML", "CSS", "JavaScript"],
    },
    {
      name: "AI and machine learning",
      icon: "brain",
      items: ["Artificial Intelligence Fundamentals", "Machine Learning Fundamentals", "AI/ML Coursework"],
    },
  ],
  projects: [
    {
      id: "student-management-system",
      title: "Student Management System",
      description: "A Java-based application designed to manage student information and perform basic student record operations.",
      category: "Java",
      technologies: ["Java", "Object-Oriented Programming"],
      visual: "records",
      repositoryUrl: null,
      demoUrl: null,
    },
    {
      id: "codealpha-calculator",
      title: "CodeAlpha Calculator",
      description: "A calculator application developed as part of my CodeAlpha project work.",
      category: "Other",
      technologies: [],
      visual: "calculator",
      repositoryUrl: null,
      demoUrl: null,
    },
    {
      id: "image-gallery",
      title: "Image Gallery",
      description: "A project focused on displaying and organizing images through a visual gallery interface.",
      category: "Other",
      technologies: [],
      visual: "gallery",
      repositoryUrl: null,
      demoUrl: null,
    },
  ] satisfies PortfolioProject[],
  achievements: [
    {
      title: "Southzone Volleyball Player",
      description: "An achievement that reflects my dedication, discipline, teamwork, and commitment to continuous improvement.",
      type: "Athletics",
    },
  ],
  additionalAchievements: [] as Array<{ title: string; description: string; type: string }>,
  contactCopy:
    "I'm always interested in learning, collaborating on meaningful projects, and connecting with people in the technology community. If you'd like to discuss a project, share an opportunity, or simply connect, let's build something meaningful together.",
};