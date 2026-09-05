export interface SkillItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'devops' | 'cs-fundamentals';
  status: 'mastered' | 'in-progress' | 'roadmap';
  progress: number;
  icon: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  badge: string;
  highlights: string[];
  isFeatured: boolean;
}

export const PROFILE_INFO = {
  name: "Nguyễn Minh Quang",
  englishName: "Minh Quang Nguyen",
  tagline: "Computer Science Sophomore @ UIT (VNU-HCM)",
  headline: "Crafting High-Performance Backends with Pixel-Perfect Frontend Finesse",
  bio: "Sinh viên năm 2 ngành Khoa học Máy tính tại Trường Đại học Công nghệ Thông tin (UIT - ĐHQG TP.HCM). Sở hữu nền tảng vững chắc về hệ sinh thái Frontend hiện đại (React, Next.js App Router, TypeScript, Tailwind CSS), và đang dồn toàn bộ tâm huyết mở rộng sang kiến trúc Backend doanh nghiệp với Java Core, Spring Boot, SQL Server và Distributed Systems.",
  university: "Trường Đại học Công nghệ Thông tin (UIT) - ĐHQG TP.HCM",
  universityShort: "UIT - VNUHCM",
  major: "Khoa học Máy tính (Computer Science)",
  year: "Năm 2 (Sophomore - 2024 - 2028)",
  status: "Sẵn sàng cho thực tập Software Engineer / Java Backend 2025 - 2026",
  email: "nmquang132007@gmail.com",
  phone: "0354477874",
  phoneFormatted: "0354.477.874",
  github: "https://github.com/MinhQuangNguyen321",
  linkedin: "https://www.linkedin.com/in/minhquang-nguyen/",
  location: "TP. Hồ Chí Minh, Việt Nam",
};

export const STATS_SUMMARY = [
  { label: "Công nghệ làm chủ", value: "12+", suffix: "Techs", color: "from-accent-cyan to-accent-sky" },
  { label: "Tiến độ lộ trình Backend", value: "70%", suffix: "Sprint", color: "from-accent-indigo to-accent-violet" },
  { label: "Mục tiêu thực tập", value: "2025", suffix: "- 2026", color: "from-accent-emerald to-accent-cyan" },
  { label: "Trường đại học", value: "UIT", suffix: "VNUHCM", color: "from-amber-400 to-orange-500" },
];

