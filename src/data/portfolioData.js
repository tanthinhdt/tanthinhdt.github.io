const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profileData = {
  name: "Duong Tan Thinh",
  nativeName: "Dương Tấn Thịnh",
  englishName: "Evan",
  koreanName: "양진성",
  origin: "Vietnam 🇻🇳",
  title: "Biomedical AI Researcher",
  bio: "Graduate researcher applying bioinformatics and artificial intelligence to peptide research and medical imaging.",
  personalEmail: "thinhduon9@gmail.com",
  affiliationEmail: "tanthinhdt@skku.edu",
  github: "https://github.com/tanthinhdt",
  linkedin: "https://www.linkedin.com/in/tanthinhdt",
  orcid: "https://orcid.org/0009-0007-0142-7523",
};

export const labData = {
  name: "Computational Biology and Bioinformatics Laboratory",
  shortName: "CBBL",
  url: "https://balalab-skku.org/",
  membersUrl: "https://balalab-skku.org/currentmembers/"
};

export const updatesData = [
  {
    id: "update-cbbl-2025",
    date: "Sep 2025",
    dateTime: "2025-09",
    title: "Joined CBBL at Sungkyunkwan University",
    description: "Began the combined Master's and PhD program, focusing on peptide research and medical imaging through bioinformatics and AI.",
    url: labData.membersUrl,
    external: true
  },
  {
    id: "update-mapr-2025",
    date: "2025",
    dateTime: "2025",
    title: "Published Vietnamese audio-visual speech recognition research",
    description: "Presented peer-reviewed work at MAPR on combining acoustic signals with visual lip dynamics for Vietnamese speech recognition.",
    url: "/publications/#mapr-2025",
    external: false
  },
  {
    id: "update-valedictorian-2024",
    date: "Nov 2024",
    dateTime: "2024-11",
    title: "Named FPT University valedictorian",
    description: "Recognized as Valedictorian of the Engineering and Technology Batch 3 for academic excellence and leadership.",
    url: "/awards/#award-fptu-valedictorian-engineering-technology-2024",
    external: false
  }
];

