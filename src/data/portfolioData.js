export const portfolioData = {
  personal: {
    name: "Vishal Kumar Pandey",
    role: "Software Developer",
    avatar: "/vishal.jpeg",
    subRoles: ["Software Developer", "PHP / Laravel Developer", "React.js & Node.js Developer", "MCA Graduate (2024)"],
    bio: "Software Developer with 1.8 years of experience building scalable web applications and REST APIs using PHP, Laravel, React.js, Node.js and MySQL.",
    location: "Noida, Uttar Pradesh, India",
    email: "vishalpandey12p@gmail.com",
    phone: "+91 7054027797",
    status: "Currently at UNI Business Solutions, Noida",
    resumeUrl: "/Vishal_Kumar_Pandey_Resume.pdf",
    socials: {
      linkedin: "https://www.linkedin.com/in/vishal-kumar-pandey-081640261",
      github: "https://github.com/vishal10812",
      whatsapp: "https://wa.me/917054027797?text=Hi%20Vishal%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
      email: "mailto:vishalpandey12p@gmail.com",
      phone: "tel:+917054027797"
    }
  },

  about: {
    tagline: "Building scalable web applications and REST APIs with PHP, Laravel and React.js.",
    paragraphs: [
      "I completed my Master of Computer Applications (MCA) at Arunachal University in 2024. I build web applications end to end, from database design and REST APIs to React.js interfaces.",
      "I am currently an Associate Software Engineer at UNI Business Solutions, building the AttenZ workforce platform and the Naukrimitr ATS. Before that, I was a PHP / Laravel Developer at Gyanti Technology, where I built a student admin panel with role-based access.",
      "I focus on clean MVC architecture, authentication and role-based authorization, and solid API design, so features are reliable and easy to maintain."
    ],
    stats: [
      { label: "Resumes parsed by ATS", value: "20K+" },
      { label: "Employees on AttenZ", value: "150+" },
      { label: "Daily Call Review users", value: "70" },
      { label: "Years of experience", value: "1.8" }
    ]
  },

  skills: {
    programmingLanguages: [
      { name: "PHP", category: "Programming Languages" },
      { name: "JavaScript", category: "Programming Languages" },
      { name: "SQL", category: "Programming Languages" },
    ],
    frameworksLibraries: [
      { name: "Laravel", category: "Frameworks & Libraries" },
      { name: "React.js", category: "Frameworks & Libraries" },
      { name: "Node.js", category: "Frameworks & Libraries" },
      { name: "Bootstrap", category: "Frameworks & Libraries" },
      { name: "jQuery", category: "Frameworks & Libraries" },
      { name: "AJAX", category: "Frameworks & Libraries" },
      { name: "Eloquent ORM", category: "Frameworks & Libraries" },
      { name: "Middleware", category: "Frameworks & Libraries" },
    ],
    database: [
      { name: "MySQL", category: "Database" },
      { name: "MongoDB", category: "Database" },
      { name: "Database Design", category: "Database" },
      { name: "Query Writing", category: "Database" },
      { name: "Migrations", category: "Database" },
    ],
    webTechnologies: [
      { name: "REST API Development", category: "Web Technologies" },
      { name: "MVC Architecture", category: "Web Technologies" },
      { name: "Authentication", category: "Web Technologies" },
      { name: "Role-Based Authorization", category: "Web Technologies" },
      { name: "CRUD Operations", category: "Web Technologies" },
      { name: "Server-Side Validation", category: "Web Technologies" },
    ],
    versionControlDeployment: [
      { name: "Git", category: "Version Control & Deployment" },
      { name: "GitHub", category: "Version Control & Deployment" },
      { name: "Composer", category: "Version Control & Deployment" },
    ],
    developmentTools: [
      { name: "Postman", category: "Development Tools" },
      { name: "Firebase Push Notifications", category: "Development Tools" },
      { name: "Task Scheduling", category: "Development Tools" },
      { name: "API Integration", category: "Development Tools" },
    ]
  },

  projects: [
    {
      id: "naukrimitr",
      title: "Naukrimitr",
      subtitle: "Applicant Tracking System (ATS)",
      meta: "UNI Business Solutions",
      description: "Recruitment platform with bulk resume upload and automated resume parsing that has processed 20,000+ resumes into structured candidate records.",
      highlights: [
        "Bulk resume upload and parsing into structured candidate records.",
        "Lead Management and Sourcing Control modules.",
        "Recruitment reports and metrics dashboards for hiring-funnel visibility.",
        "REST APIs integrated with a React.js frontend."
      ],
      tags: ["PHP", "Laravel", "React.js", "REST APIs", "MySQL"],
      badge: "Recruitment Platform"
    },
    {
      id: "attenz",
      title: "AttenZ",
      subtitle: "Employee Attendance & Workforce Management",
      meta: "UNI Business Solutions",
      description: "Workforce app used by 150+ employees, covering attendance, WFH, leave, on duty, timesheet and payroll-related workflows.",
      highlights: [
        "Geofenced Punch In/Out, allowing attendance only within 100 meters of the office.",
        "One-click monthly attendance reports with bar-chart visualizations.",
        "Automatic manager email alerts on every punch-in, plus Firebase push notifications.",
        "Call Review module for 70 sourcing and sales users, with a 30-day auto-delete scheduler."
      ],
      tags: ["PHP", "Laravel", "React.js", "MySQL", "Firebase", "REST APIs"],
      badge: "150+ Employees"
    },
    {
      id: "student-admin",
      title: "Student Admin Panel",
      subtitle: "Laravel Admin Application",
      meta: "Gyanti Technology",
      description: "Admin panel with full administrative controls for student registration, content and role-based access.",
      highlights: [
        "Student registration and CRUD workflows.",
        "Role-based authorization and custom middleware.",
        "Blog and Testimonial modules built with Eloquent ORM.",
        "Server-side validation for request handling and data integrity."
      ],
      tags: ["Laravel 10", "Eloquent ORM", "MySQL", "Middleware"],
      badge: "Admin Panel"
    }
  ],

  experience: [
    {
      role: "Associate Software Engineer",
      company: "UNI Business Solutions",
      period: "Jul 2026 – Present",
      type: "Current Role",
      location: "Noida, India",
      points: [
        "Engineered the Naukrimitr ATS bulk resume upload and automated parsing, which has processed 20,000+ resumes into structured candidate records.",
        "Implemented Lead Management and Sourcing Control modules, plus recruitment reports and hiring-funnel dashboards.",
        "Designed and integrated REST APIs with the React.js frontend, covering request validation, CRUD and optimized database queries.",
        "Built the AttenZ APIs and workforce modules (Punch In/Out, Attendance, WFH, Leave, On Duty, Timesheet, payroll-related workflows) used by 150+ employees.",
        "Implemented geofenced attendance, automated manager email alerts and Firebase push notifications.",
        "Developed the Call Review module for sourcing and sales teams, with recordings served via APIs and a 30-day auto-delete scheduler."
      ],
      technologies: ["PHP", "Laravel", "React.js", "REST APIs", "MySQL", "Firebase", "Task Scheduling", "Git"]
    },
    {
      role: "PHP / Laravel Developer",
      company: "Gyanti Technology Pvt. Ltd.",
      period: "Apr 2025 – Jul 2026",
      type: "Previous Role",
      location: "Noida, India",
      points: [
        "Developed a Student Admin Panel with full administrative controls using Laravel 10 and MVC.",
        "Implemented authentication and role-based authorization for permission-based feature access.",
        "Built student registration and CRUD workflows, plus Blog and Testimonial modules, using Eloquent ORM.",
        "Added server-side validation and custom middleware to improve request handling and data integrity."
      ],
      technologies: ["Laravel 10", "Eloquent ORM", "MySQL", "Middleware", "MVC"]
    }
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Arunachal University",
      location: "India",
      period: "Jul 2022 – May 2024",
      status: "Completed",
      details: "Master's degree in Computer Applications."
    }
  ],

  certifications: []
};
