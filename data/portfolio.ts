export type Language = "vi" | "en";
export type Localized = { vi: string; en: string };

// Edit personal details, CV path and TOEIC score here. No changes to components needed.
export const profile = {
  name: "Hứa Viết Thái",
  displayName: "HUA VIET THAI",
  role: { vi: "Kỹ sư phần mềm", en: "Software Engineer" },
  subtitle: { vi: "Full-stack Development · Applied NLP", en: "Full-stack Development · Applied NLP" },
  email: "huavietthai299@gmail.com",
  phone: "+84 766 747 419",
  github: "https://github.com/hvt299",
  linkedin: "https://www.linkedin.com/in/hvt299",
  facebook: "https://www.facebook.com/huathaiarsenal",
  website: "https://huathai299.id.vn",
  location: { vi: "Đà Nẵng, Việt Nam", en: "Da Nang, Vietnam" },
  birthDate: "29/09/2004",
  cvUrl: "/cv.pdf",
  gpa: "3.51/4.0",
  toeic: "630",
  toeicVerified: true,
  toeicCertificateUrl: "", // Optional: /certificates/toeic.pdf
  education: { vi: "VKU · Kỹ thuật phần mềm", en: "VKU · Software Engineering" },
  toeicType: "Listening & Reading",
  educationPeriod: "2022–2027",
};

export const navigation = [
  { id: "home", vi: "Tổng quan", en: "Overview" },
  { id: "projects", vi: "Dự án", en: "Projects" },
  { id: "experience", vi: "Kinh nghiệm", en: "Experience" },
  { id: "skills", vi: "Kỹ năng", en: "Skills" },
  { id: "contact", vi: "Liên hệ", en: "Contact" },
] as const;
export type SectionId = (typeof navigation)[number]["id"];

export const projects = [
  {
    id: "verisem", number: "01", featured: true, name: "Verisem",
    type: { vi: "AI Recruitment Platform", en: "AI Recruitment Platform" },
    description: {
      vi: "Nền tảng tuyển dụng: phân tích CV, đối sánh JD bằng BGE-M3 và xếp hạng ứng viên.",
      en: "Recruitment platform for CV parsing, BGE-M3 job matching and candidate ranking.",
    },
    stack: ["Next.js", "FastAPI", "MongoDB", "BGE-M3", "Docker"],
    repos: [
      { label: "Web", url: "https://github.com/hvt299/Verisem-Web" },
      { label: "Backend", url: "https://github.com/hvt299/Verisem-Backend" },
    ],
  },
  {
    id: "christmas", number: "02", featured: false, name: "Christmas Wishes",
    type: { vi: "Interactive Web Experience", en: "Interactive Web Experience" },
    description: {
      vi: "Lời chúc, cây thông và quà tặng Giáng sinh trong một trải nghiệm tương tác.",
      en: "Interactive Christmas wishes, personalized trees and gifts.",
    },
    stack: ["Next.js", "NestJS", "MongoDB"],
    repos: [
      { label: "Web", url: "https://github.com/hvt299/Christmas-Wishes-Web" },
      { label: "Backend", url: "https://github.com/hvt299/Christmas-Wishes-Backend" },
    ],
  },
  {
    id: "tet", number: "03", featured: false, name: "Tết Countdown",
    type: { vi: "Seasonal Web Application", en: "Seasonal Web Application" },
    description: {
      vi: "Đếm ngược Tết và trải nghiệm lễ hội Việt Nam với các tính năng tương tác.",
      en: "Vietnamese New Year countdown with festive interactive features.",
    },
    stack: ["Next.js", "NestJS", "MongoDB"],
    repos: [
      { label: "Web", url: "https://github.com/hvt299/Tet-Countdown-Web" },
      { label: "Backend", url: "https://github.com/hvt299/Tet-Countdown-Backend" },
    ],
  },
  {
    id: "examgen", number: "04", featured: false, name: "ExamGen PRO",
    type: { vi: "Hệ thống tạo đề thi", en: "Smart Exam Generator" },
    description: {
      vi: "Trộn đề trắc nghiệm từ DOCX, giữ công thức và xuất đáp án Excel.",
      en: "Generate shuffled exams from DOCX, preserve formulas and export Excel answer keys.",
    },
    stack: ["Next.js", "NestJS", "TypeScript", "OpenXML"],
    repos: [
      { label: "Web", url: "https://github.com/hvt299/Exam-Generator-Web" },
      { label: "Backend", url: "https://github.com/hvt299/Exam-Generator-Backend" },
    ],
  },
  {
    id: "market", number: "05", featured: false, name: "Market App",
    type: { vi: "Ứng dụng di động", en: "Mobile Market Tracker" },
    description: {
      vi: "Theo dõi giá vàng, xăng dầu và tỷ giá với bộ nhớ đệm offline.",
      en: "Track gold, fuel and exchange rates with offline-first caching.",
    },
    stack: ["React Native", "Expo", "TypeScript"],
    repos: [{ label: "App", url: "https://github.com/hvt299/Market-App" }],
  },
  {
    id: "grocery", number: "06", featured: false, name: "Grocery Store POS",
    type: { vi: "Bán hàng & quản lý kho", en: "Retail POS & Inventory" },
    description: {
      vi: "Ứng dụng bán hàng, quản lý tồn kho và đồng bộ thời gian thực.",
      en: "Mobile cashier, inventory management and real-time synchronization.",
    },
    stack: ["React Native", "NestJS", "MongoDB", "Socket.io"],
    repos: [
      { label: "App", url: "https://github.com/hvt299/Grocery-Store-App" },
      { label: "Backend", url: "https://github.com/hvt299/Grocery-Store-Backend" },
    ],
  },
  {
    id: "dragon", number: "07", featured: false, name: "Dragon Warrior Adventure",
    type: { vi: "Game platformer 2D", en: "2D Platformer Game" },
    description: {
      vi: "Trò chơi hành động phiêu lưu 2D xây dựng bằng Unity và C#.",
      en: "A 2D action-adventure platformer built with Unity and C#.",
    },
    stack: ["Unity", "C#"],
    repos: [{ label: "GitHub", url: "https://github.com/hvt299/DragonWarriorAdventure" }],
  },
];

