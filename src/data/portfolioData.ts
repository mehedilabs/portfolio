import { PersonalInfo, Project, SkillCategory, EducationItem, AchievementItem } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Mehedi",
  lastName: "Hasan",
  designation: "Full-Stack Web Developer",
  availability: "Available for opportunities",
  location: "Chandpur / Dhaka, Bangladesh",
  email: "mehedi.hasan.bd.dev@gmail.com",
  phone: "01877168787",
  whatsapp: "01977168787",
  whatsappUrl: "https://wa.me/8801977168787",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  twitter: "https://twitter.com/",
  bioHeadline: "More than just code.",
  bioShort:
    "Crafting intuitive, scalable, and responsive web applications with modern technologies. Focused on performance, clean code, and delightful user experiences.",
  aboutStory: [
    "Hello! I'm Mehedi Hasan, a passionate Full-Stack Web Developer based in Bangladesh. My journey into programming started with an intense curiosity about how digital interfaces work behind the scenes and grew into an obsession with creating seamless, interactive web experiences.",
    "Currently pursuing my B.A. (Honours) in Philosophy at Chandpur Government College, my academic background has given me a distinctive edge in software engineering: disciplined logical reasoning, deep critical thinking, and a habit of breaking down complex, abstract problems into elegant, structured solutions.",
    "I focus on the modern JavaScript and TypeScript ecosystem, building full-stack applications with Next.js, React, Node.js, Express, and MongoDB. I care deeply about clean architecture, performance optimization, responsive layouts, and writing maintainable code that delivers real user value.",
    "Outside of coding and academics, I enjoy reading literature, exploring tech articles, following open-source innovations, and brainstorming ideas for practical web applications that solve everyday challenges."
  ],
  quickFocus: [
    {
      title: "Problem Solving",
      description: "Deconstructing real-world workflows into clean, algorithmic web solutions."
    },
    {
      title: "Modern Tech Stack",
      description: "Developing with Next.js App Router, TypeScript, React, and Tailwind CSS."
    },
    {
      title: "Continuous Learning",
      description: "Constantly expanding knowledge in system design, APIs, and modern UI/UX."
    },
    {
      title: "Clean Architecture",
      description: "Writing maintainable, modular, and accessible frontend code."
    }
  ],
  stats: [
    { label: "Completed Projects", value: "3+" },
    { label: "Technologies Mastered", value: "12+" },
    { label: "Continuous Dedication", value: "100%" },
    { label: "Code Quality & Passion", value: "Top" }
  ]
};