export const SKILLS_DATA: SkillItem[] = [
  // FRONTEND (MASTERED)
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    status: "mastered",
    progress: 100,
    icon: "html",
    description: "Cấu trúc Semantic web chuẩn SEO, Accessibility (a11y), tối ưu hóa cấu trúc DOM.",
    tags: ["Semantic", "SEO", "A11y"]
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    status: "mastered",
    progress: 100,
    icon: "css",
    description: "Flexbox, CSS Grid, Keyframes Animation, Custom Properties, Responsive Design.",
    tags: ["Flexbox", "Grid", "Animations"]
  },
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    category: "frontend",
    status: "mastered",
    progress: 95,
    icon: "js",
    description: "Async/Await, Promises, Closures, Prototype, Event Loop, Destructuring, Modular JS.",
    tags: ["ES6+", "Async", "Event Loop"]
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    status: "mastered",
    progress: 92,
    icon: "ts",
    description: "Strict Type System, Generics, Interfaces, Type Narrowing, Utility Types.",
    tags: ["Generics", "Strict Type", "Safety"]
  },
  {
    id: "react",
    name: "React (v18/v19)",
    category: "frontend",
    status: "mastered",
    progress: 92,
    icon: "react",
    description: "Hooks (useState, useEffect, useMemo, useCallback), Custom Hooks, Context API, Virtual DOM.",
    tags: ["Hooks", "Virtual DOM", "SPA"]
  },
  {
    id: "nextjs",
    name: "Next.js (App Router)",
    category: "frontend",
    status: "mastered",
    progress: 90,
    icon: "nextjs",
    description: "App Router, React Server Components (RSC), SSR, SSG, ISR, Server Actions, Route Handlers.",
    tags: ["App Router", "SSR / SSG", "RSC"]
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    status: "mastered",
    progress: 95,
    icon: "tailwind",
    description: "Utility-first workflow, Custom Design Tokens, Responsive Modifiers, Dark Mode, JIT engine.",
    tags: ["Utility-first", "Dark Mode", "Design System"]
  },
  {
    id: "scss",
    name: "SCSS / Sass",
    category: "frontend",
    status: "mastered",
    progress: 90,
    icon: "sass",
    description: "Variables, Mixins, Nesting, Partials, Architecture 7-1 pattern.",
    tags: ["Mixins", "Nesting", "Architecture"]
  },
  {
    id: "bootstrap",
    name: "Bootstrap 5",
    category: "frontend",
    status: "mastered",
    progress: 90,
    icon: "bootstrap",
    description: "Responsive 12-column Grid System, Pre-built UI Components, Utilities.",
    tags: ["Grid", "Components", "Responsive"]
  },
  {
    id: "state-query",
    name: "Zustand & TanStack Query",
    category: "frontend",
    status: "mastered",
    progress: 90,
    icon: "redux",
    description: "Client State nhẹ nhàng với Zustand. Server State & Cache Invalidation với TanStack Query.",
    tags: ["Zustand", "React Query", "Cache Invalidation"]
  },
  {
    id: "redux",
    name: "Redux Toolkit (RTK)",
    category: "frontend",
    status: "in-progress",
    progress: 80,
    icon: "redux",
    description: "createSlice, createAsyncThunk, RTK Query, Immutability với Immer. Đang hoàn thiện nâng cao.",
    tags: ["RTK", "Slices", "AsyncThunk"]
  },

  // DEVOPS & TOOLS (MASTERED)
  {
    id: "git-github",
    name: "Git & GitHub",
    category: "devops",
    status: "mastered",
    progress: 95,
    icon: "git",
    description: "Git Flow, Branching Strategies, Interactive Rebase, Merge Conflicts, Pull Request Review.",
    tags: ["Git Flow", "PR Workflow", "Rebase"]
  },
  {
    id: "github-actions",
    name: "CI/CD với GitHub Actions",
    category: "devops",
    status: "mastered",
    progress: 85,
    icon: "githubactions",
    description: "Tự động hóa build, chạy test, type-check và deploy tự động khi push hoặc merge code.",
    tags: ["CI/CD", "Workflows", "Automation"]
  },

  // BACKEND & PERSISTENCE (IN PROGRESS / ACTIVE SPRINT)
  {
    id: "java-core",
    name: "Java Core (OOP & Advanced)",
    category: "backend",
    status: "in-progress",
    progress: 75,
    icon: "java",
    description: "4 tính chất OOP, Collections Framework, Multithreading, Generics, Stream API, Exception Handling.",
    tags: ["OOP", "Multithreading", "Stream API"]
  },
  {
    id: "sql-server",
    name: "SQL & SQL Server",
    category: "backend",
    status: "in-progress",
    progress: 70,
    icon: "mssql",
    description: "Thiết kế Schema cơ sở dữ liệu quan hệ, Indexing, Joins phức tạp, Stored Procedures, Transactions.",
    tags: ["Schema Design", "Indexing", "ACID"]
  },
  {
    id: "spring-boot",
    name: "Spring Boot & Postman",
    category: "backend",
    status: "in-progress",
    progress: 68,
    icon: "spring",
    description: "RESTful API Design, Spring Data JPA, Hibernate, Spring Security (JWT), Postman Automated Testing.",
    tags: ["REST API", "JPA/Hibernate", "JWT Security"]
  },
  {
    id: "microservices",
    name: "Microservices Architecture",
    category: "backend",
    status: "roadmap",
    progress: 35,
    icon: "docker",
    description: "Service Discovery, API Gateway, Event-Driven Architecture, Inter-service communication.",
    tags: ["API Gateway", "Decoupled", "Event-Driven"]
  },

  // DEVOPS & CLOUD (ROADMAP)
  {
    id: "docker",
    name: "Docker Containerization",
    category: "devops",
    status: "roadmap",
    progress: 45,
    icon: "docker",
    description: "Dockerfile, Multi-stage builds, Docker Compose để đóng gói ứng dụng full-stack đồng bộ.",
    tags: ["Containers", "Compose", "Multi-stage"]
  },
  {
    id: "aws",
    name: "AWS Cloud Fundamentals",
    category: "devops",
    status: "roadmap",
    progress: 30,
    icon: "aws",
    description: "EC2 Virtual Servers, S3 Object Storage, RDS Managed Database, IAM Security Roles.",
    tags: ["EC2", "S3", "RDS"]
  },

  // CS FUNDAMENTALS & CAREER
  {
    id: "system-design",
    name: "System Design",
    category: "cs-fundamentals",
    status: "roadmap",
    progress: 40,
    icon: "git",
    description: "Load Balancing, Caching strategies (Redis), Database Sharding, High Availability & Latency.",
    tags: ["Scalability", "Caching", "Load Balancer"]
  },
  {
    id: "dsa",
    name: "DSA (Data Structures & Algorithms)",
    category: "cs-fundamentals",
    status: "in-progress",
    progress: 60,
    icon: "js",
    description: "Arrays, Linked Lists, Binary Trees, Graphs, Dynamic Programming, Binary Search trên LeetCode.",
    tags: ["LeetCode", "Algorithms", "Optimization"]
  },
  {
    id: "interview-prep",
    name: "CV & Phỏng vấn Kỹ thuật",
    category: "cs-fundamentals",
    status: "in-progress",
    progress: 55,
    icon: "ts",
    description: "Chuẩn hóa CV tiêu chuẩn kỹ sư phần mềm, Mock interview kiến thức CS, System Q&A và Live Coding.",
    tags: ["Tech Interview", "Behavioral", "Live Coding"]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "capstone-fullstack",
    title: "Full-Stack Enterprise CV & Portfolio Platform",
    subtitle: "Nền tảng Quản lý CV & Hồ sơ Kỹ sư Đa người dùng",
    description: "Dự án nền tảng kết hợp giữa giao diện người dùng Next.js 14 (App Router) tốc độ cao và tầng dịch vụ Backend Java Spring Boot mạnh mẽ, lưu trữ trên SQL Server.",
    category: "Full-Stack Capstone",
    techStack: ["Next.js 14", "Spring Boot", "SQL Server", "TypeScript", "Tailwind CSS", "JWT"],
    githubUrl: "https://github.com/MinhQuangNguyen321",
    badge: "Đang phát triển (Active Capstone)",
    isFeatured: true,
    highlights: [
      "Kiến trúc tách rời (Decoupled Client-Server) với REST API chuẩn hóa",
      "Xác thực phi trạng thái (Stateless Authentication) bằng JSON Web Token (JWT)",
      "Thiết kế cơ sở dữ liệu quan hệ SQL Server tối ưu với Indexing và Stored Procedures",
      "Giao diện Glassmorphism mượt mà tối ưu Core Web Vitals"
    ]
  },
  {
    id: "nextjs13-learning",
    title: "Next.js Learning Application",
    subtitle: "Dự án Nghiên cứu & Thực hành Toàn diện Next.js App Router",
    description: "Ứng dụng chuyên sâu thực nghiệm các tính năng cốt lõi của Next.js bao gồm Server Components, Dynamic Routing, Layouts lồng nhau và cơ chế Fetching / Caching tối ưu.",
    category: "Frontend Architecture",
    techStack: ["Next.js", "React", "TypeScript", "CSS Modules", "API Routes"],
    githubUrl: "https://github.com/MinhQuangNguyen321/nextjs13-learning",
    badge: "Học tập & Thực hành",
    isFeatured: false,
    highlights: [
      "Thực hành sâu Server-side Rendering (SSR) và Static Site Generation (SSG)",
      "Xây dựng Route Handlers tương tác Backend logic nội bộ",
      "Cấu trúc thư mục theo chuẩn mô-đun hóa dễ mở rộng",
      "Quản lý trạng thái và tối ưu hóa tải trang dưới 1.2s"
    ]
  },
  {
    id: "weather-app",
    title: "Live Weather Web Application",
    subtitle: "Ứng dụng Dự báo Thời tiết Trực quan Thời gian thực",
    description: "Web app dự báo thời tiết tra cứu theo địa điểm toàn cầu, tích hợp OpenWeatherMap API, tự động phát hiện vị trí hiện tại và hiển thị biểu đồ nhiệt độ theo giờ.",
    category: "Web Application",
    techStack: ["JavaScript", "HTML5", "CSS3", "Weather API", "Responsive Design"],
    githubUrl: "https://github.com/MinhQuangNguyen321/weather-app",
    badge: "Học tập & Thực hành",
    isFeatured: false,
    highlights: [
      "Tích hợp Geolocation API để tự động phát hiện vị trí người dùng",
      "Xử lý bất đồng bộ Asynchronous JavaScript với Fetch & Promise Handling",
      "Giao diện thích ứng linh hoạt (Adaptive UI) thay đổi phong cách theo điều kiện thời tiết",
      "Tương thích hoàn hảo trên các thiết bị di động và máy tính bảng"
    ]
  }
];