export const experience = [
  {
    period: "06/2026 — 09/2026",
    company: "Software Development Centre (SDC) · University of Danang",
    role: { vi: "Thực tập sinh phát triển phần mềm", en: "Software Developer Intern" },
    summary: {
      vi: "Xây dựng giao diện và luồng tuyển dụng; kết nối API và tích hợp tính năng hỗ trợ AI.",
      en: "Built recruitment interfaces and workflows; integrated APIs and AI-assisted features.",
    },
  },
  {
    period: "06/2025 — 01/2026",
    company: "ALI MEBUS CO., LTD",
    role: { vi: "Thực tập sinh Web / Frontend", en: "Web / Frontend Intern" },
    summary: {
      vi: "Chuyển thiết kế Figma thành giao diện responsive; phát triển tính năng web và tích hợp REST API.",
      en: "Translated Figma designs into responsive UI; developed web features and integrated REST APIs.",
    },
  },
];

export const skillGroups = [
  { id: "frontend", icon: "layout", title: { vi: "Frontend & UI", en: "Frontend & UI" }, skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "React Native", "Expo"] },
  { id: "backend", icon: "server", title: { vi: "Backend & API", en: "Backend & API" }, skills: ["Python", "PHP", "NestJS", "FastAPI", "Node.js", "REST API", "Redis", "Swagger"] },
  { id: "data", icon: "database", title: { vi: "Data & Applied AI", en: "Data & Applied AI" }, skills: ["MySQL", "PostgreSQL", "MongoDB", "BGE-M3", "NLP", "PyTorch", "TensorFlow", "scikit-learn"] },
  { id: "tooling", icon: "terminal", title: { vi: "DevOps & Tools", en: "DevOps & Tools" }, skills: ["Git", "GitHub", "Docker", "Figma", "Postman", "GitHub Actions", "Microsoft Azure", "n8n"] },
  { id: "assistants", icon: "spark", title: { vi: "AI Development Tools", en: "AI Development Tools" }, skills: ["ChatGPT", "Claude", "Google Gemini", "Google Antigravity"] },
] as const;