export const skillsData: SkillCategory[] = [
  {
    title: "FRONTEND DEVELOPMENT",
    iconName: "frontend",
    description: "Building fast, responsive, and accessible user interfaces",
    skills: [
      { name: "React.js" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "JavaScript (ES6+)" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" }
    ]
  },
  {
    title: "BACKEND DEVELOPMENT",
    iconName: "backend",
    description: "Architecting reliable APIs and server-side logic",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "RESTful APIs" },
      { name: "CRUD Operations" },
      { name: "JSON Data Handling" }
    ]
  },
  {
    title: "TOOLS & PLATFORMS",
    iconName: "tools",
    description: "Essential toolchain and deployment workflows",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Vercel" },
      { name: "npm / package managers" },
      { name: "Postman" }
    ]
  },
  {
    title: "DESIGN & STYLING",
    iconName: "design",
    description: "Creating aesthetic, accessible, and mobile-first layouts",
    skills: [
      { name: "Tailwind CSS" },
      { name: "Responsive Web Design" },
      { name: "Modern UI/UX Principles" },
      { name: "Component Systems" },
      { name: "Dark & Light Mode" },
      { name: "Cross-Browser Compatibility" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    slug: "wedplan",
    title: "WedPlan",
    tagline: "Wedding Planning Platform",
    shortDescription:
      "A modern wedding planning platform designed to simplify the process of discovering wedding services, connecting with vendors, and managing bookings in one place.",
    fullDescription:
      "WedPlan connects customers, vendors, and administrators through a role-based platform with service management, booking workflows, and premium subscriptions.",
    image: "/images/projects/wedplan.png",
    liveUrl: "https://wedplan-mehedilabs.vercel.app/",
    repositories: [
      {
        label: "Frontend Repository",
        shortLabel: "Frontend",
        url: "https://github.com/mehedilabs/wedplan-client"
      },
      {
        label: "Backend Repository",
        shortLabel: "Backend",
        url: "https://github.com/mehedilabs/wedplan-server"
      }
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Better Auth",
      "MongoDB",
      "Express.js",
      "Stripe",
      "Lucide React"
    ],
    role: "Full-Stack Developer",
    category: "Full-Stack Platform",
    overview: [
      "A modern wedding planning platform designed to simplify the process of discovering wedding services, connecting with vendors, and managing bookings in one place.",
      "WedPlan connects customers, vendors, and administrators through a role-based platform with service management, booking workflows, and premium subscriptions.",
      "Built across dedicated client and server repositories using Next.js, TypeScript, Tailwind CSS, shadcn/ui, Better Auth, Express.js, MongoDB, and Stripe."
    ],
    features: [
      "Email/password and Google authentication.",
      "Role-based customer, vendor, and admin access.",
      "Wedding service discovery and browsing.",
      "Service details and booking requests.",
      "Customer booking management.",
      "Vendor service creation and management.",
      "Service approval workflow.",
      "Vendor booking request management.",
      "Admin dashboard and user management.",
      "Stripe-powered premium subscription.",
      "Responsive design and loading/error states."
    ],
    technologies: [
      { name: "Next.js", category: "Frontend" },
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Tailwind CSS", category: "Styling" },
      { name: "shadcn/ui", category: "UI" },
      { name: "Lucide React", category: "UI" },
      { name: "Better Auth", category: "Auth" },
      { name: "Express.js", category: "Backend" },
      { name: "MongoDB", category: "Database" },
      { name: "Stripe", category: "Payments" }
    ],
    architecture: {
      summary:
        "Decoupled client-server architecture separating the Next.js wedding marketplace UI from the Express.js and MongoDB API backend.",
      frontendRepoUrl: "https://github.com/mehedilabs/wedplan-client",
      frontend: [
        "Next.js, React, and TypeScript application",
        "Tailwind CSS, shadcn/ui components, and Lucide React icons",
        "Better Auth client flow with email/password and Google sign-in",
        "Role-based customer, vendor, and admin interfaces with responsive loading and error states"
      ],
      backendRepoUrl: "https://github.com/mehedilabs/wedplan-server",
      backend: [
        "Express.js REST API connected to MongoDB",
        "Role-based access control for customers, vendors, and administrators",
        "Service listing creation, approval workflow, and booking request management",
        "Stripe integration for premium subscriptions"
      ]
    }
  },
  {
    slug: "booknook",
    title: "BookNook",
    tagline: "A Small Online Library",
    shortDescription:
      "A modern online library platform where readers can discover books, explore book details, borrow available copies, and manage their personal library.",
    fullDescription:
      "BookNook makes book discovery and borrowing simple through book management, borrowing workflows, authentication, and personal library features.",
    image: "/images/projects/booknook.png",
    liveUrl: "https://booknook-mehedilabs.vercel.app/",
    repositories: [
      {
        label: "Frontend Repository",
        shortLabel: "Frontend",
        url: "https://github.com/mehedilabs/booknook-client"
      },
      {
        label: "Backend Repository",
        shortLabel: "Backend",
        url: "https://github.com/mehedilabs/booknook-server"
      }
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Better Auth",
      "MongoDB",
      "Express.js",
      "Cloudinary",
      "Swiper",
      "Lucide React",
      "Sonner"
    ],
    role: "Full-Stack Developer",
    category: "Online Library Platform",
    overview: [
      "A modern online library platform where readers can discover books, explore book details, borrow available copies, and manage their personal library.",
      "BookNook makes book discovery and borrowing simple through book management, borrowing workflows, authentication, and personal library features.",
      "Engineered with Next.js 16, React 19, and Tailwind CSS v4 on the client, paired with an Express.js and MongoDB server handling borrowing rules, copy availability, and Cloudinary cover uploads."
    ],
    features: [
      "Email/password and Google authentication.",
      "Browse and discover books.",
      "Detailed book information.",
      "Add, edit, and delete personal book listings.",
      "Borrow available books.",
      "Prevent duplicate active borrowing.",
      "Borrowing history.",
      "Return borrowed books.",
      "Automatic available-copy updates.",
      "User profile management.",
      "Cloudinary book cover uploads.",
      "Responsive interface."
    ],
    technologies: [
      { name: "Next.js 16", category: "Frontend" },
      { name: "React 19", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Tailwind CSS v4", category: "Styling" },
      { name: "shadcn/ui", category: "UI" },
      { name: "Swiper", category: "UI" },
      { name: "Lucide React", category: "UI" },
      { name: "Sonner", category: "UI" },
      { name: "Better Auth", category: "Auth" },
      { name: "Express.js", category: "Backend" },
      { name: "MongoDB", category: "Database" },
      { name: "Cloudinary", category: "Media" }
    ],
    architecture: {
      summary:
        "Full-stack library architecture pairing a Next.js 16 and React 19 frontend with an Express.js and MongoDB backend service.",
      frontendRepoUrl: "https://github.com/mehedilabs/booknook-client",
      frontend: [
        "Next.js 16, React 19, and TypeScript client",
        "Tailwind CSS v4, shadcn/ui, Swiper carousels, Lucide React, and Sonner notifications",
        "Better Auth email/password and Google authentication with user profile management",
        "Book discovery, detailed book views, personal book listing CRUD, and borrowing history"
      ],
      backendRepoUrl: "https://github.com/mehedilabs/booknook-server",
      backend: [
        "Express.js API server with MongoDB data persistence",
        "Borrowing and return endpoints with duplicate active-borrowing prevention",
        "Automatic available-copy inventory updates on borrow and return",
        "Cloudinary book cover upload support"
      ]
    }
  },
  {
    slug: "bazardor",
    title: "BazarDor (বাজার দর)",
    tagline: "Your Everyday Market Price Companion",
    shortDescription:
      "A responsive market price web application that helps users explore the latest available prices of everyday essentials in Bangladesh.",
    fullDescription:
      "Users can browse products by category, compare market prices, track price changes, sort products by price, and view detailed pricing information through a clean and user-friendly interface.",
    image: "/images/projects/bazardor.png",
    liveUrl: "https://bazar-dor-delta.vercel.app/",
    repositories: [
      {
        label: "GitHub Repository",
        shortLabel: "GitHub",
        url: "https://github.com/mehedilabs/bazar-dor"
      }
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "Better Auth",
      "REST API",
      "React Hot Toast"
    ],
    role: "Full-Stack Developer",
    category: "Market Price Tracker",
    overview: [
      "A responsive market price web application that helps users explore the latest available prices of everyday essentials in Bangladesh.",
      "Users can browse products by category, compare market prices, track price changes, sort products by price, and view detailed pricing information through a clean and user-friendly interface.",
      "Implemented in a unified Next.js repository with TypeScript, Tailwind CSS, DaisyUI, Better Auth, REST API integration, React Hot Toast feedback, and loading skeletons."
    ],
    features: [
      "Market price tracking for everyday essentials.",
      "Price change ticker.",
      "Rising and falling price sections.",
      "Product category browsing.",
      "Product details and price summaries.",
      "Minimum, maximum, and average prices.",
      "Market-wise price comparisons.",
      "Sorting by lowest and highest price.",
      "Email/password and social authentication.",
      "Google and GitHub authentication options.",
      "User profile management.",
      "Responsive design.",
      "Loading skeletons and empty states."
    ],
    technologies: [
      { name: "Next.js", category: "Frontend" },
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Tailwind CSS", category: "Styling" },
      { name: "DaisyUI", category: "UI" },
      { name: "React Hot Toast", category: "UI" },
      { name: "Better Auth", category: "Auth" },
      { name: "REST API", category: "API" }
    ],
    architecture: {
      summary:
        "Single-repository Next.js web application integrating REST API market data, Better Auth authentication, and responsive UI components.",
      frontendRepoUrl: "https://github.com/mehedilabs/bazar-dor",
      frontend: [
        "Next.js, React, and TypeScript application architecture",
        "Tailwind CSS, DaisyUI component styling, and React Hot Toast notifications",
        "REST API integration for category browsing, price tickers, min/max/average summaries, sorting, and market comparisons",
        "Better Auth authentication with email/password, Google, and GitHub sign-in plus profile management, loading skeletons, and empty states"
      ]
    }
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "B.A. (Honours) in Philosophy",
    institution: "Chandpur Government College",
    year: "Present",
    location: "Chandpur, Bangladesh",
    isCurrent: true,
    description:
      "Pursuing Bachelor of Arts in Philosophy. The program deepens analytical reasoning, formal logic, epistemology, and ethical inquiry — cultivating strong cognitive foundations that translate directly into structured software architecture and problem solving.",
    highlights: [
      "Formal logic & symbolic reasoning",
      "Critical thinking and structured argumentation",
      "Ethical considerations in modern technology"
    ]
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Bhasha Sainik Ajit Guha Maha Biddalay",
    year: "2021",
    location: "Cumilla / Chandpur, Bangladesh",
    description:
      "Completed Higher Secondary Certificate with dedicated academic focus, laying solid foundations in analytical sciences, communication, and self-directed study.",
    highlights: [
      "Academic excellence in core curriculum",
      "Active participation in co-curricular activities"
    ]
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Kachua Government Pilot High School",
    year: "2019",
    location: "Kachua, Chandpur, Bangladesh",
    description:
      "Completed Secondary School Certificate with strong academic discipline, curiosity in computing sciences, and foundational mathematics.",
    highlights: [
      "Early exploration of computer systems and web concepts",
      "Foundational mathematics and science coursework"
    ]
  }
];

export const achievementsData: AchievementItem[] = [
  {
    title: "Full-Stack Web Developer",
    organization: "Practical Engineering Milestone",
    year: "2024",
    badge: "Milestone",
    description:
      "Successfully developed, deployed, and verified full-stack web applications (WedPlan, BookNook, and BazarDor) on modern cloud infrastructure."
  },
  {
    title: "Frontend Engineering & Responsive UI",
    organization: "Continuous Building & Best Practices",
    year: "2024",
    badge: "Specialization",
    description:
      "Mastered modern frontend engineering with React, Next.js App Router, TypeScript, and Tailwind CSS, adhering to semantic HTML, accessibility standards, and mobile-first principles."
  }
];

export const navigationLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];

