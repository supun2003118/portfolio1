// SECTION: PORTFOLIO CONFIGURATION
// Beginner guide: Edit personal info, skills, projects, education, links, and contact settings here.
// Any value marked TODO is an unverified placeholder — replace it with your real details before publishing.

const PORTFOLIO_CONFIG = {
    // SECTION: PERSONAL INFORMATION
    personal: {
        name: "Supun Sandaruwan",
        greeting: "Hello, I'm",
        introduction:
            "ICT Undergraduate at Rajarata University of Sri Lanka, passionate about software development, web technologies, databases and creating practical digital solutions.",
        // Standardized folder path (archive contains "assests/"; see Phase 5 report to align folder name)
        cvPath: "assests/cv.pdf", // TODO: Place your CV PDF at assets/Supun-CV.pdf or update to your real filename
        cvAvailable: true, // Set to true once the CV PDF file exists at cvPath
        profileImage: "images/profile.jpg",
        roleWords: [
            "ICT Undergraduate",
            "Aspiring Software Engineer",
            "Web Developer",
            "Problem Solver"
        ]
    },

    // SECTION: SOCIAL & CONTACT LINKS
    links: {
        github: "https://github.com/supun2003118",
        linkedin: "https://www.linkedin.com/in/supun-abeyrathne-799970380/", // TODO: Add verified LinkedIn profile URL (e.g., https://www.linkedin.com/in/...)
        email: "itt2023082@tec.rjt.ac.lk" // TODO: Add verified email address (e.g., name@example.com)
    },

    // SECTION: CONTACT FORM (FORMSPREE)
    contact: {
        // Replace with your real Formspree endpoint URL: https://formspree.io/f/YOUR_FORM_ID
        formspreeEndpoint: "", // TODO: Add Formspree endpoint URL
        location: "Sri Lanka",
        emailPlaceholderText: "Email not configured yet"
    },

    // SECTION: ABOUT DATA
    about: {
        badgeTitle: "ICT",
        badgeSubtitle: "Undergraduate",
        heading: "I'm an ICT undergraduate who enjoys building things.",
        paragraphs: [
            "I am currently studying Information and Communication Technology at Rajarata University of Sri Lanka.",
            "My interests include software development, web development, database systems, UI/UX design and embedded technologies. I enjoy learning new technologies and applying them to practical university projects."
        ],
        info: [
            { label: "Name", value: "Supun Sandaruwan" },
            { label: "Field", value: "Information & Communication Technology" },
            { label: "University", value: "Rajarata University of Sri Lanka" },
            { label: "Career Goal", value: "Software Engineer" }
        ]
    },

    // SECTION: SKILLS DATA
    skills: [
        {
            icon: "fa-solid fa-code",
            title: "Programming",
            description: "Programming languages and concepts used in academic and personal projects.",
            tags: ["Java", "PHP", "Python", "C", "JavaScript"]
        },
        {
            icon: "fa-solid fa-globe",
            title: "Web Development",
            description: "Building responsive and user-friendly web interfaces.",
            tags: ["HTML", "CSS", "JavaScript", "PHP"]
        },
        {
            icon: "fa-solid fa-database",
            title: "Database",
            description: "Designing databases and working with relational database systems.",
            tags: ["MySQL", "SQL", "ERD", "Database Design"]
        },
        {
            icon: "fa-solid fa-toolbox",
            title: "Tools & Technologies",
            description: "Tools that support my development, design and project workflow.",
            tags: ["Git", "GitHub", "VS Code", "Eclipse", "Figma"]
        }
    ],

    // SECTION: PROJECT DATA
    projects: [
        {
            number: "01",
            category: "Web Application",
            title: "University Sports Equipment Borrowing System",
            description:
                "A system designed to manage sports equipment borrowing, returning and lost-item records within a university environment.",
            image: "images/sports-system.jpg", // TODO: Add images/sports-system.jpg
            fallbackIcon: "fa-solid fa-volleyball",
            fallbackLabel: "Preview Pending",
            tech: ["PHP", "MySQL", "HTML", "CSS"],
            url: "" // TODO: Add repository or live demo URL
        },
        {
            number: "02",
            category: "Java / OOP",
            title: "Digital Banking System",
            description:
                "A Java-based academic project demonstrating object-oriented programming concepts including inheritance, encapsulation, abstraction and exception handling.",
            image: "images/banking-system.jpg", // TODO: Add images/banking-system.jpg
            fallbackIcon: "fa-solid fa-building-columns",
            fallbackLabel: "Preview Pending",
            tech: ["Java", "OOP", "File Handling"],
            url: "" // TODO: Add repository or live demo URL
        },
        {
            number: "03",
            category: "Database System",
            title: "Hospital Management System",
            description:
                "A university database project focusing on hospital entities, relationships, ERD design, registration and appointment management.",
            image: "images/hospital-system.jpg", // TODO: Add images/hospital-system.jpg
            fallbackIcon: "fa-solid fa-hospital",
            fallbackLabel: "Preview Pending",
            tech: ["MySQL", "ERD", "PHP", "Database"],
            url: "" // TODO: Add repository or live demo URL
        },
        {
            number: "04",
            category: "Embedded Systems",
            title: "ESP32 Smart Projects",
            description:
                "Practical embedded-system experiments using ESP32, LEDs, switches and other electronic components.",
            image: "images/esp32-project.jpg", // TODO: Add images/esp32-project.jpg
            fallbackIcon: "fa-solid fa-microchip",
            fallbackLabel: "Preview Pending",
            tech: ["ESP32", "Arduino", "C++", "IoT"],
            url: "" // TODO: Add repository or live demo URL
        }
    ],

    // SECTION: EDUCATION DATA
    education: [
        {
            year: "Present",
            title: "Bachelor / Undergraduate Studies",
            institution: "Rajarata University of Sri Lanka",
            description: "Faculty of Technology — Information and Communication Technology.",
            tags: ["Programming", "Database", "Web Development", "Networking"]
        },
        {
            year: "Academic Journey",
            title: "Building Practical Skills",
            institution: "",
            description:
                "Developing knowledge through university assignments, software projects, database design, programming and practical experiments.",
            tags: []
        }
    ],

    // SECTION: CURRENT FOCUS DATA
    focus: {
        eyebrow: "Currently focusing on",
        headingHtml: "Learning. Building. <strong>Improving.</strong>",
        description:
            "My current goal is to strengthen my software development skills and build real-world projects that demonstrate what I can do.",
        items: [
            { icon: "fa-solid fa-laptop-code", label: "Software Development" },
            { icon: "fa-solid fa-database", label: "Database Systems" },
            { icon: "fa-brands fa-github", label: "Git & GitHub" }
        ]
    },

    // SECTION: CERTIFICATES & ACHIEVEMENTS
    // Add image paths and verified credential URLs when available.
    certificates: [
        {
            title: "Getting Started with Cisco Packet Tracer",
            issuer: "",
            type: "Certificate",
            image: "",
            credentialUrl: ""
        },
        {
            title: "International Diploma in IT and English – Level 3",
            issuer: "OTHM Qualifications",
            type: "Certificate",
            image: "",
            credentialUrl: ""
        },
        {
            title: "Diploma in English",
            issuer: "SIBA Campus",
            type: "Certificate",
            image: "",
            credentialUrl: ""
        },
        {
            title: "Diploma in ICT – With Distinction",
            issuer: "Vidwin Higher Education Institute",
            type: "Certificate",
            image: "",
            credentialUrl: ""
        },
        {
            title: "ESP32 Workshop",
            issuer: "ROST Society",
            type: "Workshop / Achievement",
            image: "",
            credentialUrl: ""
        }
    ],

    // Add only verified details. Leave empty until you provide records.
    cricketAchievements: [
        {
            title: "Your verified achievement or event title",
            sportCategory: "Cricket",
            organization: "Verified school, university, or organization",
            date: "",
            image: "",
            credentialUrl: ""
        }
    ],

    // Add only verified university sports records. Leave empty until provided.
    universitySports: [],

    // SECTION: TESTIMONIALS DATA
    testimonials: [
        {
            client: "John Doe",
            feedback:
                "Supun is a highly skilled developer who delivered our project on time and exceeded expectations.",
            rating: 5
        },
        {
            client: "Jane Smith",
            feedback:
                "The website Supun developed for us has transformed our online presence. Highly recommend!",
            rating: 5
        },
        {
            client: "Sam Lee",
            feedback:
                "Excellent problem-solving skills. Supun was able to troubleshoot and resolve issues quickly.",
            rating: 4.5
        }
    ],

    // Add only sports achievements with details you have verified.
    sportsAchievements: [
        {
            title: "",
            sportEventName: "",
            organization: "",
            year: "",
            image: "",
            credentialUrl: ""
        }
    ],
};