// Every skill receives the same square icon container; a generic IT glyph is used if a brand has no artwork.
export const skillIconCatalog: Record<string, { source: "devicon" | "simple"; slug: string }> = {
  HTML5: { source: "devicon", slug: "html5/html5-original" },
  CSS3: { source: "devicon", slug: "css3/css3-original" },
  JavaScript: { source: "devicon", slug: "javascript/javascript-original" },
  TypeScript: { source: "devicon", slug: "typescript/typescript-original" },
  React: { source: "devicon", slug: "react/react-original" },
  "Next.js": { source: "devicon", slug: "nextjs/nextjs-original" },
  "Tailwind CSS": { source: "devicon", slug: "tailwindcss/tailwindcss-original" },
  "React Native": { source: "devicon", slug: "react/react-original" },
  Expo: { source: "simple", slug: "expo" },
  Python: { source: "devicon", slug: "python/python-original" },
  PHP: { source: "devicon", slug: "php/php-original" },
  NestJS: { source: "devicon", slug: "nestjs/nestjs-original" },
  FastAPI: { source: "devicon", slug: "fastapi/fastapi-original" },
  "Node.js": { source: "devicon", slug: "nodejs/nodejs-original" },
  Redis: { source: "devicon", slug: "redis/redis-original" },
  Swagger: { source: "devicon", slug: "swagger/swagger-original" },
  MySQL: { source: "devicon", slug: "mysql/mysql-original" },
  PostgreSQL: { source: "devicon", slug: "postgresql/postgresql-original" },
  MongoDB: { source: "devicon", slug: "mongodb/mongodb-original" },
  PyTorch: { source: "devicon", slug: "pytorch/pytorch-original" },
  TensorFlow: { source: "devicon", slug: "tensorflow/tensorflow-original" },
  "scikit-learn": { source: "devicon", slug: "scikitlearn/scikitlearn-original" },
  Git: { source: "devicon", slug: "git/git-original" },
  GitHub: { source: "devicon", slug: "github/github-original" },
  Docker: { source: "devicon", slug: "docker/docker-original" },
  Figma: { source: "devicon", slug: "figma/figma-original" },
  Postman: { source: "devicon", slug: "postman/postman-original" },
  "GitHub Actions": { source: "devicon", slug: "githubactions/githubactions-original" },
  "Microsoft Azure": { source: "devicon", slug: "azure/azure-original" },
  n8n: { source: "simple", slug: "n8n" },
  ChatGPT: { source: "simple", slug: "openai" },
  Claude: { source: "simple", slug: "claude" },
  "Google Gemini": { source: "simple", slug: "googlegemini" },
  "Google Antigravity": { source: "simple", slug: "google" },
};

// Icon slugs from Devicon CDN; text fallback is always shown alongside icons.
export const technologyIcons: Record<string, string> = {
  HTML5: "html5/html5-original", CSS3: "css3/css3-original", JavaScript: "javascript/javascript-original",
  TypeScript: "typescript/typescript-original", React: "react/react-original", "Next.js": "nextjs/nextjs-original",
  "Tailwind CSS": "tailwindcss/tailwindcss-original", Python: "python/python-original", PHP: "php/php-original",
  NestJS: "nestjs/nestjs-original", FastAPI: "fastapi/fastapi-original", MySQL: "mysql/mysql-original",
  PostgreSQL: "postgresql/postgresql-original", MongoDB: "mongodb/mongodb-original",
  Git: "git/git-original", GitHub: "github/github-original", Docker: "docker/docker-original",
  Figma: "figma/figma-original", Postman: "postman/postman-original",
  "GitHub Actions": "githubactions/githubactions-original",
};

