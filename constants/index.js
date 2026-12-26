export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const EXPERIENCE = [
  {
    period: "Jul 2026 — Aug 2026",
    role: "React Native Developer Intern",
    organization: "KnotPaid · AT Infotech",
    summary: "Expense-splitting Android app, released on Google Play.",
    highlights: [
      "Delivered features across 8+ screens, from groups and expenses to balances, settle-up, PDF export, and settings.",
      "Implemented expense-flow state management, real-time balances, member-wise splits, and settle-up reconciliation.",
      "Built expense-summary PDF export and app-wide dark and light themes for the production release.",
    ],
    tags: ["React Native", "Android", "PDF Export", "Dark / Light Mode"],
    storeUrl:
      "https://play.google.com/store/apps/details?id=com.knotpaid.atinfotech&hl=en-US",
  },
  {
    period: "Jun 2026",
    role: "Freelance Flutter Developer",
    organization: "Inventra · Inventory Management App",
    summary: "Solo client project, built end to end.",
    highlights: [
      "Owned requirements, UI design, Flutter/Dart implementation, backend integration, testing, and client delivery.",
      "Built real-time stock tracking, multi-user RBAC permissions, and reports with inventory analytics.",
    ],
    tags: ["Flutter", "Dart", "RBAC", "Inventory Analytics"],
  },
];

export const SKILLS = [
  { category: "Web", icon: "fa-window-maximize", highlight: true, items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { category: "Mobile", icon: "fa-mobile-screen-button", highlight: true, items: ['React Native', 'Flutter', 'Dart'] },
  { category: "Backend & Data", icon: "fa-server", highlight: true, items: ['Node.js', 'Express', 'MongoDB', 'Firebase', 'MySQL', 'JWT & RBAC'] },
  { category: "Machine Learning", icon: "fa-brain", highlight: true, items: ['Python', 'scikit-learn', 'pandas', 'Flask'] },
];

export const PROJECTS = [
  {
    id: 1,
    title: "TurfBooking Platform",
    description:
      "Architected a multi-role turf booking marketplace for admins, managers, and customers, with 15+ pages, real-time slot availability, and double-booking prevention.",
    details:
      "Built a conflict-aware slot picker, cancellation refund calculation, and live booking cards with format validation. Deployed on Vercel with GitHub Actions CI/CD for automated builds and previews.",
    tags: ["React", "Node.js", "MongoDB", "JWT", "RBAC", "GitHub Actions"],
    badge: "Full Stack",
    problem: "Customers need to see which turf slots are free and book one without clashing with someone else.",
    decision: "Checking availability before saving is not enough, because two requests can both pass the check. A unique MongoDB index on turf, date and start time, limited to confirmed bookings, lets the database reject the second one. Cancelled slots open up again.",
    result: "The losing request gets a clear 409 message, and Socket.io marks the slot as booked for others viewing that date. Payment is simulated.",
    live: "https://turf-booking-tan.vercel.app",
    featured: true,
  },
  {
    id: 2,
    title: "Coaching Institute Dashboard",
    description:
      "Built an institute management platform for student records, batch scheduling, attendance tracking, and real-time performance analytics.",
    details:
      "Implemented role-based access for admin and student portals and integrated Chart.js for visual academic reporting across modules.",
    tags: ["React.js", "Node.js", "Express", "MongoDB", "Chart.js"],
    badge: "Full Stack",
    live: "https://coaching-web-ten.vercel.app/",
    featured: false,
  },
  {
    id: 3,
    title: "SmartMed — Symptom Guidance App",
    description:
      "A symptom checker that matches plain-language input against a medical catalog, with accounts and appointment features.",
    details:
      "The deployed version uses weighted rule-based scoring on a Node.js backend and states that it is educational support, not a diagnosis.",
    tags: ["React", "Node.js", "Express"],
    badge: "AI / ML",
    live: "https://smartmed-fullstack.vercel.app/",
    featured: false,
  },
  {
    id: 4,
    title: "Building Developer Group",
    description:
      "Delivered a responsive, brand-focused client website showcasing residential real-estate project portfolios in a live production deployment.",
    details:
      "Built a clear project showcase that presents the developer group’s residential work across desktop and mobile layouts.",
    tags: ["React.js", "Tailwind CSS", "Responsive"],
    badge: "Frontend",
    live: "https://pixelforgex-developer.vercel.app/",
    featured: false,
  },
  {
    id: 5,
    title: "Coffee Café Website",
    description:
      "Created an immersive café brand website with GSAP-powered scroll animations, an animated menu showcase, and fluid motion design.",
    details:
      "Focused on expressive frontend animation and a cohesive visual presentation for the café brand.",
    tags: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    badge: "Frontend",
    live: "https://aura-coffee-theta.vercel.app/",
    featured: false,
  },
];

export const EDUCATION = [
  {
    period: "2023 — 2027",
    degree: "B.Tech in Computer Science & Engineering",
    school:
      "C.K. Pithawalla College of Engineering & Technology, Surat (GTU-affiliated)",
    status: "ongoing",
    description:
      "Pursuing BTech CSE with a focus on full-stack development, data structures & algorithms, artificial intelligence, and modern software engineering practices.",
    subjects: ["DSA", "Web Dev", "AI / ML", "DBMS", "OS", "Networks"],
  },
  {
    period: "Completed 2023",
    degree: "Higher Secondary — Science Stream",
    school: "Surat, Gujarat",
    status: "done",
    description:
      "Completed 12th with Physics, Chemistry, Mathematics and Computer Science — building a strong mathematical foundation for engineering.",
    subjects: ["Physics", "Chemistry", "Maths", "Computer Science"],
  },
];

export const SOCIALS = [
  {
    icon: "fab fa-github",
    href: "https://github.com/MOKSH2425",
    label: "GitHub",
  },
  {
    icon: "fab fa-linkedin",
    href: "https://www.linkedin.com/in/moksh-shah-7aa9ba3a9",
    label: "LinkedIn",
  },
  {
    icon: "fas fa-envelope",
    href: "mailto:shahmoksh7@gmail.com",
    label: "Email",
  },
];
