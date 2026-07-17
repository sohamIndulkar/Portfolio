export const profile = {
  name: 'Soham Bhatkhande',
  initials: 'S',
  role: 'Software Developer | Java SE 26.0.1 | Spring Boot | Microservices',
  headline: 'A portfolio that proves skill with live projects, education, and a dynamic interface.',
  summary:
    'A Software Developer specializing in the Java ecosystem and microservices. Proficient in Spring Boot, Hibernate/JPA, and distributed systems. Committed to clean code and Agile methodologies, with hands-on experience building end-to-end full-stack projects.',
  resumeUrl: 'https://drive.google.com/file/d/1dyilqDd_jf_JeR5YqrJTBsBG7zsXNGkN/view?usp=drive_link',
  email: 'sohambhatkhande37@gmail.com',
  linkedin: 'https://www.linkedin.com/in/soham-bhatkhande',
  github: 'https://github.com/sohamIndulkar',
  contactHeadline: 'Available for internships, freelance work, and full-time opportunities.',
  contactText:
    'Email: sohambhatkhande37@gmail.com | Phone: +91 93242 62240 | LinkedIn: linkedin.com/in/soham-bhatkhande'
};

export const achievements = [
  {
    value: 'Spring Boot 4, Spring 7 & Hibernate for Beginners',
    label: 'Udemy Certification',
    issuer: 'Udemy',
    category: 'Backend Development',
    duration: '35.5 hours',
    certificateUrl: '',
    summary:
      'Completed hands-on training in Java Spring Boot, Spring Framework, Hibernate ORM, Maven, REST APIs, JPA, CRUD applications, and backend development.',
    skills: [
      'Java Spring Boot 4',
      'Spring 7',
      'Hibernate ORM',
      'Maven',
      'REST APIs',
      'JPA',
      'CRUD Applications',
      'Backend Development'
    ]
  },
  {
    value: 'Data Structures & Algorithms in Java + 150 LeetCode Problems',
    label: 'Udemy Certification',
    issuer: 'Udemy',
    category: 'Data Structures & Algorithms',
    duration: '42.5 hours',
    certificateUrl: '',
    summary:
      'Completed intensive DSA training using Java, including 150+ LeetCode-style problems across core data structures and algorithms.',
    skills: [
      'Arrays',
      'Linked Lists',
      'Stacks',
      'Queues',
      'Trees',
      'Graphs',
      'Heaps',
      'Hashing',
      'Recursion',
      'Dynamic Programming',
      'Greedy Algorithms',
      'Binary Search'
    ]
  }
];

export const projects = [
  {
    id: 'test-automation',
    shortName: 'AutoAI',
    title: 'AI-Powered Intelligent Test Automation Platform',
    description:
      'Developed an AI-driven test automation platform using Python, Selenium, and Spring Boot to automate end-to-end web application testing.',
    longDescription:
      'Developed an AI-driven test automation platform using Python, Selenium, and Spring Boot to automate end-to-end web application testing. Implemented machine-learning-based validation, improving bug detection accuracy by 30% and reducing manual testing effort by 45%. Integrated the platform with CI/CD pipelines for continuous testing, automated reporting, and faster software releases.',
    impact: '45% less manual testing effort',
    stack: ['Python', 'Selenium', 'Spring Boot', 'Machine Learning', 'CI/CD'],
    liveUrl: '#',
    codeUrl: '#',
    mockNav: ['Tests', 'Reports', 'Defects', 'CI/CD'],
    bars: [35, 68, 54, 82, 46, 75, 91],
    features: ['AI-driven automation', 'ML validation', 'CI/CD reporting']
  },
  {
    id: 'smart-toll',
    shortName: 'TollGPS',
    title: 'GPS-Based Smart Toll Pricing System using Microservices',
    description:
      'Built a Spring Boot microservice to calculate real-time toll charges using the Haversine Algorithm with GPS coordinates.',
    longDescription:
      'Built a Spring Boot microservice to calculate real-time toll charges using the Haversine Algorithm with GPS coordinates. Developed RESTful APIs using Hibernate/JPA and integrated React-Leaflet for interactive route visualization. Optimized backend performance with Spring Cache, reducing response time while achieving 79.8% toll calculation accuracy.',
    impact: '79.8% toll calculation accuracy',
    stack: ['Spring Boot', 'Microservices', 'Hibernate/JPA', 'React-Leaflet', 'Spring Cache'],
    liveUrl: '#',
    codeUrl: '#',
    mockNav: ['Routes', 'Tolls', 'Pricing', 'Maps'],
    bars: [55, 72, 38, 64, 88, 59, 76],
    features: ['GPS route pricing', 'RESTful APIs', 'Spring Cache optimization']
  }
];

export const skills = [
  { name: 'Java SE 26.0.1', group: 'Languages & Core Java', level: 90 },
  { name: 'Object-Oriented Programming', group: 'Languages & Core Java', level: 88 },
  { name: 'Multithreading', group: 'Languages & Core Java', level: 82 },
  { name: 'Collections Framework', group: 'Languages & Core Java', level: 86 },
  { name: 'Java 8 Features', group: 'Languages & Core Java', level: 84 },

  { name: 'Spring Boot', group: 'Java Frameworks', level: 84 },
  { name: 'Spring Framework', group: 'Java Frameworks', level: 80 },
  { name: 'Hibernate', group: 'Java Frameworks', level: 78 },
  { name: 'Kubernetes', group: 'Java Frameworks', level: 68 },

  { name: 'React.js', group: 'Web Technologies', level: 82 },
  { name: 'HTML5', group: 'Web Technologies', level: 92 },
  { name: 'CSS3', group: 'Web Technologies', level: 88 },
  { name: 'JavaScript (ES2023+)', group: 'Web Technologies', level: 84 },
  { name: 'Express.js', group: 'Web Technologies', level: 76 },
  { name: 'RESTful APIs', group: 'Web Technologies', level: 82 },

  { name: 'SQL', group: 'Databases', level: 82 },
  { name: 'MySQL Workbench', group: 'Databases', level: 80 },

  { name: 'VS Code', group: 'Tools & Platforms', level: 90 },
  { name: 'IntelliJ IDEA', group: 'Tools & Platforms', level: 86 },
  { name: 'Git', group: 'Tools & Platforms', level: 84 },
  { name: 'GitHub', group: 'Tools & Platforms', level: 84 },
  { name: 'Postman', group: 'Tools & Platforms', level: 82 },
  { name: 'Maven', group: 'Tools & Platforms', level: 78 },
  { name: 'Docker', group: 'Tools & Platforms', level: 74 },

  { name: 'Scrum', group: 'Methodologies', level: 78 },
  { name: 'Agile Methodology', group: 'Methodologies', level: 80 }
];

export const education = [
  {
    period: '2024 - 2026',
    title: "Master's of Computer Application",
    detail: 'Pillai HOC College of Engineering and Technology, University of Mumbai - PHCET | CGPA: 7.6'
  },
  {
    period: '2021 - 2024',
    title: 'Bachelor of Computer Application',
    detail: 'Savitribai Phule Pune University | CGPA: 8.4'
  }
];

export const experience = [
  {
    period: '2026 - Present',
    title: 'Full Stack Developer Internship',
    detail:
      'Selected as an incubation student through a merit-based exam to undergo intensive full-stack training. Engineered scalable applications using Java/J2EE, Spring Boot, and Hibernate, focusing on RESTful microservices and optimized data persistence layers with strong adherence to industry coding standards.',
    internshipUrl: 'https://drive.google.com/file/d/1_sManxAZRtWpXJC4dzFC7lKVaT_y_SiE/view'
  }
];
