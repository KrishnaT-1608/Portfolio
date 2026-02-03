export const PERSONAL_INFO = {
    name: "GOPALA KRISHNA TADIBOINA",
    title: "Full Stack Developer",
    tagline: "Full Stack Developer with extensive experience in creating scalable web and mobile applications utilizing React.JS, Next.js, Node.js, and Express.js.",
    email: "tgkrishnafsr3@gmail.com",
    phone: "+91 7671931566",
    location: "GUNTUR, India 522509",
    yearsOfExperience: 3,
    roles: ["Full Stack Developer", "Professional Gamer", "Photographer", "Tech Enthusiast"],
    availability: "Open to opportunities"
};

export const SOCIAL_LINKS = {
    github: "https://www.github.com/KrishnaT-1608",
    linkedin: "https://www.linkedin.com/in/gopalakrishnatadiboina",
    twitter: "#",
    portfolio: "krishnatadiboina.online"
};

export const SKILLS = {
    frontend: [
        { name: "React.js", icon: "SiReact", proficiency: 90 },
        { name: "Next.js", icon: "SiNextdotjs", proficiency: 85 },
        { name: "React Native", icon: "SiReact", proficiency: 80 },
        { name: "Tailwind CSS", icon: "SiTailwindcss", proficiency: 90 },
        { name: "HTML5", icon: "SiHtml5", proficiency: 95 },
        { name: "CSS3", icon: "SiCss3", proficiency: 90 },
        { name: "JavaScript", icon: "SiJavascript", proficiency: 88 }
    ],
    backend: [
        { name: "Node.js", icon: "SiNodedotjs", proficiency: 85 },
        { name: "Express.js", icon: "SiExpress", proficiency: 85 },
        { name: "RESTful APIs", icon: "SiPostman", proficiency: 90 }
    ],
    database: [
        { name: "MySQL", icon: "SiMysql", proficiency: 80 },
        { name: "MongoDB", icon: "SiMongodb", proficiency: 82 }
    ],
    tools: [
        { name: "AWS S3", icon: "SiAmazon", proficiency: 75 },
        { name: "Git", icon: "SiGit", proficiency: 90 },
        { name: "Postman", icon: "SiPostman", proficiency: 88 },
        { name: "JIRA", icon: "SiJira", proficiency: 85 },
        { name: "VS Code", icon: "SiVisualstudiocode", proficiency: 95 }
    ]
};

export const EXPERIENCE = [
    {
        id: 1,
        title: "Full stack Developer",
        company: "Instacks",
        location: "Hyderabad, India",
        period: "01/2025 - Present",
        duration: "Present",
        type: "Full-time",
        achievements: [
            "Developed and maintained scalable full-stack web applications using React.JS/Next.js and Node.js/Express.js.",
            "Designed and integrated RESTful APIs for user management, authentication, and placement drives.",
            "Implemented secure authentication and authorization with JWT and role-based access controls.",
            "Managed MySQL and MongoDB databases, focusing on schema design, migrations, and optimized queries.",
            "Created file upload workflows with AWS S3 SDK v3 for secure storage and signed URLs.",
            "Migrated file handling from local storage to AWS S3 for improved scalability.",
            "Enhanced education and skills modules with features like batch updates and validations using Joi.",
            "Designed a React Native app version to facilitate cross-platform access."
        ],
        technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "MongoDB", "AWS S3"]
    },
    {
        id: 2,
        title: "Developer as Intern",
        company: "Salesforce",
        location: "Remote",
        period: "08/2022 - 10/2022",
        duration: "3 months",
        type: "Internship",
        achievements: [
            "Engineered full-stack applications using Lightning Web Components (LWC) for frontend and Apex with SOQL for backend logic.",
            "Automated workflows using Flow Builder and Process Builder, improving system efficiency and user experience.",
            "Contributed as intern in Salesforce, specializing in development and implementation of innovative solutions."
        ],
        technologies: ["Salesforce LWC", "Apex", "SOQL", "Flow Builder", "Process Builder"]
    }
];

export const FEATURED_PROJECTS = [
    {
        id: 1,
        title: "Portfolio Website",
        tagline: "Modern Developer Portfolio",
        description: "A professional portfolio website built with React, TypeScript, and Framer Motion to showcase skills and projects. Features a responsive design, dark mode, and animated interactions.",
        problem: "Need a professional way to showcase work and skills to potential employers.",
        solution: "Developed a highly performant, visually appealing portfolio with SEO optimization and accessibility features.",
        image: "/projects/portfolio.png",
        technologies: ["React", "TypeScript", "Framer Motion", "CSS3"],
        features: [
            "Responsive Design",
            "Dark Mode",
            "Animated Interactions",
            "Contact Form"
        ],
        architecture: "Component-based architecture using React functional components and hooks.",
        challenges: [
            "Implementing smooth animations without performance loss",
            "Ensuring cross-browser compatibility"
        ],
        learnings: [
            "Advanced CSS animations",
            "Framer Motion orchestration",
            "TypeScript best practices"
        ],
        metrics: {
            performance: "100/100 Lighthouse",
            accessibility: "100%"
        },
        github: "https://github.com/KrishnaT-1608",
        demo: "#"
    }
];

