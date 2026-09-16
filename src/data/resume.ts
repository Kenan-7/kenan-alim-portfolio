export type ResumeRole = {
  organization: string;
  location: string;
  dates: string;
  title: string;
  bullets: string[];
};

export type ResumeEducation = {
  credential: string;
  started: string;
  school: string;
  schoolLocation: string;
  expected: string;
  coursework: string;
  gpa: string;
  plannedTransfer: string;
};

export type ResumeProject = {
  name: string;
  bullets: string[];
};

export type ResumeSkillGroup = {
  label: string;
  items: string;
};

export const resumeData = {
  name: "Kenan Alim",
  location: "Atlanta, GA, USA",
  phone: "+1 404-434-1707",
  phoneHref: "tel:+14044341707",
  email: "kalim8879@student.gwinnetttech.edu",
  summary:
    "Computer Science student with hands-on experience designing and developing responsive web applications using React, Next.js, JavaScript, HTML, CSS, and Node.js. Experienced in building customer-focused web solutions, collaborating with business stakeholders, and applying modern web development practices. Passionate about software engineering, cloud computing, and artificial intelligence.",
  experience: [
    {
      organization: "Fulton County Government",
      location: "Atlanta, GA",
      dates: "Sep 2026 – Present",
      title: "IT Intern — Business Analysis",
      bullets: [
        "Use Monday.com to track assigned tasks and communicate progress through internship status updates.",
        "Participate in sponsor-led onboarding to learn departmental workflows and business analysis processes.",
      ],
    },
    {
      organization: "Family Barber Shop",
      location: "Roswell, GA",
      dates: "Jan 2025 – Jun 2026",
      title: "Web Developer",
      bullets: [
        "Designed and developed a responsive business website using React, Next.js, HTML, CSS, and JavaScript, improving the customer browsing experience.",
        "Enhanced website performance and mobile responsiveness, contributing to an estimated 20–30% faster page loading through frontend optimization.",
        "Developed and integrated online booking, contact, and call-to-action features, improving customer accessibility and streamlining appointment requests.",
        "Used Git and GitHub for version control and project management throughout development.",
      ],
    },
    {
      organization: "Lone Star Digital Systems",
      location: "Austin, TX",
      dates: "Jun 2024 – Nov 2024",
      title: "Frontend Developer Intern",
      bullets: [
        "Built responsive and reusable UI components using HTML, CSS, and JavaScript.",
        "Integrated REST APIs using asynchronous JavaScript (fetch/async-await) for dynamic data rendering.",
        "Improved user experience by enhancing form validation and interaction flows.",
        "Participated in code reviews and implemented feedback to improve code quality.",
        "Collaborated within Agile teams using Git-based workflows.",
      ],
    },
  ] satisfies ResumeRole[],
  education: {
    credential: "Associate of Science in Computer Science",
    started: "August 2025",
    school: "Gwinnett Technical College",
    schoolLocation: "Lawrenceville, Atlanta",
    expected: "Expected June 2027",
    coursework: "HTML, CSS, JavaScript, React.js, Git, Webpack, and SASS fundamentals.",
    gpa: "3.6",
    plannedTransfer: "Planned transfer to bachelor’s program in Computer Science (2027–2029)",
  } satisfies ResumeEducation,
  certifications: [
    "Oracle Certified Associate Java Programmer — Oracle",
    "Python Programming for Data Science — Miuul",
    "Front-End Development — Meta",
    "Technical Support Fundamentals — Google",
  ],
  projects: [
    {
      name: "Real-Time Chat Application",
      bullets: [
        "Designed and developed scalable RESTful APIs with authentication, pagination, and filtering.",
        "Implemented efficient database queries and indexing to improve performance.",
        "Added caching mechanisms using Redis to reduce API response time.",
        "Built error handling and logging system for debugging and reliability.",
      ],
    },
    {
      name: "Smart Appointment Management System",
      bullets: [
        "Built a full-stack appointment system, handling multiple concurrent users with real-time updates.",
        "Developed RESTful APIs for booking, user management, and admin operations using Node.js and Express.",
        "Implemented JWT authentication, ensuring secure access control and protecting user data.",
        "Designed a responsive frontend using React with dynamic data fetching and state management.",
        "Structured MongoDB database with optimized queries for performance and scalability.",
      ],
    },
  ] satisfies ResumeProject[],
  skills: [
    { label: "Programming & Markup", items: "JavaScript (ES6+), HTML5, CSS3, Bootstrap, SASS" },
    { label: "Databases", items: "Oracle12c, SQL, MySQL, PostgreSQL" },
    { label: "Tool & Technologies", items: "Git, GitHub, Gitlab, CI/CD pipelines, REST APIs, Docker" },
    { label: "Back-End Development", items: "Node.js, FastAPI, Nest.js, Express.js, Firebase" },
    { label: "Operating Systems (OS)", items: "Windows, MacOS, Linux, IOS" },
  ] satisfies ResumeSkillGroup[],
};