export const publicationsData = [
  {
    id: "mapr-2025",
    title: "Vietnamese Automatic Speech Recognition Utilizing Audio and Visual Data",
    authors: [
      { name: "Tan-Thinh Duong", highlight: true },
      { name: "Van-Minh Nguyen", highlight: false },
      { name: "Hong-Duyen-Khanh Pham", highlight: false },
      { name: "Thanh-Hai Le", highlight: false }
    ],
    venue: "2025 International Conference on Multimedia Analysis and Pattern Recognition (MAPR)",
    year: "2025",
    type: "IEEE Conference",
    category: "conference",
    doi: "10.1109/MAPR67746.2025.11133884",
    link: "https://ieeexplore.ieee.org/abstract/document/11133884/",
    posterUrl: publicAsset("publications/mapr-2025/vietnamese-audio-visual-speech-recognition-poster.pdf"),
    sourceCodeUrl: "https://github.com/tanthinhdt/vasr",
    datasetUrl: "https://huggingface.co/datasets/tanthinhdt/vasr",
    datasetIconUrl: publicAsset("brand/hugging-face-logo.svg"),
    citationCount: 1,
    citationSource: "Crossref",
    citationChecked: "December 2026",
    isHighlight: true,
    abstract: "Investigates audio-visual speech recognition (AVSR) techniques specifically optimized for the Vietnamese language, addressing low-resource challenges and improving speech recognition accuracy by fusing visual lip dynamics with acoustic signals.",
    keywords: ["Speech Recognition", "Audio-Visual Fusion", "Deep Learning", "Vietnamese Language", "MAPR"],
    bibtex: `@inproceedings{duong2025vietnamese,
  title={Vietnamese Automatic Speech Recognition Utilizing Audio and Visual Data},
  author={Duong, Tan-Thinh and Nguyen, Van-Minh and Pham, Hong-Duyen-Khanh and Le, Thanh-Hai},
  booktitle={2025 International Conference on Multimedia Analysis and Pattern Recognition (MAPR)},
  year={2025},
  doi={10.1109/MAPR67746.2025.11133884}
}`
  },
  {
    id: "procs-2024",
    title: "Medicinal plant recognition based on Vision Transformer and BEiT",
    authors: [
      { name: "Duy Tran Nguyen Nhut", highlight: false },
      { name: "Thinh Duong Tan", highlight: true },
      { name: "Trung Nguyen Quoc", highlight: false },
      { name: "Vinh Truong Hoang", highlight: false }
    ],
    venue: "Procedia Computer Science, Vol. 234, pp. 188–195 (Elsevier)",
    year: "2024",
    type: "Elsevier Journal",
    category: "journal",
    doi: "10.1016/j.procs.2024.02.165",
    link: "https://www.sciencedirect.com/science/article/pii/S187705092400351X",
    journalQuartile: "Q2",
    journalRankSource: "SCImago Journal Rank",
    journalRankYear: "2024",
    journalRankChecked: "October 2026",
    citationCount: 18,
    citationSource: "Crossref",
    citationChecked: "December 2026",
    isHighlight: true,
    certificateUrl: publicAsset("certificates/2023-isico-conference-certificate.pdf"),
    abstract: "Applies self-supervised Vision Transformers (ViT) and Bidirectional Encoder representation from Image Transformers (BEiT) to high-precision medicinal plant classification, significantly improving recognition accuracy over conventional CNN architectures.",
    keywords: ["Vision Transformer (ViT)", "BEiT", "Plant Recognition", "Computer Vision", "Medicinal Species"],
    bibtex: `@article{nhut2024medicinal,
  title={Medicinal plant recognition based on Vision Transformer and BEiT},
  author={Nhut, Duy Tran Nguyen and Tan, Thinh Duong and Quoc, Trung Nguyen and Hoang, Vinh Truong},
  journal={Procedia Computer Science},
  volume={234},
  pages={188--195},
  year={2024},
  publisher={Elsevier},
  doi={10.1016/j.procs.2024.02.165}
}`
  }
];

// Updated automatically by Umami analytics workflow
export const visitorCountriesData = [
  { country: "Vietnam", code: "VN", flag: "🇻🇳", visitors: 68, coordinates: [108.2772, 14.0583] },
  { country: "South Korea", code: "KR", flag: "🇰🇷", visitors: 14, coordinates: [127.7669, 35.9078] },
  { country: "United States", code: "US", flag: "🇺🇸", visitors: 9, coordinates: [-95.7129, 37.0902] },
  { country: "Japan", code: "JP", flag: "🇯🇵", visitors: 6, coordinates: [138.2529, 36.2048] },
  { country: "Other countries", flag: "🌎", visitors: 3 }
];

export const experienceData = [
  {
    id: "exp-outlier-data-annotator",
    role: "Data Annotator",
    organization: "Outlier",
    employmentType: "Freelance",
    location: "Remote",
    period: "Dec 2024 - Apr 2025 · 5 mos",
    description: "Developed Vietnamese math-focused prompts to train an LLM’s logical reasoning skills.",
    highlights: [
      "Created Vietnamese math-focused prompts for logical reasoning training",
      "Refined prompt quality and consistency for LLM development"
    ]
  },
  {
    id: "exp-highbrow-qa-lead",
    role: "QA Lead",
    organization: "Highbrow Technology Inc",
    employmentType: "Contract",
    location: "Remote",
    period: "Dec 2024 - May 2025 · 6 mos",
    description: "Supervised a team of annotators, implementing QA processes to ensure data quality and consistency.",
    highlights: [
      "Led and supported a team of data annotators",
      "Implemented quality assurance processes for consistent, high-quality datasets",
      "Monitored annotation quality and provided actionable feedback"
    ]
  },
  {
    id: "exp-highbrow-data-annotator",
    role: "Data Annotator",
    organization: "Highbrow Technology Inc",
    employmentType: "Contract",
    location: "Remote",
    period: "Nov 2024 · 1 mo",
    description: "Developed and refined Vietnamese datasets to improve LLM response accuracy and fluency.",
    highlights: [
      "Annotated and refined Vietnamese-language datasets",
      "Designed and reviewed prompts to improve LLM response quality",
      "Applied consistent annotation guidelines across data quality workflows"
    ]
  },
  {
    id: "exp-gradients-ai-engineer",
    credentialId: "credential-fptu-ai-engineer",
    role: "AI Engineer",
    organization: "Gradients Technologies Joint Stock Company",
    employmentType: "Apprenticeship",
    location: "Ho Chi Minh City, Vietnam · Hybrid",
    period: "May 2023 - Sep 2023 · 5 mos",
    description: "Contributed to Vietnamese language data refinement and retrieval workflows for AI applications.",
    highlights: [
      "Refined the Vietnamese part of the mC4 dataset",
      "Helped implement a text retrieval system for Vietnamese"
    ]
  }
];

