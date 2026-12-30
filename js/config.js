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
            { label: "Name", value: "Supun Sandaruwan Abeyrathne" },
            { label: "Field", value: "Information & Communication Technology" },
            { label: "University", value: "Rajarata University of Sri Lanka" },
            { label: "Career Goal", value: "IT Professional" }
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
            tags: ["MySQL", "SQL", "Database Design"]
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
            category: "Web Application (Mini Project)",
            title: "University Sports Equipment Management System",
            description:
                "A system designed to manage sports equipment borrowing, returning and lost-item records within a university environment.",
            // Add 3-5 screenshot paths here when ready, in the order they should appear.
            // Example: images: ["images/sports-1.png", "images/sports-2.png", "images/sports-3.png"]
            images: ["images/ss/ss1.jpg", "images/ss/ss2.jpg", "images/ss/ss3.jpg", "images/ss/ss4.jpg"],
            fallbackIcon: "fa-solid fa-volleyball",
            fallbackLabel: "Preview Pending",
            tech: ["PHP", "MySQL", "HTML", "CSS"],
            url: "https://github.com/supun2003118/university-sports-equipment-system" // TODO: Add repository or live demo URL
        },
        
        {
            number: "02",
            category: "Web Application (Mini Project)",
            title: "Habit Tracker",
            description:
                "A web application that allows users to track their daily habits, set goals, and monitor progress over time.",
            // Add 3-5 screenshot paths here when ready, in the order they should appear.
            images: ["images/ht/1.jpg", "images/ht/4.jpg", "images/ht/3.jpg"],
            fallbackIcon: "fa-solid fa-hospital",
            fallbackLabel: "Preview Pending",
            tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
            url: "https://github.com/supun2003118/habit-tracker" // TODO: Add repository or live demo URL
        },
       
    ],

    // SECTION: EDUCATION DATA
    education: [
        {
            year: "Present",
            title: "Undergraduate Studies",
            institution: "Rajarata University of Sri Lanka",
            description: "Faculty of Technology — Information and Communication Technology.",
            tags: []
        },
        {
            year: "2020 - 2022",
            title: "G.C.E. Advanced Level",
            institution: "Govt.Science College, Matale",
            description:
                "Completed G.C.E. Advanced Level with a focus on Technology Stream, achieving strong results in ICT and related fields.",
            tags: []
        },
        {
            year: "2019",
            title: "G.C.E. Ordinary Level",
            institution: "Mt/Sirimavo Bandaranaike Model School, Matale",
            description:
                "",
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
    // Use a local image/PDF path in image or file; add only verified credential URLs.
    certificates: [
        {
            title: "Getting Started with Cisco Packet Tracer",
            issuer: "Cisco Networking Academy",
            type: "Certificate",
            image: "images/certificates/GS.jpg",
            credentialUrl: ""
        },
        {
            title: "Exploring Networking with Cisco Packet Tracer",
            issuer: "Cisco Networking Academy",
            type: "Certificate",
            image: "images/certificates/EN.jpg",
            credentialUrl: ""
        },
        {
            title: "International Diploma in IT and English – Level 3",
            issuer: "OTHM Qualifications",
            type: "Certificate",
            image: "images/certificates/icbt_1.jpg",
            credentialUrl: ""
        },
        {
            title: "Diploma in English",
            issuer: "SIBA Campus",
            type: "Certificate",
            image: "images/certificates/siba_1.jpg",
            credentialUrl: ""
        }
        
    ],

    // Add only verified details. Leave empty until you provide records.
    cricketAchievements: [
        {
            title: "Inter Faculty Fresher's Cricket-Championship 2026",
            sportCategory: "Cricket",
            organization: "Rajarata University of Sri Lanka",
            date: "",
            image: "images/certificates/sports/2026-2.jpeg",
            credentialUrl: ""
        },
        {
            title: "Inter Faculty Hockey-2nd Runners up 2026",
            sportCategory: "Cricket",
            organization: "Rajarata University of Sri Lanka",
            date: "",
            image: "images/certificates/sports/2026-1.jpeg",
            credentialUrl: ""
        },
        {
            title: "Inter Faculty Fresher's Hockey-1st Runners up 2026",
            sportCategory: "Cricket",
            organization: "Rajarata University of Sri Lanka",
            date: "",
            image: "images/certificates/sports/2026-3.jpeg",
            credentialUrl: ""
        },
        {
            title: "Inter Faculty Fresher's Carrom-1st Runners up 2026",
            sportCategory: "Cricket",
            organization: "Rajarata University of Sri Lanka",
            date: "",
            image: "images/certificates/sports/2026-4.jpeg",
            credentialUrl: ""
        },
      
        {
            title: "Annual Inter House Sports Meet 2019",
            sportCategory: "Cricket",
            organization: "Mt/Sirimavo Bandaranaike Model School, Matale",
            date: "",
            image: "images/certificates/sports/2019-3.jpeg",
            credentialUrl: ""
        },
        {
            title: "Annual Inter House Sports Meet 2019",
            sportCategory: "Cricket",
            organization: "Mt/Sirimavo Bandaranaike Model School, Matale",
            date: "",
            image: "images/certificates/sports/2019-2.jpeg",
            credentialUrl: ""
        },
        {
            title: "Annual Inter House Sports Meet 2019",
            sportCategory: "Cricket",
            organization: "Mt/Sirimavo Bandaranaike Model School, Matale",
            date: "",
            image: "images/certificates/sports/2019-1.jpeg",
            credentialUrl: ""
        },
        {
            title: "Annual Inter House Sports Meet 2018",
            sportCategory: "Cricket",
            organization: "Mt/Sirimavo Bandaranaike Model School, Matale",
            date: "",
            image: "images/certificates/sports/2018.jpeg",
            credentialUrl: ""
        },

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