export const readmeBadges: Record<string, string> = {
  "Open to Internship / Fresher": "https://img.shields.io/badge/Open_to-Internship_%2F_Fresher-EF0107?style=flat-square&logo=target&logoColor=white",
  "Portfolio": "https://img.shields.io/badge/Portfolio-Visit-0A66C2?style=flat-square&logo=googlechrome&logoColor=white",
  "LinkedIn": "https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin&logoColor=white",
  "Email": "https://img.shields.io/badge/Email-Contact-EA4335?style=flat-square&logo=gmail&logoColor=white",
  "GitHub": "https://img.shields.io/badge/GitHub-hvt299-181717?style=flat-square&logo=github&logoColor=white",
  "TypeScript": "https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white",
  "Next.js": "https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white",
  "React": "https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB",
  "Tailwind CSS": "https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white",
  "Unity": "https://img.shields.io/badge/Unity-000000?style=flat-square&logo=unity&logoColor=white",
  "Figma": "https://img.shields.io/badge/Figma-F24E1E?style=flat-square&logo=figma&logoColor=white",
  "NestJS": "https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white",
  "Node.js": "https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white",
  "FastAPI": "https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white",
  "Redis": "https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white",
  "Swagger": "https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black",
  "n8n": "https://img.shields.io/badge/n8n-EA4B71?style=flat-square&logo=n8n&logoColor=white",
  "Python": "https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white",
  "PyTorch": "https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white",
  "TensorFlow": "https://img.shields.io/badge/TensorFlow-FF6F00?style=flat-square&logo=tensorflow&logoColor=white",
  "scikit-learn": "https://img.shields.io/badge/scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white",
  "Docker": "https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white",
  "Microsoft Azure": "https://img.shields.io/badge/Microsoft_Azure-0078D4?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZmZmZiI+PHBhdGggZD0iTTUuNDg1IDEuNzA1bDYuNzYyIDEwLjk2LTYuMDcgOC4wMTZMMCAxNy41ODV6bTcuMzk0IDEuNzU4bDQuNDc0IDcuMjI3LTguMTUgMTAuOTU3aDkuMDlsNS43MDctNy42Njl6Ii8+PC9zdmc+",
  "MySQL": "https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white",
  "PostgreSQL": "https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white",
  "MongoDB": "https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white",
  "GitHub Actions": "https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white",
  "ChatGPT": "https://img.shields.io/badge/ChatGPT-10A37F?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZmZmZiI+PHBhdGggZD0iTTIyLjI4MiA5LjgyMWE1Ljk4NSA1Ljk4NSAwIDAgMC0uNTE2LTQuOTEgNi4wNDYgNi4wNDYgMCAwIDAtNi41MS0yLjlBNi4wNjUgNi4wNjUgMCAwIDAgNC45ODEgNC4xOGE1Ljk4NSA1Ljk4NSAwIDAgMC0zLjk5OCAyLjkgNi4wNDYgNi4wNDYgMCAwIDAgLjc0MyA3LjA5NyA1Ljk4IDUuOTggMCAwIDAgLjUxIDQuOTExIDYuMDUxIDYuMDUxIDAgMCAwIDYuNTE1IDIuOUE1Ljk4NSA1Ljk4NSAwIDAgMCAxMy4yNiAyNGE2LjA1NiA2LjA1NiAwIDAgMCA1Ljc3Mi00LjIwNiA1Ljk5IDUuOTkgMCAwIDAgMy45OTctMi45IDYuMDU2IDYuMDU2IDAgMCAwLS43NDctNy4wNzN6TTEzLjI2IDIyLjQzYTQuNDc2IDQuNDc2IDAgMCAxLTIuODc2LTEuMDRsLjE0MS0uMDgxIDQuNzc5LTIuNzU4YS43OTUuNzk1IDAgMCAwIC4zOTItLjY4MXYtNi43MzdsMi4wMiAxLjE2OGEuMDcxLjA3MSAwIDAgMSAuMDM4LjA1MnY1LjU4M2E0LjUwNCA0LjUwNCAwIDAgMS00LjQ5NCA0LjQ5NHpNMy42IDE4LjMwNGE0LjQ3IDQuNDcgMCAwIDEtLjUzNS0zLjAxNGwuMTQyLjA4NSA0Ljc4MyAyLjc1OWEuNzcxLjc3MSAwIDAgMCAuNzggMGw1Ljg0My0zLjM2OXYyLjMzMmEuMDguMDggMCAwIDEtLjAzMy4wNjJMOS43NCAxOS45NWE0LjUgNC41IDAgMCAxLTYuMTQtMS42NDZ6TTIuMzQgOC43OWE0LjQ2NCA0LjQ2NCAwIDAgMSAyLjM0LTEuOTd2NS42OGEuNzk4Ljc5OCAwIDAgMCAuMzkyLjY4bDUuODQ0IDMuMzcyLTIuMDIgMS4xNjhhLjA3Ni4wNzYgMCAwIDEtLjA3MSAwbC00LjgzLTIuNzg2QTQuNTA0IDQuNTA0IDAgMCAxIDIuMzQgOC43OXptMTYuNTk3IDMuODU1bC01LjgzMy0zLjM3TDE1LjEyNCA4LjFhLjA3Ni4wNzYgMCAwIDEgLjA3MSAwbDQuODMgMi43OTFhNC40OTQgNC40OTQgMCAwIDEtLjY3NCA4LjEwNXYtNS42NzhhLjc5Ljc5IDAgMCAwLS40MTQtLjY3M3ptMi4wMi0zLjg2YTQuNDcgNC40NyAwIDAgMS0uNTM1IDMuMDE0bC0uMTQyLS4wODItNC43ODMtMi43NTlhLjc3MS43NzEgMCAwIDAtLjc4IDBMOC45OCAxMi4zM3YtMi4zMzNhLjA4LjA4IDAgMCAxIC4wMzMtLjA2Mmw0Ljg0LTIuNzk2YTQuNDk5IDQuNDk5IDAgMCAxIDYuMTQgMS42NDZ6bS05Ljc0LTUuMzJhNC40NyA0LjQ3IDAgMCAxIDIuODc1IDEuMDRsLS4xNC4wODItNC43OCAyLjc1OWEuNzk1Ljc5NSAwIDAgMC0uMzkxLjY4MXY2LjczN2wtMi4wMi0xLjE2OGEuMDcxLjA3MSAwIDAgMS0uMDM4LS4wNTJWOS40N2E0LjUwNCA0LjUwNCAwIDAgMSA0LjQ5NC00LjQ5NHptLTEuMDc2IDguMDRsMi44NzUtMS42NiAyLjg3NSAxLjY2djMuMzJsLTIuODc1IDEuNjYtMi44NzUtMS42NnoiLz48L3N2Zz4=",
  "Claude": "https://img.shields.io/badge/Claude-D97757?style=flat-square&logo=claude&logoColor=white",
  "Google Gemini": "https://img.shields.io/badge/Google_Gemini-4285F4?style=flat-square&logo=googlegemini&logoColor=white",
  "Google Antigravity": "https://img.shields.io/badge/Google_Antigravity-4285F4?style=flat-square&logo=google&logoColor=white",
  "C and C++": "https://img.shields.io/badge/C%2FC%2B%2B-00599C?style=flat-square&logo=cplusplus&logoColor=white",
  "C sharp": "https://img.shields.io/badge/C%23-512BD4?style=flat-square&logo=csharp&logoColor=white",
  "Java": "https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white",
  "JavaScript": "https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black",
  "PHP": "https://img.shields.io/badge/PHP-777BB4?style=flat-square&logo=php&logoColor=white",
  "Kotlin": "https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white",
  "HTML5": "https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white",
  "CSS3": "https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white",
  "Laravel": "https://img.shields.io/badge/Laravel-FF2D20?style=flat-square&logo=laravel&logoColor=white",
  "Java Swing": "https://img.shields.io/badge/Java_Swing-5382A1?style=flat-square&logo=openjdk&logoColor=white",
  "Jetpack Compose": "https://img.shields.io/badge/Jetpack_Compose-4285F4?style=flat-square&logo=jetpackcompose&logoColor=white",
  "Flutter": "https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white",
  "React Native": "https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB",
  "WebRTC": "https://img.shields.io/badge/WebRTC-333333?style=flat-square&logo=webrtc&logoColor=white",
  "SQL Server": "https://img.shields.io/badge/SQL_Server-CC2927?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZmZmZiI+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgMy43OSAyIDZ2MTJjMCAyLjIxIDQuNDggNCAxMCA0czEwLTEuNzkgMTAtNFY2YzAtMi4yMS00LjQ4LTQtMTAtNHptMCAyYzQuNDIgMCA4IDEuMzQgOCAycy0zLjU4IDItOCAyLTgtMS4zNC04LTIgMy41OC0yIDgtMnptOCA2YzAgLjY2LTMuNTggMi04IDJzLTgtMS4zNC04LTJWOC4xM0M1LjU5IDkuMjggOC42MyAxMCAxMiAxMHM2LjQxLS43MiA4LTEuODdWMTB6bTAgNGMwIC42Ni0zLjU4IDItOCAycy04LTEuMzQtOC0ydi0xLjg3YzEuNTkgMS4xNSA0LjYzIDEuODcgOCAxLjg3czYuNDEtLjcyIDgtMS44N1YxNHptMCA0YzAgLjY2LTMuNTggMi04IDJzLTgtMS4zNC04LTJ2LTEuODdjMS41OSAxLjE1IDQuNjMgMS44NyA4IDEuODdzNi40MS0uNzIgOC0xLjg3VjE4eiIvPjwvc3ZnPg==",
  "SQLite": "https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white",
  "Power BI": "https://img.shields.io/badge/Power_BI-F2C811?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzAwMDAwMCI+PHBhdGggZD0iTTEwIDJoNGExIDEgMCAwMTEgMXYxOGExIDEgMCAwMS0xIDFoLTRhMSAxIDAgMDEtMS0xVjNhMSAxIDAgMDExLTF6bTYgNmg0YTEgMSAwIDAxMSAxdjEyYTEgMSAwIDAxLTEgMWgtNGExIDEgMCAwMS0xLTFWOWExIDEgMCAwMTEtMXpNNCAxMmg0YTEgMSAwIDAxMSAxdjhhMSAxIDAgMDEtMSAxSDRhMSAxIDAgMDEtMS0xdi04YTEgMSAwIDAxMS0xeiIvPjwvc3ZnPg==",
  "AWS": "https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZmZmZiI+PHBhdGggZD0iTTYuODggMTAuOTRhMS4zNiAxLjM2IDAgMDAtLjc4LS4yNmMtLjggMC0xLjE0LjU0LTEuMTQgMS4yNSAwIC44Ni41MSAxLjI5IDEuMjUgMS4yOS41OCAwIC45LS4yMiAxLjI2LS41OHYxLjNhMi40NCAyLjQ0IDAgMDEtMS41Ny40NEM0LjQgMTQuMzggMy41IDEzLjMgMy41IDExLjljMC0xLjM5LjkyLTIuNDggMi41LTIuNDhhMy4xIDMuMSAwIDAxMS40NS4zNmwtLjU3IDEuMTZ6bTUuODMtMS40MmgxLjQ5bC0xLjkyIDYuMDloLTEuNDJsLTEuMTgtNC4wNC0xLjE5IDQuMDRoLTEuNDJsLTEuOTItNi4wOWgxLjVsMS4xOSA0LjE5IDEuMTctNC4xOWgxLjM2bDEuMTcgNC4xOSAxLjE3LTQuMTl6bTYuMzYgNC43Yy0uNTIuNC0xLjI4LjYyLTIuMDIuNjItMS4zOCAwLTIuMjItLjg0LTIuMjItMi4xMSAwLTEuNDIuOTgtMi4yOSAyLjQ3LTIuMjkuNiAwIDEuMTYuMTUgMS43Ny40N3YtLjVjMC0uODUtLjUtMS4yOS0xLjQ5LTEuMjktLjY4IDAtMS4yOC4yMy0xLjg0LjU4bC0uNTQtMS4wN2EzLjQ4IDMuNDggMCAwMTIuNjMtLjc4YzEuODQgMCAyLjc0Ljg4IDIuNzQgMi40NHYzLjkzaC0xLjV6bTAtMi4yYy0uNDQtLjI2LS45LS4zOS0xLjQtLjM5LS44IDAtMS4yOS40MS0xLjI5IDEuMTMgMCAuNjcuNDQgMS4wNyAxLjE3IDEuMDcuNTYgMCAxLjA3LS4yMiAxLjUyLS42M3YtMS4xOHpNMTIgMTguMDZjLTMuNjkgMC02LjgtMS41NS04Ljg3LTMuOTJhLjYuNiAwIDAxLjEyLS44Ni42LjYgMCAwMS44NS4xMmMxLjg1IDIuMTIgNC42MyAzLjUgNy45IDMuNSAyLjU0IDAgNC44OC0uODcgNi42Ny0yLjMxYS42LjYgMCAwMS44NC4wOS42LjYgMCAwMS0uMDkuODRjLTIuMDQgMS42My00LjY4IDIuNTQtNy40MiAyLjU0eiIvPjwvc3ZnPg==",
  "OpenStack": "https://img.shields.io/badge/OpenStack-ED1944?style=flat-square&logo=openstack&logoColor=white",
  "Ubuntu": "https://img.shields.io/badge/Ubuntu-E95420?style=flat-square&logo=ubuntu&logoColor=white",
  "Postman": "https://img.shields.io/badge/Postman-FF6C37?style=flat-square&logo=postman&logoColor=white",
  "Selenium": "https://img.shields.io/badge/Selenium-43B02A?style=flat-square&logo=selenium&logoColor=white",
  "Wireshark": "https://img.shields.io/badge/Wireshark-1679A7?style=flat-square&logo=wireshark&logoColor=white",
  "Arduino": "https://img.shields.io/badge/Arduino-00979D?style=flat-square&logo=arduino&logoColor=white",
  "OpenGL": "https://img.shields.io/badge/OpenGL-5586A4?style=flat-square&logo=opengl&logoColor=white",
  "Cisco Packet Tracer": "https://img.shields.io/badge/Cisco_Packet_Tracer-1BA0D7?style=flat-square&logo=cisco&logoColor=white"
};