export const credentialsData = [
  {
    id: "credential-isico-2023",
    title: "ISICO 2023 Conference Certificate",
    issuer: "ISICO",
    year: "2023",
    description: "Conference certificate related to the paper “Medicinal plant recognition based on Vision Transformer and BEiT.”",
    fileUrl: publicAsset("certificates/2023-isico-conference-certificate.pdf"),
    previewUrl: publicAsset("certificates/2023-isico-conference-certificate.jpg")
  },
  {
    id: "credential-ielts-2024",
    title: "International English Language Testing System (IELTS)",
    issuer: "IELTS",
    year: "Dec 2024",
    description: "Overall band score: 7.5.",
    scores: [
      { skill: "Listening", score: "9.0" },
      { skill: "Reading", score: "9.0" },
      { skill: "Writing", score: "6.5" },
      { skill: "Speaking", score: "5.5" }
    ]
  },
  {
    id: "credential-fptu-ai-engineer",
    title: "AI Engineer Apprenticeship Certificate",
    issuer: "FPT University",
    year: "2023",
    description: "Certificate issued by FPT University for completing the AI Engineer apprenticeship at Gradients Technologies Joint Stock Company.",
    fileUrl: publicAsset("certificates/fpt-university-ai-engineer-apprenticeship-2023.pdf"),
    previewUrl: publicAsset("certificates/fpt-university-ai-engineer-apprenticeship-2023.jpg"),
    experienceId: "exp-gradients-ai-engineer"
  },
  {
    id: "credential-hugging-face-agents",
    title: "Hugging Face Agents Course",
    issuer: "Hugging Face",
    year: "Jun 2025",
    description: "Certificate of Excellence for completing the Hugging Face Agents Course.",
    fileUrl: publicAsset("certificates/techs/hugging-face-agents-course.pdf"),
    previewUrl: publicAsset("certificates/techs/hugging-face-agents-course.jpg")
  },
  {
    id: "credential-pytorch-basics",
    title: "The Pytorch basics you need to start your ML projects",
    issuer: "Coursera Project Network",
    year: "Mar 2023",
    description: "Project certificate for completing an online project on Coursera.",
    previewUrl: publicAsset("certificates/techs/the-pytorch-basics-you-need-to-start-your-ml-projects.jpg")
  },
  {
    id: "credential-certnexus-ceet",
    title: "CertNexus Certified Ethical Emerging Technologist",
    issuer: "CertNexus",
    year: "Feb 2023",
    description: "Coursera Professional Certificate in applied technology ethics, made up of 6 courses. It is separate from the CET-110 industry certification.",
    previewUrl: publicAsset("certificates/techs/certnexus-certified-ethical-emerging-technologist.jpg"),
    verifyUrl: "https://coursera.org/verify/professional-cert/W9VJAD5BB5X6",
    courses: [
      {
        title: "Promote the Ethical Use of Data-Driven Technologies",
        year: "Jan 2023",
        previewUrl: publicAsset("certificates/techs/promote-the-ethical-use-of-data-driven-technologies.jpg"),
        verifyUrl: "https://coursera.org/verify/ZPLCTYB42D3W"
      },
      {
        title: "Turn Ethical Frameworks into Actionable Steps",
        year: "Feb 2023",
        previewUrl: publicAsset("certificates/techs/turn-ethical-frameworks-into-actionable-steps.jpg"),
        verifyUrl: "https://coursera.org/verify/5U5ZKNVAF2CZ"
      },
      {
        title: "Detect and Mitigate Ethical Risks",
        year: "Feb 2023",
        previewUrl: publicAsset("certificates/techs/detect-and-mitigate-ethical-risks.jpg"),
        verifyUrl: "https://coursera.org/verify/PG7E7W8Q4VRD"
      },
      {
        title: "Communicate Effectively about Ethical Challenges in Data-Driven Technologies",
        year: "Feb 2023",
        previewUrl: publicAsset("certificates/techs/communicate-effectively-about-ethical-challenges-in-data-driven-technologies.jpg"),
        verifyUrl: "https://coursera.org/verify/KRYHMGLCQYNL"
      },
      {
        title: "Create and Lead an Ethical Data-Driven Organization",
        year: "Feb 2023",
        previewUrl: publicAsset("certificates/techs/create-and-lead-an-ethical-data-driven-organization.jpg"),
        verifyUrl: "https://coursera.org/verify/K9TLZUBFVMLN"
      },
      {
        title: "Preparing for Your CertNexus Certification Exam",
        year: "Feb 2023",
        previewUrl: publicAsset("certificates/techs/preparing-for-your-certnexus-certification-exam.jpg"),
        verifyUrl: "https://coursera.org/verify/VMW7S8H9NJZE"
      }
    ]
  },
  {
    id: "credential-ai-foundations",
    title: "AI Foundations for Everyone",
    issuer: "IBM Skills Network",
    year: "May 2022",
    description: "Coursera Specialization of 3 courses on AI concepts, applications, and building chatbots with IBM Watson.",
    previewUrl: publicAsset("certificates/techs/ai-foundations-for-everyone.jpg"),
    verifyUrl: "https://coursera.org/verify/specialization/4YZWLJGC7TV6",
    courses: [
      {
        title: "Introduction to Artificial Intelligence (AI)",
        year: "May 2022",
        previewUrl: publicAsset("certificates/techs/introduction-to-artificial-intelligence.jpg"),
        verifyUrl: "https://coursera.org/verify/BDHLRCBETCZX"
      },
      {
        title: "Getting Started with AI using IBM Watson",
        year: "May 2022",
        previewUrl: publicAsset("certificates/techs/getting-started-with-ai-using-ibm-watson.jpg")
      },
      {
        title: "Building AI Powered Chatbots Without Programming",
        year: "May 2022",
        previewUrl: publicAsset("certificates/techs/building-ai-powered-chatbots-without-programming.jpg"),
        verifyUrl: "https://coursera.org/verify/RS8GFLTGMKN4"
      }
    ]
  },
  {
    id: "credential-python-for-everybody",
    title: "Python for Everybody",
    issuer: "University of Michigan",
    year: "Mar 2022",
    description: "Coursera Specialization of 5 courses on Python programming, covering data structures, web data, databases, and data visualization.",
    previewUrl: publicAsset("certificates/techs/python-for-everybody.jpg"),
    verifyUrl: "https://coursera.org/verify/specialization/YYU7YRRKWNAU",
    courses: [
      {
        title: "Programming for Everybody (Getting Started with Python)",
        year: "May 2021",
        previewUrl: publicAsset("certificates/techs/programming-for-everybody-getting-started-with-python.jpg"),
        verifyUrl: "https://coursera.org/verify/XHGK2ER9A9HG"
      },
      {
        title: "Python Data Structures",
        year: "Jan 2022",
        previewUrl: publicAsset("certificates/techs/python-data-structures.jpg"),
        verifyUrl: "https://coursera.org/verify/LWN237GDHPTV"
      },
      {
        title: "Using Python to Access Web Data",
        year: "Feb 2022",
        previewUrl: publicAsset("certificates/techs/using-python-to-access-web-data.jpg"),
        verifyUrl: "https://coursera.org/verify/ZCDCR9QT44R7"
      },
      {
        title: "Using Databases with Python",
        year: "Mar 2022",
        previewUrl: publicAsset("certificates/techs/using-databases-with-python.jpg"),
        verifyUrl: "https://coursera.org/verify/Y5G5B7GKKJR6"
      },
      {
        title: "Capstone: Retrieving, Processing, and Visualizing Data with Python",
        year: "Feb 2022",
        previewUrl: publicAsset("certificates/techs/capstone-retrieving-processing-and-visualizing-data-with-python.jpg"),
        verifyUrl: "https://coursera.org/verify/LBX6PVGRRNME"
      }
    ]
  },
  {
    id: "credential-computer-communications",
    title: "Computer Communications",
    issuer: "University of Colorado System",
    year: "Oct 2021",
    description: "Coursera Specialization of 4 courses on network architectures, protocol design, and TCP/IP.",
    previewUrl: publicAsset("certificates/techs/computer-communications.jpg"),
    verifyUrl: "https://coursera.org/verify/specialization/78M235DEB3AN",
    courses: [
      {
        title: "Fundamentals of Network Communication",
        year: "Sep 2021",
        previewUrl: publicAsset("certificates/techs/fundamentals-of-network-communication.jpg"),
        verifyUrl: "https://coursera.org/verify/7XBEHB53RXQY"
      },
      {
        title: "Peer-to-Peer Protocols and Local Area Networks",
        year: "Oct 2021",
        previewUrl: publicAsset("certificates/techs/peer-to-peer-protocols-and-local-area-networks.jpg"),
        verifyUrl: "https://coursera.org/verify/8JSJ35HPWXEV"
      },
      {
        title: "Packet Switching Networks and Algorithms",
        year: "Oct 2021",
        previewUrl: publicAsset("certificates/techs/packet-switching-networks-and-algorithms.jpg"),
        verifyUrl: "https://coursera.org/verify/4HKCGLBTFPJ9"
      },
      {
        title: "TCP/IP and Advanced Topics",
        year: "Oct 2021",
        previewUrl: publicAsset("certificates/techs/tcp-ip-and-advanced-topics.jpg"),
        verifyUrl: "https://coursera.org/verify/SURQ2Z878ZK7"
      }
    ]
  },
  {
    id: "credential-web-design-for-everybody",
    title: "Web Design for Everybody: Basics of Web Development & Coding",
    issuer: "University of Michigan",
    year: "Aug 2021",
    description: "Coursera Specialization of 5 courses on HTML5, CSS3, JavaScript, and responsive, accessible web design.",
    previewUrl: publicAsset("certificates/techs/web-design-for-everybody-basics-of-web-development-and-coding.jpg"),
    verifyUrl: "https://coursera.org/verify/specialization/WUVJJFE3ZEPW",
    courses: [
      {
        title: "Introduction to HTML5",
        year: "Aug 2021",
        previewUrl: publicAsset("certificates/techs/introduction-to-html5.jpg"),
        verifyUrl: "https://coursera.org/verify/REVGF6P8BXJC"
      },
      {
        title: "Introduction to CSS3",
        year: "Aug 2021",
        previewUrl: publicAsset("certificates/techs/introduction-to-css3.jpg"),
        verifyUrl: "https://coursera.org/verify/3VMY6QULRVG4"
      },
      {
        title: "Interactivity with JavaScript",
        year: "Aug 2021",
        previewUrl: publicAsset("certificates/techs/interactivity-with-javascript.jpg"),
        verifyUrl: "https://coursera.org/verify/VN4XE6H3TS9S"
      },
      {
        title: "Advanced Styling with Responsive Design",
        year: "Aug 2021",
        previewUrl: publicAsset("certificates/techs/advanced-styling-with-responsive-design.jpg"),
        verifyUrl: "https://coursera.org/verify/VFJK8UYCTFZZ"
      },
      {
        title: "Web Design for Everybody Capstone",
        year: "Aug 2021",
        previewUrl: publicAsset("certificates/techs/web-design-for-everybody-capstone.jpg"),
        verifyUrl: "https://coursera.org/verify/R4V6D494MRML"
      }
    ]
  },
  {
    id: "credential-neural-networks",
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI",
    year: "Jun 2021",
    description: "Course certificate for completing an online course on Coursera.",
    previewUrl: publicAsset("certificates/techs/neural-networks-and-deep-learning.jpg"),
    verifyUrl: "https://coursera.org/verify/4GWNLR96MPZQ"
  },
  {
    id: "credential-academic-skills",
    title: "Academic Skills for University Success",
    issuer: "The University of Sydney",
    year: "Jun 2021",
    description: "Coursera Specialization of 5 courses on digital literacy, problem-solving, critical thinking, and communication for university study.",
    previewUrl: publicAsset("certificates/soft-skills/academic-skills-for-university-success.jpg"),
    verifyUrl: "https://coursera.org/verify/specialization/B6CV836C3Q9B",
    courses: [
      {
        title: "Information & Digital Literacy for University Success",
        year: "May 2021",
        previewUrl: publicAsset("certificates/soft-skills/information-and-digital-literacy-for-university-success.jpg"),
        verifyUrl: "https://coursera.org/verify/V69QZ8ACAVXW"
      },
      {
        title: "Problem-Solving Skills for University Success",
        year: "May 2021",
        previewUrl: publicAsset("certificates/soft-skills/problem-solving-skills-for-university-success.jpg"),
        verifyUrl: "https://coursera.org/verify/4YQ3GV78Y2M6"
      },
      {
        title: "Critical Thinking Skills for University Success",
        year: "Jun 2021",
        previewUrl: publicAsset("certificates/soft-skills/critical-thinking-skills-for-university-success.jpg"),
        verifyUrl: "https://coursera.org/verify/4J66LDQLUGHW"
      },
      {
        title: "Communication Skills for University Success",
        year: "Jun 2021",
        previewUrl: publicAsset("certificates/soft-skills/communication-skills-for-university-success.jpg"),
        verifyUrl: "https://coursera.org/verify/VS93CQDVCBAK"
      },
      {
        title: "Academic Skills for University Success: Capstone",
        year: "Jun 2021",
        previewUrl: publicAsset("certificates/soft-skills/academic-skills-for-university-success-capstone.jpg"),
        verifyUrl: "https://coursera.org/verify/7B3KN5A7ZYWB"
      }
    ]
  },
  {
    id: "credential-tensorflow",
    title: "Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning",
    issuer: "DeepLearning.AI",
    year: "Jun 2021",
    description: "Course certificate for completing an online course on Coursera.",
    previewUrl: publicAsset("certificates/techs/introduction-to-tensorflow-for-artificial-intelligence-machine-learning-and-deep-learning.jpg"),
    verifyUrl: "https://coursera.org/verify/N5VRTZ9CQNXG"
  },
  {
    id: "credential-machine-learning-python",
    title: "Machine Learning with Python",
    issuer: "IBM Skills Network",
    year: "Jun 2021",
    description: "Course certificate for completing an online course on Coursera.",
    previewUrl: publicAsset("certificates/techs/machine-learning-with-python.jpg"),
    verifyUrl: "https://coursera.org/verify/PLN5QAWJ4BU4"
  },
  {
    id: "credential-mathematics-ml",
    title: "Mathematics for Machine Learning",
    issuer: "Imperial College London",
    year: "May 2021",
    description: "Completed 2 Coursera courses, on linear algebra and multivariate calculus.",
    courses: [
      {
        title: "Mathematics for Machine Learning: Linear Algebra",
        year: "May 2021",
        previewUrl: publicAsset("certificates/techs/mathematics-for-machine-learning-linear-algebra.jpg"),
        verifyUrl: "https://coursera.org/verify/WP3L627RNYJX"
      },
      {
        title: "Mathematics for Machine Learning: Multivariate Calculus",
        year: "May 2021",
        previewUrl: publicAsset("certificates/techs/mathematics-for-machine-learning-multivariate-calculus.jpg"),
        verifyUrl: "https://coursera.org/verify/D7GX7J428FVH"
      }
    ]
  }
];