export const ROADMAP_STAGES = [
  {
    phase: "Giai đoạn 01",
    title: "Frontend Mastery (Nền tảng & Ứng dụng cao cấp)",
    status: "Hoàn thành 100% ✅",
    progress: 100,
    items: ["HTML5", "CSS3 / SCSS", "JavaScript (ES6+)", "TypeScript", "React", "Next.js (App Router)", "Tailwind CSS", "Bootstrap", "Zustand + TanStack Query"],
    color: "emerald"
  },
  {
    phase: "Giai đoạn 02",
    title: "DevOps & Tự động hóa Pipeline",
    status: "Hoàn thành 90% ✅",
    progress: 90,
    items: ["Git & GitHub Flow", "CI/CD GitHub Actions", "Semantic Commits & Code Review"],
    color: "cyan"
  },
  {
    phase: "Giai đoạn 03",
    title: "Enterprise Backend Core (Tập trung trọng điểm)",
    status: "Đang tăng tốc 70% ⏳",
    progress: 70,
    items: ["Java Core (OOP, Multithreading, Streams)", "SQL Server (Schema & Query Tuning)", "Spring Boot & RESTful APIs", "Postman API Automation"],
    color: "indigo"
  },
  {
    phase: "Giai đoạn 04",
    title: "Cloud, Microservices & Hệ thống Phân tán",
    status: "Kế hoạch quý tới 35% ⏳",
    progress: 35,
    items: ["Docker Containerization", "AWS Cloud Services (EC2, S3, RDS)", "Microservices Architecture", "System Design & Caching"],
    color: "amber"
  },
  {
    phase: "Giai đoạn 05",
    title: "Nền tảng Khoa học Máy tính & Sẵn sàng Phỏng vấn",
    status: "Luyện tập hàng ngày 55% ⏳",
    progress: 55,
    items: ["Data Structures & Algorithms (LeetCode)", "Object-Oriented Design Patterns", "CV Chuẩn hóa & Mock Technical Interviews"],
    color: "violet"
  }
];
