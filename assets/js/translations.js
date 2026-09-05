/**
 * Bilingual Translations Dictionary (Vietnamese & English)
 * Portfolio of Nguyen Minh Quang (CS @ UIT)
 */

const translations = {
  vi: {
    // Meta & Header
    "nav.about": "Giới thiệu",
    "nav.skills": "Kỹ năng",
    "nav.roadmap": "Lộ trình",
    "nav.projects": "Dự án",
    "nav.contact": "Liên hệ",
    "btn.getInTouch": "Liên hệ ngay",
    "theme.title": "Chuyển chế độ Sáng / Tối",

    // Hero Section
    "hero.status": "Sẵn sàng cho thực tập & dự án • UIT ĐHQG-HCM",
    "hero.title": `Crafting modern <span class="scribble-wrapper" data-scribble="1">
      interfaces
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M4 18C45 6 125 4 246 12C180 18 85 22 25 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </span><br>with solid <span class="serif-italic">engineering</span> &amp; curiosity.`,
    "hero.subtitle": `Xin chào, mình là <strong>Nguyễn Minh Quang</strong> — Sinh viên năm 2 ngành Khoa học Máy tính tại <span class="highlight-text">Đại học Công nghệ Thông tin (UIT - ĐHQG-HCM)</span>. Đam mê xây dựng web ứng dụng hiệu năng cao với React, Next.js 16 và đang mở rộng sâu vào Backend với Java Core, Spring Boot 4 &amp; Hệ thống phân tán.`,
    "hero.btnProjects": "Khám phá dự án",
    "hero.btnContact": "Liên hệ ngay",

    // Hero Portrait Badges
    "hero.portraitBadgeTop": "Sẵn sàng thực tập • UIT CS",
    "hero.portraitName": "Nguyễn Minh Quang",
    "hero.portraitSub": "Khoa học Máy tính • UIT (ĐHQG TP.HCM)",
    "hero.portraitTooltipBadge": "Hồ sơ lập trình viên",
    "hero.portraitTooltipTitle": "Nguyễn Minh Quang",
    "hero.portraitTooltipDesc": "Sinh viên năm 2 CS • UIT ĐHQG-HCM",

    // Hero Workspace / Code
    "hero.codeLevel": "'Đã học vững & làm các dự án cơ bản'",
    "hero.pin1Badge": "Trọng tâm Frontend",
    "hero.pin1Title": "Modern React & Next.js 16",
    "hero.pin1Desc": "App Router, Server Actions & UI Tối ưu",
    "hero.pin2Badge": "Quy trình DevOps",
    "hero.pin2Title": "Git & GitHub Actions CI/CD",
    "hero.pin2Desc": "Tự động hoá quy trình kiểm thử & deploy",
    "hero.pin3Badge": "Lộ trình Backend",
    "hero.pin3Title": "Java Core & Spring Boot 4",
    "hero.pin3Desc": "RESTful API, Microservices & System Design",
    "hero.metricSkillsNum": "12+ Kỹ năng",
    "hero.metricSkillsDesc": "Đã học & làm dự án cơ bản",
    "hero.metricUitNum": "CS @ UIT",
    "hero.metricUitDesc": "ĐHQG TP. Hồ Chí Minh",
    "hero.caption":
      "💡 Di chuột vào các điểm ghim để xem chi tiết kiến trúc & công nghệ",
    "hero.scrollHint": "Cuộn xuống để xem Skills ↓",

    // About Section
    "about.index": "01",
    "about.label": "Giới thiệu bản thân",
    "about.heading": `Xây dựng nền tảng vững chắc từ <span class="scribble-wrapper" data-scribble="2">
      giảng đường
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M3 17C60 6 150 5 245 13C170 19 80 23 20 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </span> đến sản phẩm thực tế.`,
    "about.lead": `"Mình tin rằng một lập trình viên giỏi không chỉ biết dùng framework mới nhất, mà là người hiểu sâu bản chất khoa học máy tính, cấu trúc dữ liệu và khả năng tư duy giải quyết vấn đề."`,
    "about.authorTag": "Khoa học Máy tính • UIT Năm 2",
    "about.schoolLabel": "Trường:",
    "about.schoolVal": "Trường Đại học Công nghệ Thông tin - ĐHQG TP.HCM (UIT)",
    "about.majorLabel": "Ngành:",
    "about.majorVal": "Khoa học Máy tính (Computer Science) - Năm 2",
    "about.locationLabel": "Khu vực:",
    "about.locationVal": "TP. Hồ Chí Minh, Việt Nam",
    "about.phoneLabel": "Hotline:",
    "about.emailLabel": "Email:",

    "about.card1Title": "Frontend Architecture",
    "about.card1Desc":
      "Đã học và làm dự án cơ bản với: React, Next.js 16 (App Router), TypeScript. Chú trọng Clean Code, component tái sử dụng, responsive trên mọi thiết bị và quản lý state linh hoạt với Redux Toolkit, Zustand & TanStack Query.",
    "about.card2Title": "DevOps & Quy trình phát triển",
    "about.card2Desc":
      "Làm chủ quy trình Git & GitHub chuyên nghiệp, thiết lập quy trình kiểm thử và tự động hoá với GitHub Actions CI/CD để đảm bảo code chất lượng trước khi deploy.",
    "about.card3Title": "Hệ thống & Backend Roadmap",
    "about.card3Desc":
      "Đang tập trung trau dồi sâu về Java Core, Spring Boot 4, RESTful API, Docker, SQL & kiến trúc Microservices, song song với cấu trúc dữ liệu và giải thuật (DSA) tại UIT.",

    // Skills Section
    "skills.index": "02",
    "skills.label": "Kỹ năng chuyên môn",
    "skills.heading": `Kỹ năng <span class="scribble-wrapper" data-scribble="3">
      đã học
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M5 16C55 5 135 6 245 11C185 18 90 22 25 18" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </span> &amp; làm dự án cơ bản`,
    "skills.sub":
      "Các kỹ năng kỹ thuật đã được mình học qua các môn chuyên ngành tại UIT, tự nghiên cứu và xây dựng qua các dự án thực hành cơ bản.",
    "skills.catFoundation": "Tiêu chuẩn Web Cốt lõi",
    "skills.catFrontend": "Framework & Quản lý State",
    "skills.catStyling": "Giao diện & UI Hiện đại",
    "skills.catDevOps": "Công cụ & Quy trình DevOps",

    // Roadmap Section
    "roadmap.index": "03",
    "roadmap.label": "Lộ trình học tập & Nâng cao",
    "roadmap.heading": `Đang trau dồi <span class="scribble-wrapper" data-scribble="4">
      mở rộng
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M4 17C45 6 125 5 246 12C180 18 85 22 25 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </span> Backend &amp; Systems`,
    "roadmap.sub":
      "Không dừng lại ở Frontend, mục tiêu của mình là trở thành một Fullstack / Software Engineer toàn diện với nền tảng khoa học máy tính sâu sắc.",

    "roadmap.badgeFocus": "⏳ Đang tập trung",
    "roadmap.badgePracticing": "⏳ Đang thực hành",
    "roadmap.badgeNext": "⏳ Lộ trình kế tiếp",
    "roadmap.badgeUit": "⏳ Song hành tại UIT",

    "roadmap.item1Title": "Java Core & Object-Oriented Design",
    "roadmap.item1Desc":
      "Củng cố vững chắc 4 tính chất OOP, Collections Framework, Multithreading & Concurrency, JVM internals và design patterns chuẩn công nghiệp.",
    "roadmap.item2Title": "SQL & Database Architecture",
    "roadmap.item2Desc":
      "Thiết kế cơ sở dữ liệu quan hệ chuẩn hoá (RDBMS), tối ưu hoá câu truy vấn (Indexing, Query Execution Plan), Transaction & ACID properties.",
    "roadmap.item3Title": "Spring Boot 4, RESTful API & Postman",
    "roadmap.item3Desc":
      "Xây dựng REST APIs chuẩn chỉnh với Spring Boot 4, Spring Data JPA, Spring Security, kiểm thử và tài liệu hoá API toàn diện qua Postman.",
    "roadmap.item4Title": "Microservices, Docker & Cloud (AWS)",
    "roadmap.item4Desc":
      "Container hoá ứng dụng với Docker, Service Discovery, API Gateway, Message Broker và triển khai lên môi trường đám mây AWS (EC2, S3, RDS).",
    "roadmap.item5Title": "DSA, System Design & CV / Phỏng vấn",
    "roadmap.item5Desc":
      "Luyện tập giải thuật cấu trúc dữ liệu trên LeetCode/Codeforces, nghiên cứu nguyên lý thiết kế hệ thống quy mô lớn và chuẩn bị hồ sơ tuyển dụng chuyên nghiệp.",

    // Projects Section
    "projects.index": "04",
    "projects.label": "Dự án chọn lọc",
    "projects.heading": `Dự án <span class="scribble-wrapper" data-scribble="5">
      thực hành
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M4 18C45 6 125 4 246 12C180 18 85 22 25 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </span> &amp; nghiên cứu`,
    "projects.disclaimer":
      "Dự án học tập & nghiên cứu kỹ thuật • Sẽ tiếp tục cập nhật các dự án lớn trong tương lai",

    "projects.p1Type": "Web Application • Nghiên cứu",
    "projects.p1Title": "Next.js 16 Learning & Architecture",
    "projects.p1Desc":
      "Dự án nghiên cứu & thực hành kiến trúc Next.js 16 App Router, Server Components (RSC), Server Actions, nested layouts, cơ chế caching/revalidation, SEO optimization và xử lý routing nâng cao.",
    "projects.p1Btn": "Xem Mã Nguồn",

    "projects.p2Type": "Ứng dụng Frontend",
    "projects.p2Title": "Dynamic Weather Application",
    "projects.p2Desc":
      "Ứng dụng dự báo thời tiết thời gian thực: tích hợp REST API thời tiết, tìm kiếm địa điểm toàn cầu, giao diện trực quan thích ứng theo điều kiện thời tiết thực tế, quản lý trạng thái tải (Loading/Error states) mượt mà.",
    "projects.p2Btn": "Xem Mã Nguồn",

    "projects.p3Type": "Thương hiệu Cá nhân & Showcase",
    "projects.p3Title": "Interactive 21Oaks Aesthetic Portfolio",
    "projects.p3Desc":
      "Trang web cá nhân mang phong cách thiết kế kiến trúc sang trọng lấy cảm hứng từ 21oaks.org: hệ màu kem ấm áp, chế độ sáng/tối linh hoạt, nét vẽ scribble animated bằng SVG, nút bấm trượt icon độc đáo và hỗ trợ song ngữ Anh - Việt.",
    "projects.p3Btn": "Hồ sơ GitHub",

    // Contact Section
    "contact.index": "05",
    "contact.label": "Liên hệ & Hợp tác",
    "contact.heading": `Sẵn sàng cho các cơ hội <span class="serif-italic">thực tập</span> &amp; dự án mới.`,
    "contact.sub":
      "Dù bạn có một vị trí thực tập, một dự án freelance hay đơn giản là muốn trao đổi về công nghệ, mình luôn sẵn lòng kết nối!",
    "contact.emailLabel": "Gửi Email trực tiếp",
    "contact.phoneLabel": "Số điện thoại / Zalo",
    "contact.linkedinLabel": "Mạng xã hội công việc",
    "contact.githubLabel": "Kho lưu trữ mã nguồn",
    "contact.btnSend": "Gửi email cho Quang ngay",

    // Footer & Utilities
    "footer.tagline": "Sinh viên năm 2 Khoa học Máy tính • UIT ĐHQG-HCM",
    "footer.copy": `Thiết kế lấy cảm hứng từ <a href="https://21oaks.org/" target="_blank" rel="noopener">21oaks.org</a> với tone màu ấm áp và trải nghiệm tối giản.`,
    "footer.backToTop": "Lên đầu trang",
    "toast.copied": "Đã sao chép: ",
  },

  en: {
    // Meta & Header
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.roadmap": "Roadmap",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "btn.getInTouch": "Get in touch",
    "theme.title": "Toggle Light/Dark Theme",

    // Hero Section
    "hero.status": "Available for Internships & Projects • UIT VNU-HCM",
    "hero.title": `Crafting modern <span class="scribble-wrapper" data-scribble="1">
      interfaces
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M4 18C45 6 125 4 246 12C180 18 85 22 25 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </span><br>with solid <span class="serif-italic">engineering</span> &amp; curiosity.`,
    "hero.subtitle": `Hello, I'm <strong>Nguyen Minh Quang</strong> — 2nd Year Computer Science student at <span class="highlight-text">University of Information Technology (UIT - VNU-HCM)</span>. Passionate about building high-performance web applications with React, Next.js 16, and actively expanding deep into Backend with Java Core, Spring Boot 4 &amp; Distributed Systems.`,
    "hero.btnProjects": "Explore Projects",
    "hero.btnContact": "Get in Touch",

    // Hero Portrait Badges
    "hero.portraitBadgeTop": "Open to Internships • UIT CS",
    "hero.portraitName": "Nguyen Minh Quang",
    "hero.portraitSub": "Computer Science • UIT VNU-HCM",
    "hero.portraitTooltipBadge": "Developer Profile",
    "hero.portraitTooltipTitle": "Nguyen Minh Quang",
    "hero.portraitTooltipDesc": "2nd Year CS Student • UIT VNU-HCM",

    // Hero Workspace / Code
    "hero.codeLevel": "'Solid foundation & built basic projects'",
    "hero.pin1Badge": "Frontend Focus",
    "hero.pin1Title": "Modern React & Next.js 16",
    "hero.pin1Desc": "App Router, Server Actions & Clean UI",
    "hero.pin2Badge": "DevOps Workflow",
    "hero.pin2Title": "Git & GitHub Actions CI/CD",
    "hero.pin2Desc": "Automated pipelines, testing & linting",
    "hero.pin3Badge": "Backend Roadmap",
    "hero.pin3Title": "Java Core & Spring Boot 4",
    "hero.pin3Desc": "RESTful API, Microservices & System Design",
    "hero.metricSkillsNum": "12+ Skills",
    "hero.metricSkillsDesc": "Learned & built basic projects",
    "hero.metricUitNum": "CS @ UIT",
    "hero.metricUitDesc": "VNU Ho Chi Minh City",
    "hero.caption":
      "💡 Hover over pins to inspect architecture & technical specs",
    "hero.scrollHint": "Scroll down for Skills ↓",

    // About Section
    "about.index": "01",
    "about.label": "About Me",
    "about.heading": `Building solid foundations from <span class="scribble-wrapper" data-scribble="2">
      university
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M3 17C60 6 150 5 245 13C170 19 80 23 20 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </span> to real-world software.`,
    "about.lead": `"I believe a great engineer doesn't merely master the latest framework, but understands deep computer science fundamentals, data structures, and the art of thoughtful problem solving."`,
    "about.authorTag": "Computer Science • UIT Year 2",
    "about.schoolLabel": "University:",
    "about.schoolVal": "University of Information Technology - VNU-HCM (UIT)",
    "about.majorLabel": "Major:",
    "about.majorVal": "Computer Science - 2nd Year Undergraduate",
    "about.locationLabel": "Location:",
    "about.locationVal": "Ho Chi Minh City, Vietnam",
    "about.phoneLabel": "Phone:",
    "about.emailLabel": "Email:",

    "about.card1Title": "Frontend Architecture",
    "about.card1Desc":
      "Hands-on foundation with: React, Next.js 16 (App Router), and TypeScript. Dedicated to Clean Code, reusable components, responsive layouts, and robust state management via Redux Toolkit, Zustand & TanStack Query.",
    "about.card2Title": "DevOps & Engineering Workflow",
    "about.card2Desc":
      "Proficient with Git & GitHub collaboration workflows, setting up automated CI/CD checks via GitHub Actions to maintain rigorous code quality before merging.",
    "about.card3Title": "Backend & Distributed Systems Roadmap",
    "about.card3Desc":
      "Actively studying Java Core, Spring Boot 4, RESTful APIs, Docker, SQL & Microservice design patterns, alongside core Data Structures and Algorithms (DSA) at UIT.",

    // Skills Section
    "skills.index": "02",
    "skills.label": "Technical Skills",
    "skills.heading": `Skills <span class="scribble-wrapper" data-scribble="3">
      Learned
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M5 16C55 5 135 6 245 11C185 18 90 22 25 18" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </span> &amp; Applied in Basic Projects`,
    "skills.sub":
      "Technical skills acquired through university coursework at UIT, self-driven research, and implemented across practical fundamental projects.",
    "skills.catFoundation": "Core Web Standards",
    "skills.catFrontend": "Frameworks & State",
    "skills.catStyling": "Modern Design Systems",
    "skills.catDevOps": "DevOps & Engineering Tooling",

    // Roadmap Section
    "roadmap.index": "03",
    "roadmap.label": "Learning & Engineering Roadmap",
    "roadmap.heading": `Expanding <span class="scribble-wrapper" data-scribble="4">
      Horizons
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M4 17C45 6 125 5 246 12C180 18 85 22 25 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </span> in Backend &amp; Systems`,
    "roadmap.sub":
      "Going beyond frontend: My mission is to evolve into a well-rounded Fullstack / Software Engineer grounded in core computer science principles.",

    "roadmap.badgeFocus": "⏳ Active Focus",
    "roadmap.badgePracticing": "⏳ In Practice",
    "roadmap.badgeNext": "⏳ Next Milestone",
    "roadmap.badgeUit": "⏳ Concurrent @ UIT",

    "roadmap.item1Title": "Java Core & Object-Oriented Design",
    "roadmap.item1Desc":
      "Consolidating 4 pillars of OOP, Collections Framework, Multithreading & Concurrency, JVM internals, and industry-standard design patterns.",
    "roadmap.item2Title": "SQL & Database Architecture",
    "roadmap.item2Desc":
      "Designing normalized relational schemas (RDBMS), query optimization (Indexing, Execution Plans), Transaction management & ACID guarantees.",
    "roadmap.item3Title": "Spring Boot 4, RESTful API & Postman",
    "roadmap.item3Desc":
      "Building enterprise REST APIs with Spring Boot 4, Spring Data JPA, Spring Security, comprehensive API testing and documentation via Postman.",
    "roadmap.item4Title": "Microservices, Docker & Cloud (AWS)",
    "roadmap.item4Desc":
      "Containerizing services with Docker, Service Discovery, API Gateways, Message Queues, and cloud deployments on AWS (EC2, S3, RDS).",
    "roadmap.item5Title": "DSA, System Design & Interview Prep",
    "roadmap.item5Desc":
      "Practicing competitive algorithms on LeetCode/Codeforces, studying scalable distributed architecture patterns, and preparing professional technical portfolios.",

    // Projects Section
    "projects.index": "04",
    "projects.label": "Featured Projects",
    "projects.heading": `Hands-on &amp; <span class="scribble-wrapper" data-scribble="5">
      Research
      <svg class="scribble-svg" viewBox="0 0 250 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M4 18C45 6 125 4 246 12C180 18 85 22 25 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </span> Projects`,
    "projects.disclaimer":
      "Academic & experimental projects • Will continuously be updated with production systems in the future",

    "projects.p1Type": "Web Application • Deep Dive",
    "projects.p1Title": "Next.js 16 Learning & Architecture",
    "projects.p1Desc":
      "A deep architectural investigation and implementation of Next.js 16 App Router, React Server Components (RSC), Server Actions, nested layouts, caching/revalidation mechanics, and modern route handlers.",
    "projects.p1Btn": "View Source Code",

    "projects.p2Type": "Frontend Application",
    "projects.p2Title": "Dynamic Weather Application",
    "projects.p2Desc":
      "Real-time weather forecast web app: integrates weather REST API, global location search, weather-adaptive interface, and resilient loading/error state handling.",
    "projects.p2Btn": "View Source Code",

    "projects.p3Type": "Personal Branding & Showcase",
    "projects.p3Title": "Interactive 21Oaks Aesthetic Portfolio",
    "projects.p3Desc":
      "Luxury architectural personal portfolio inspired by 21oaks.org: warm ivory palette, seamless light/dark mode, animated SVG scribbles, sliding pill buttons, and bilingual EN/VI support.",
    "projects.p3Btn": "GitHub Profile",

    // Contact Section
    "contact.index": "05",
    "contact.label": "Get In Touch",
    "contact.heading": `Open for <span class="serif-italic">internships</span> &amp; new opportunities.`,
    "contact.sub":
      "Whether you have an internship opening, a freelance project, or simply want to chat tech, my inbox is always open!",
    "contact.emailLabel": "Direct Email",
    "contact.phoneLabel": "Phone / Zalo",
    "contact.linkedinLabel": "Professional Network",
    "contact.githubLabel": "Code Repositories",
    "contact.btnSend": "Send Quang an Email Now",

    // Footer & Utilities
    "footer.tagline": "2nd Year Computer Science • UIT VNU-HCM",
    "footer.copy": `Design inspired by <a href="https://21oaks.org/" target="_blank" rel="noopener">21oaks.org</a> with warm aesthetic and minimalist experience.`,
    "footer.backToTop": "Back to Top",
    "toast.copied": "Copied to clipboard: ",
  },
};

if (typeof window !== "undefined") {
  window.translations = translations;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = translations;
}