export const educationData = [
  {
    id: "edu-2",
    degree: "Combined Master's and PhD",
    institution: "Sungkyunkwan University",
    period: "Sep 2025 - Present",
    grade: "In progress",
    logo: publicAsset("skku-logo.png"),
    details: "Major: Integrative Biotechnology.",
    lab: labData.shortName,
    labUrl: labData.url
  },
  {
    id: "edu-1",
    degree: "Bachelor's degree",
    institution: "FPT University",
    period: "Sep 2020 - Sep 2024",
    grade: "Excellent",
    logo: publicAsset("fpt-university-logo.jpg"),
    details: "Major: Artificial Intelligence."
  }
];

export const awardsData = [
  {
    id: "award-fptu-valedictorian-engineering-technology-2024",
    title: "Valedictorian of the Engineering and Technology Batch 3",
    organization: "FPT University",
    year: "Nov 2024",
    description: "Honored as Valedictorian of the Engineering and Technology Batch 3, recognizing exceptional academic excellence and leadership.",
    imageUrl: publicAsset("awards/valedictorian-engineering-technology-batch-3-2024.jpg"),
    sourceUrl: "https://www.facebook.com/srofptuhcmc/posts/542707318585556/"
  },
  {
    id: "award-fptu-honorable-student-summer-2024",
    title: "Honorable Student of Semester, Summer 2024",
    organization: "FPT University",
    year: "Nov 2024",
    description: "Received a Certificate of Merit from FPT University as an Honorable Student of the Summer 2024 semester.",
    imageUrl: publicAsset("awards/fpt-university-honorable-student-summer-2024.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-honorable-student-summer-2024-large.jpg")
  },
  {
    id: "award-fptu-honorable-student-spring-2024",
    title: "Honorable Student of Semester, Spring 2024",
    organization: "FPT University",
    year: "Jun 2024",
    description: "Received a Certificate of Merit from FPT University as an Honorable Student of the Spring 2024 semester.",
    imageUrl: publicAsset("awards/fpt-university-honorable-student-spring-2024.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-honorable-student-spring-2024-large.jpg")
  },
  {
    id: "award-fptu-excellent-student-fall-2023",
    title: "Excellent Student of Semester, Fall 2023",
    organization: "FPT University",
    year: "Feb 2024",
    description: "Received a Certificate of Merit from FPT University as an Excellent Student of the Fall 2023 semester.",
    imageUrl: publicAsset("awards/fpt-university-excellent-student-fall-2023.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-excellent-student-fall-2023-large.jpg")
  },
  {
    id: "award-fptu-excellent-student-spring-2023",
    title: "Excellent Student of Semester, Spring 2023",
    organization: "FPT University",
    year: "Jun 2023",
    description: "Received a Certificate of Merit from FPT University as an Excellent Student of the Spring 2023 semester.",
    imageUrl: publicAsset("awards/fpt-university-excellent-student-spring-2023.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-excellent-student-spring-2023-large.jpg")
  },
  {
    id: "award-fptu-top-5-major-group-spring-2023",
    title: "Top 5 of Major Group, Spring 2023",
    organization: "FPT University",
    year: "2023",
    description: "Honored by FPT University as one of the top 5 students in the major group for the Spring 2023 semester.",
    imageUrl: publicAsset("awards/fpt-university-top-5-major-group-spring-2023.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-top-5-major-group-spring-2023-large.jpg")
  },
  {
    id: "award-fptu-excellent-student-summer-2022",
    title: "Excellent Student of Semester, Summer 2022",
    organization: "FPT University",
    year: "Nov 2022",
    description: "Received a Certificate of Merit from FPT University as an Excellent Student of the Summer 2022 semester.",
    imageUrl: publicAsset("awards/fpt-university-excellent-student-summer-2022.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-excellent-student-summer-2022-large.jpg")
  },
  {
    id: "award-fptu-top-5-major-group-summer-2022",
    title: "Top 5 of Major Group, Summer 2022",
    organization: "FPT University",
    year: "2022",
    description: "Honored at the FPT University Student Achievement Awards as one of the top 5 students in the major group for the Summer 2022 semester.",
    imageUrl: publicAsset("awards/fpt-university-top-5-major-group-summer-2022.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-top-5-major-group-summer-2022-large.jpg")
  },
  {
    id: "award-fptu-honorable-student-spring-2022",
    title: "Honorable Student of Semester, Spring 2022",
    organization: "FPT University",
    year: "Jul 2022",
    description: "Received a Certificate of Merit from FPT University as an Honorable Student of the Spring 2022 semester.",
    imageUrl: publicAsset("awards/fpt-university-honorable-student-spring-2022.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-honorable-student-spring-2022-large.jpg")
  },
  {
    id: "award-fptu-honorable-student-summer-2021",
    title: "Honorable Student of Semester, Summer 2021",
    organization: "FPT University",
    year: "Nov 2021",
    description: "Received a Certificate of Merit from FPT University as an Honorable Student of the Summer 2021 semester.",
    imageUrl: publicAsset("awards/fpt-university-honorable-student-summer-2021.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-honorable-student-summer-2021-large.jpg")
  },
  {
    id: "award-fptu-full-scholarship-2020",
    title: "Full Scholarship",
    organization: "FPT University",
    year: "2020",
    description: "Awarded a full scholarship worth 289,800,000 VND by FPT University, as a student at Tien Giang High School for the Gifted.",
    imageUrl: publicAsset("awards/fpt-university-full-scholarship-2020.jpg"),
    fullImageUrl: publicAsset("awards/fpt-university-full-scholarship-2020-large.jpg")
  },
  {
    id: "award-30-4-olympic-physics-silver-2019",
    title: "Silver Medal in Physics, 30/4 Olympic Competition 2019",
    organization: "Ho Chi Minh City Department of Education and Training",
    year: "Apr 2019",
    description: "Won a silver medal in Grade 11 Physics at the 25th Traditional 30/4 Olympic Competition (Kỳ thi Olympic truyền thống 30/4) in Ho Chi Minh City, as a student at Tien Giang High School for the Gifted.",
    imageUrl: publicAsset("awards/30-4-olympic-physics-silver-medal-2019.jpg"),
    fullImageUrl: publicAsset("awards/30-4-olympic-physics-silver-medal-2019-large.jpg")
  },
  {
    id: "award-southern-summer-camp-physics-bronze-2018",
    title: "Bronze Medal in Physics, 5th Southern Summer Camp",
    organization: "Kien Giang Department of Education and Training",
    year: "Jul 2018",
    description: "Won a bronze medal in Physics at the 5th Southern Summer Camp (Trại hè Phương Nam) in Kien Giang, as a student at Tien Giang High School for the Gifted.",
    imageUrl: publicAsset("awards/southern-summer-camp-physics-bronze-medal-2018.jpg"),
    fullImageUrl: publicAsset("awards/southern-summer-camp-physics-bronze-medal-2018-large.jpg")
  },
  {
    id: "award-30-4-olympic-physics-bronze-2018",
    title: "Bronze Medal in Physics, 30/4 Olympic Competition 2018",
    organization: "Le Hong Phong High School for the Gifted, Ho Chi Minh City",
    year: "Apr 2018",
    description: "Won a bronze medal in Physics at the 24th 30/4 Olympic Competition (Kỳ thi Olympic 30/4).",
    imageUrl: publicAsset("awards/30-4-olympic-physics-bronze-medal-2018.jpg"),
    fullImageUrl: publicAsset("awards/30-4-olympic-physics-bronze-medal-2018-large.jpg")
  }
];
