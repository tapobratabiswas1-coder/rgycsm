/**
 * Central Configuration & Content Data for RGYCSM Website
 * -------------------------------------------------------
 * Edit teacher profiles, course categories, gallery items, contact details,
 * and social media links in this single file.
 *
 * IMPORTANT:
 * - Leave a social media `url` as "" to hide that icon automatically.
 * - Replace placeholder teacher text and gallery `image` paths when ready.
 */

export const SITE_DATA = {
  organisation: {
    name: "Rajeev Gandhi Youth Computer Saksharta Mission",
    shortName: "RGYCSM",
    tagline: "Build Digital Skills. Shape Your Future.",
    subTagline: "Learn Today. Lead Tomorrow.",
    region: "Karkaria & Gopalpur, Birbhum, West Bengal",
    description:
      "Discover practical computer education and skill development with experienced guidance at our learning centres in Karkaria and Gopalpur, Birbhum.",
    aboutLead:
      "Rajeev Gandhi Youth Computer Saksharta Mission (RGYCSM) is dedicated to making practical computer education accessible, structured, and meaningful for learners across Birbhum.",
    aboutParagraphs: [
      "Operating across two dedicated learning centres at Karkaria More and Gopalpur More, our focus is straightforward: helping students build genuine hands-on confidence with computers, everyday digital tools, and career-oriented technical skills.",
      "Under the guidance of main teacher Tanmoy Mondal—who brings approximately 6 to 7 years of dedicated teaching experience and has taught over 1,000 students—alongside two supporting faculty members, learners receive patient, step-by-step instruction tailored to real-world application."
    ],
    aboutPullQuote:
      "Practical computer literacy grows from clear explanation, guided lab practice, and personal attention for every learner."
  },

  stats: [
    {
      value: "6–7 Years",
      label: "Teaching Experience",
      detail: "Led by Tanmoy Mondal with hands-on classroom mentoring"
    },
    {
      value: "1,000+",
      label: "Students Taught",
      detail: "Learners trained in practical digital and computer skills"
    },
    {
      value: "2 Centres",
      label: "Learning Locations",
      detail: "Karkaria More & Gopalpur More, Birbhum, West Bengal"
    }
  ],

  contact: {
    phones: [
      { display: "9933342026", href: "tel:+919933342026", label: "Primary Desk & WhatsApp" },
      { display: "9647395956", href: "tel:+919647395956", label: "Centre Enquiry Line" }
    ],
    whatsappNumber: "919933342026",
    whatsappDisplay: "9933342026",
    whatsappUrl: "https://wa.me/919933342026",
    email: "todirector@rgycsmco.in"
  },

  whyChooseUs: [
    {
      index: "01",
      title: "Computer Education",
      icon: "monitor",
      description:
        "Structured, practical instruction designed to build strong foundational and everyday computer proficiency from the ground up."
    },
    {
      index: "02",
      title: "Skill Development",
      icon: "layers",
      description:
        "Regular guided lab sessions and hands-on practice focused on developing practical digital workflows that learners can apply with confidence."
    },
    {
      index: "03",
      title: "Certificate Courses",
      icon: "award",
      description:
        "Organised certificate-track programs across foundational and intermediate computer topics. Connect with our centres for current course details."
    },
    {
      index: "04",
      title: "Student Guidance",
      icon: "compass",
      description:
        "Patient, approachable mentoring from our three-member teaching team, helping each student progress at a comfortable, steady pace."
    }
  ],

  /**
   * Editable Courses & Programs
   * Exact course names, fees, duration, and eligibility can be updated here once finalised.
   * `duration` and `level` power the interactive multi-filter component.
   */
  courses: [
    {
      id: "computer-education-foundations",
      category: "Computer Education",
      duration: "Short-Term (1–3 Months)",
      level: "Beginner",
      index: "01",
      title: "Foundational Computer Education",
      summary:
        "Step-by-step computer literacy covering operating systems, keyboard fluency, file handling, and safe everyday internet usage for first-time learners.",
      focusAreas: [
        "Hands-on system basics & guided typing practice",
        "Everyday file management & essential desktop tools",
        "Patient lab sessions built for complete beginners"
      ],
      feeNote: "Contact centre for current fees & batch schedule",
      durationNote: "Indicative duration — confirm exact batch schedule at centre"
    },
    {
      id: "computer-education-productivity",
      category: "Computer Education",
      duration: "Medium-Term (3–6 Months)",
      level: "Intermediate",
      index: "02",
      title: "Office Productivity & Digital Literacy",
      summary:
        "Practical training across document formatting, structured spreadsheets, presentations, and everyday digital communication workflows.",
      focusAreas: [
        "Document layout, tables, and structured reports",
        "Spreadsheet formulas, data tables, and visual charts",
        "Guided practical assignments for school & college students"
      ],
      feeNote: "Contact centre for current fees & batch schedule",
      durationNote: "Indicative duration — confirm exact batch schedule at centre"
    },
    {
      id: "skill-development-lab",
      category: "Skill Development",
      duration: "Short-Term (1–3 Months)",
      level: "Beginner",
      index: "03",
      title: "Practical Lab & Skill Development",
      summary:
        "Focused hands-on lab modules designed to strengthen everyday computer speed, accuracy, and independent problem-solving through regular practice.",
      focusAreas: [
        "Structured weekly practical lab exercises",
        "Building accuracy across common digital tasks",
        "Individual instructor review during practice hours"
      ],
      feeNote: "Contact centre for current fees & batch schedule",
      durationNote: "Indicative duration — confirm exact batch schedule at centre"
    },
    {
      id: "skill-development-workflows",
      category: "Skill Development",
      duration: "Medium-Term (3–6 Months)",
      level: "Intermediate",
      index: "04",
      title: "Applied Digital Workflows",
      summary:
        "Intermediate skill-building focused on combining office suites, online forms, data organisation, and real-world digital documentation.",
      focusAreas: [
        "Multi-step office & documentation workflows",
        "Practical project exercises with faculty feedback",
        "Confidence building through real-world case tasks"
      ],
      feeNote: "Contact centre for current fees & batch schedule",
      durationNote: "Indicative duration — confirm exact batch schedule at centre"
    },
    {
      id: "certificate-courses-structured",
      category: "Certificate Courses",
      duration: "Comprehensive (6–12 Months)",
      level: "Intermediate",
      index: "05",
      title: "Structured Certificate Programs",
      summary:
        "Organised certificate-track computer learning programs combining foundational theory, regular practical lab sessions, and structured evaluations.",
      focusAreas: [
        "Structured multi-module syllabus with practical review",
        "Guided periodic assessments & lab exercises",
        "Complete syllabus & eligibility shared at centre counselling"
      ],
      feeNote: "Contact centre for current fees & batch schedule",
      durationNote: "Indicative duration — confirm exact batch schedule at centre"
    },
    {
      id: "career-oriented-training",
      category: "Career-oriented Learning",
      duration: "Comprehensive (6–12 Months)",
      level: "Career-Ready",
      index: "06",
      title: "Career-Oriented Computer Training",
      summary:
        "Applied computer education tailored to help learners prepare office documentation, accounting basics, and practical digital readiness for future roles.",
      focusAreas: [
        "Workplace-ready office & clerical digital workflows",
        "Consistent hands-on lab projects & practical drills",
        "Personalised faculty guidance across both Birbhum centres"
      ],
      feeNote: "Contact centre for current fees & batch schedule",
      durationNote: "Indicative duration — confirm exact batch schedule at centre"
    }
  ],

  /**
   * Editable Sample Past Student Testimonials (10 Entries)
   * IMPORTANT: Replace these editable sample entries with genuine, verified
   * student feedback as you collect it. Each entry highlights the learner's
   * starting point, hands-on learning journey, and practical skill outcome.
   */
  testimonials: [
    {
      id: "test-1",
      name: "Subhajit Mondal",
      initials: "SM",
      centre: "Karkaria Centre",
      program: "Computer Education",
      isSample: true,
      startingPoint: "Started with zero prior computer experience",
      outcome: "Now handles office documents and spreadsheets independently",
      quote:
        "When I first joined RGYCSM at Karkaria More, I had never worked on a desktop computer before. Tanmoy Sir explained every step patiently during practical lab hours until typing, formatting documents, and building spreadsheets felt completely natural."
    },
    {
      id: "test-2",
      name: "Poulomi Banerjee",
      initials: "PB",
      centre: "Gopalpur Centre",
      program: "Skill Development",
      isSample: true,
      startingPoint: "Needed practical confidence beyond textbook theory",
      outcome: "Built speed and accuracy for college projects and digital tasks",
      quote:
        "What sets the Gopalpur centre apart is the focus on actual hands-on practice rather than just reading notes. Every doubt is answered calmly in the lab, which helped me complete my college presentations and data work smoothly on my own."
    },
    {
      id: "test-3",
      name: "Arindam Ghosh",
      initials: "AG",
      centre: "Karkaria Centre",
      program: "Certificate Courses",
      isSample: true,
      startingPoint: "Wanted a structured, disciplined computer syllabus",
      outcome: "Completed structured lab modules with steady faculty guidance",
      quote:
        "The teaching team follows a clear, step-by-step rhythm from basic system handling to more detailed office assignments. Regular practical exercises kept me consistent and made learning genuinely enjoyable."
    },
    {
      id: "test-4",
      name: "Rituja Das",
      initials: "RD",
      centre: "Gopalpur Centre",
      program: "Career-oriented Learning",
      isSample: true,
      startingPoint: "Aimed to strengthen practical office computer readiness",
      outcome: "Gained reliable fluency across everyday digital workflows",
      quote:
        "Both Tanmoy Sir and the female instructors create a welcoming, supportive classroom environment. Because we practice directly on systems every session, I left with real practical skill rather than just memorised commands."
    },
    {
      id: "test-5",
      name: "Souvik Chatterjee",
      initials: "SC",
      centre: "Karkaria Centre",
      program: "Office Productivity & Digital Literacy",
      isSample: true,
      startingPoint: "Struggled with spreadsheet formulas and document layout",
      outcome: "Prepares clean reports, tables, and charts with confidence",
      quote:
        "Before enrolling at Karkaria More, spreadsheet formulas used to intimidate me. Breaking every topic into small daily lab tasks made everything click quickly, and I can now format structured reports without hesitation."
    },
    {
      id: "test-6",
      name: "Ananya Mukherjee",
      initials: "AM",
      centre: "Gopalpur Centre",
      program: "Foundational Computer Education",
      isSample: true,
      startingPoint: "Hesitant to use computers independently after school",
      outcome: "Comfortable with typing, file organisation, and online forms",
      quote:
        "I used to rely on others even for simple online applications or printing documents. The patient one-on-one guidance from the instructors at Gopalpur gave me the calm space I needed to become completely independent."
    },
    {
      id: "test-7",
      name: "Debraj Sarkar",
      initials: "DS",
      centre: "Karkaria Centre",
      program: "Applied Digital Workflows",
      isSample: true,
      startingPoint: "Knew basic typing but lacked structured office workflow skills",
      outcome: "Organises multi-step documentation and data sheets smoothly",
      quote:
        "My classes focused on real situations we actually face—organising files, checking data accuracy, and preparing clean summaries. That practical discipline improved both my speed and my attention to detail."
    },
    {
      id: "test-8",
      name: "Sreeparna Roy",
      initials: "SR",
      centre: "Gopalpur Centre",
      program: "Certificate Courses",
      isSample: true,
      startingPoint: "Looking for guided practical preparation alongside college",
      outcome: "Balanced college studies with strong hands-on computer habits",
      quote:
        "Having approachable teachers who check your work directly on the screen makes a huge difference. Whenever I missed a shortcut or formatting step, they walked me through it until I could repeat it on my own."
    },
    {
      id: "test-9",
      name: "Tathagata Sen",
      initials: "TS",
      centre: "Karkaria Centre",
      program: "Practical Lab & Skill Development",
      isSample: true,
      startingPoint: "Wanted faster typing and clearer daily computer skills",
      outcome: "Developed reliable keyboard fluency and neat digital habits",
      quote:
        "Consistent lab hours at Karkaria More helped me move past slow hunt-and-peck typing. Every session had a clear practical target, so I could see real progress week by week."
    },
    {
      id: "test-10",
      name: "Moumita Chakraborty",
      initials: "MC",
      centre: "Gopalpur Centre",
      program: "Career-oriented Learning",
      isSample: true,
      startingPoint: "Needed practical digital skills for clerical and office roles",
      outcome: "Confidently handles everyday office suites and documentation",
      quote:
        "The atmosphere at RGYCSM feels encouraging from day one. Instead of rushing through chapters, the faculty made sure I understood how documents, sheets, and presentations work together in daily office routines."
    }
  ],

  /**
   * Editable Teacher Profiles
   * Teacher 1: Tanmoy Mondal (Photo Left, Bio Right)
   * Teacher 2: Female Teacher 1 (Bio Left, Photo Right)
   * Teacher 3: Female Teacher 2 (Photo Left, Bio Right)
   */
  teachers: [
    {
      id: "tanmoy-mondal",
      name: "Tanmoy Mondal",
      role: "Main Teacher · RGYCSM",
      centres: "Karkaria More & Gopalpur More Centres",
      experienceHighlight: "Approx. 6–7 Years of Teaching Experience · 1,000+ Students Taught",
      photo: "/assets/aistudio/Sir_image_d3085a61.jpg",
      photoAlt: "Portrait of Tanmoy Mondal, Main Teacher at RGYCSM",
      layout: "photo-left",
      isPlaceholder: false,
      bio: [
        "Tanmoy Mondal leads computer education and practical instruction at Rajeev Gandhi Youth Computer Saksharta Mission (RGYCSM) across the Karkaria More and Gopalpur More centres in Birbhum.",
        "With approximately 6 to 7 years of teaching experience and more than 1,000 students taught, his approach emphasizes clear conceptual explanation, patient lab guidance, and steady skill building so every learner develops genuine confidence with computers."
      ]
    },
    {
      id: "female-teacher-1",
      name: "Faculty Member 1 (Editable Profile)",
      role: "Computer Instructor · Designation Editable",
      centres: "RGYCSM Teaching Team",
      experienceHighlight: "Practical Lab Support & Student Guidance",
      photo: "/assets/aistudio/Mam_1_image_d1408e54.jpg",
      photoAlt: "Portrait of Female Faculty Member 1 at RGYCSM",
      layout: "photo-right",
      isPlaceholder: true,
      bio: [
        "Supporting practical computer classes and day-to-day student guidance at RGYCSM. Update this placeholder in js/site-data.js with the instructor's full name, role, and personal teaching biography.",
        "Works closely with learners during hands-on lab practice to ensure clear understanding of core computer operations and course exercises."
      ]
    },
    {
      id: "female-teacher-2",
      name: "Faculty Member 2 (Editable Profile)",
      role: "Computer Instructor · Designation Editable",
      centres: "RGYCSM Teaching Team",
      experienceHighlight: "Guided Learning & Classroom Assistance",
      photo: "/assets/aistudio/mam_2_image_3966dd0e.jpg",
      photoAlt: "Portrait of Female Faculty Member 2 at RGYCSM",
      layout: "photo-left",
      isPlaceholder: true,
      bio: [
        "Assisting learners with foundational computer sessions, practical assignments, and student support at RGYCSM. Update this placeholder in js/site-data.js with the instructor's name, designation, and biography.",
        "Dedicated to maintaining a welcoming, supportive learning atmosphere for new and continuing computer students."
      ]
    }
  ],

  /**
   * Gallery Items
   * - Provide a real image path in `image` (e.g. "/assets/images/classroom-1.webp")
   *   to display a photograph.
   * - When `image` is empty, a refined architectural editorial plate is rendered so
   *   no fake internet images are ever shown as real students or classrooms.
   */
  gallery: [
    {
      id: "gal-classroom",
      category: "Classroom",
      title: "Practical Computer Lab",
      caption: "Structured desktop workstations prepared for guided classroom instruction at Karkaria More.",
      location: "Karkaria Centre",
      image: "",
      plateVariant: "classroom"
    },
    {
      id: "gal-teacher-1",
      category: "Teachers",
      title: "Tanmoy Mondal — Main Teacher",
      caption: "Leading practical computer education across Karkaria and Gopalpur with 6–7 years of experience.",
      location: "RGYCSM Faculty",
      image: "/assets/aistudio/Sir_image_d3085a61.jpg",
      plateVariant: "faculty"
    },
    {
      id: "gal-students",
      category: "Students",
      title: "Guided Student Practice",
      caption: "Dedicated space for genuine student batch photographs from Karkaria and Gopalpur centres.",
      location: "Student Sessions",
      image: "",
      plateVariant: "students"
    },
    {
      id: "gal-teacher-2",
      category: "Teachers",
      title: "Teaching Faculty — Student Support",
      caption: "Dedicated faculty member guiding learners through foundational digital exercises.",
      location: "RGYCSM Faculty",
      image: "/assets/aistudio/Mam_1_image_d1408e54.jpg",
      plateVariant: "faculty"
    },
    {
      id: "gal-activities",
      category: "Activities",
      title: "Hands-On Skill Workshops",
      caption: "Practical computer exercises, typing drills, and project sessions designed for steady progress.",
      location: "Educational Activities",
      image: "",
      plateVariant: "activities"
    },
    {
      id: "gal-teacher-3",
      category: "Teachers",
      title: "Teaching Faculty — Lab Mentorship",
      caption: "Personalised classroom guidance for new and continuing students across batches.",
      location: "RGYCSM Faculty",
      image: "/assets/aistudio/mam_2_image_3966dd0e.jpg",
      plateVariant: "faculty"
    },
    {
      id: "gal-events",
      category: "Events",
      title: "Institute Programmes & Events",
      caption: "Space reserved for authentic centre programmes, workshops, and student gatherings in Birbhum.",
      location: "Gopalpur & Karkaria",
      image: "",
      plateVariant: "events"
    }
  ],

  /**
   * Learning Centres — Exact Google Maps embed URLs preserved unchanged
   */
  centres: [
    {
      id: "karkaria",
      index: "01",
      name: "Karkaria Centre",
      address: "Karkaria More, Birbhum, West Bengal",
      mapTitle: "Google Map showing RGYCSM Karkaria Centre at Karkaria More, Birbhum, West Bengal",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d260.4685954674027!2d87.79743266179008!3d24.100951950618736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f9f5bf0c83ff4b%3A0xdd87002ca8ff2dd!2sRajeev%20Gandhi%20Youth%20Computer%20Training%20Centre!5e0!3m2!1sen!2sin!4v1797004995953!5m2!1sen!2sin",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=24.100951950618736,87.79743266179008",
      note: "Visit Karkaria More centre for in-person course counselling and batch timings."
    },
    {
      id: "gopalpur",
      index: "02",
      name: "Gopalpur Centre",
      address: "Gopalpur More, Birbhum, West Bengal",
      mapTitle: "Google Map showing RGYCSM Gopalpur Centre at Gopalpur More, Birbhum, West Bengal",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d780.2564362205825!2d87.78449530244492!3d24.144804305674523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f9f5bf0c83ff4b%3A0xdd87002ca8ff2dd!2sRajeev%20Gandhi%20Youth%20Computer%20Training%20Centre!5e0!3m2!1sen!2sin!4v1796999462138!5m2!1sen!2sin",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=24.144804305674523,87.78449530244492",
      note: "Conveniently located at Gopalpur More for students across surrounding areas."
    }
  ],

  /**
   * Social Media Links
   * Keep `url` empty ("") to automatically hide unconfigured icons on the live site.
   * Add your real profile URL (e.g. "https://facebook.com/yourpage") to display the link.
   */
  socialLinks: [
    { id: "instagram", name: "Instagram", url: "" },
    { id: "facebook", name: "Facebook", url: "" },
    { id: "x", name: "X", url: "" },
    { id: "linkedin", name: "LinkedIn", url: "" }
  ]
};