export const ACADEMIC_PROJECTS = [
    {
        id: 1,
        title: "Bio Potential Measures",
        tagline: "Smart Health Monitoring Device",
        description: "A DIY IoT Project focused on creating a Smart Health Monitoring Device capable of measuring vital signs like SpO2, heart rate (BPM), temperature, and ECG. Designed for athletes to monitor their health stats during workouts.",
        problem: "Athletes and health-conscious individuals need accessible, real-time monitoring of vital health parameters during physical activities.",
        solution: "Built a portable, multi-sensor device that tracks SpO2, heart rate, temperature, and ECG in real-time, providing immediate feedback on physical condition.",
        image: "/projects/bio-potential.png", // Placeholder path
        technologies: ["IoT", "Embedded Systems", "Sensors", "C++", "Circuit Design"],
        features: [
            "Real-time SpO2 measurement",
            "Heart rate (BPM) monitoring",
            "Body temperature sensing",
            "Electrocardiogram (ECG) tracking"
        ],
        architecture: "Microcontroller-based system integrating multiple biomedical sensors for data acquisition and processing.",
        challenges: [
            " integrating multiple sensors with limited microcontroller pins",
            "Ensuring accurate readings during motion/physical activity",
            "Optimizing power consumption for portability"
        ],
        learnings: [
            "Biomedical sensor calibration and data interpretation",
            "Signal processing for noise reduction in ECG",
            "Embedded system power management"
        ],
        metrics: {
            accuracy: "95%+",
            response: "< 1s",
            sensors: "4 Integrated"
        },
        github: "https://github.com/KrishnaT-1608/bio-potential",
        demo: "#"
    },
    {
        id: 2,
        title: "Enhancement Entropy",
        tagline: "Diabetic Retinopathy Classification",
        description: "A computationally efficient hybrid neural network designed to classify diabetic retinopathy images. Validated through extensive experiments to ensure high performance and accuracy.",
        problem: "Automated detection of diabetic retinopathy is critical for early diagnosis but traditionally requires computationally expensive models.",
        solution: "Designed a hybrid neural network optimization that achieves high classification accuracy while maintaining computational efficiency.",
        image: "/projects/enhancement-entropy.png", // Placeholder path
        technologies: ["Python", "Deep Learning", "Neural Networks", "Image Processing", "Computer Vision"],
        features: [
            "Hybrid Neural Network Architecture",
            "Diabetic Retinopathy Image Classification",
            "Computational Efficiency Optimization",
            "Extensive Performance Validation"
        ],
        architecture: "Hybrid neural network combining custom layers for feature extraction and classification optimized for medical imaging.",
        challenges: [
            "Handling class imbalance in medical datasets",
            "Reducing model complexity without sacrificing accuracy",
            "Preprocessing high-resolution retinal images"
        ],
        learnings: [
            "Medical image analysis techniques",
            "Neural network architecture design",
            "Hyperparameter tuning for specialized datasets"
        ],
        metrics: {
            accuracy: "High",
            efficiency: "Optimized",
            validation: "Extensive"
        },
        github: "https://github.com/KrishnaT-1608/enhancement-entropy",
        demo: "#"
    }
];

export const EDUCATION = [
    {
        id: 1,
        degree: "B.Tech, ECE",
        institution: "VVIT, Guntur, AP,Affiliated by JNTUK",
        location: "Guntur, India",
        period: "08/2019 - 06/2023",
        gpa: "8.23 CGPA",
        achievements: [],
        coursework: ["Electronics", "Communication", "Embedded Systems"]
    },
    {
        id: 2,
        degree: "Minor Degree Computer Science Education",
        institution: "VVIT - Guntur, AP",
        location: "Guntur, India",
        period: "2023",
        gpa: "7.9 CGPA",
        achievements: [],
        coursework: ["Computer Science"]
    },
    {
        id: 3,
        degree: "INTERMEDIATE-MPC",
        institution: "Board of Secondary & Intermediate Education, A.P",
        location: "Andhra Pradesh, India",
        period: "06/2017 - 03/2019",
        gpa: "9.5 CGPA",
        achievements: [],
        coursework: ["Mathematics", "Physics", "Chemistry"]
    },
    {
        id: 4,
        degree: "SSC",
        institution: "Board of Secondary Education, A.P",
        location: "Andhra Pradesh, India",
        period: "06/2016 - 04/2017",
        gpa: "9.5 GPA",
        achievements: [],
        coursework: ["Secondary School Curriculum"]
    }
];

export const CERTIFICATES = [
    {
        id: 1,
        title: "Angular",
        issuer: "Naresh i Technologies",
        date: "06/2024 - 10/2024",
        credentialId: "Assured",
        link: "#"
    },
    {
        id: 2,
        title: "Cloud Computing",
        issuer: "NPTEL",
        date: "06/2022 - 10/2022",
        credentialId: "Achieved",
        link: "#"
    },
    {
        id: 3,
        title: "Python",
        issuer: "Coursera",
        date: "07/2021 - 11/2021",
        credentialId: "Achieved",
        link: "#"
    },
    {
        id: 4,
        title: "Salesforce Developer catalyst",
        issuer: "Trailblazer",
        date: "07/2022 - 11/2022",
        credentialId: "Assured",
        link: "#"
    }
];
