const resumeData = {
  name: "Nuli Lokesh",
  title: "AI & Full-Stack Developer",
  phone: "+91-6304670306",
  email: "lokeshnuli16@gmail.com",
  linkedin: "https://www.linkedin.com/in/nuli-lokesh-nuli/",
  github: "https://github.com/LOKii1612",

  education: [
    {
      school: "Vellore Institute of Technology",
      degree: "B.Tech in Computer Science",
      gpa: "8.52 / 10.00",
      timeline: "Expected June 2025",
      location: "Vellore, Tamil Nadu",
    },
    {
      school: "Narayana Junior College",
      degree: "12th Standard",
      gpa: "93%",
      timeline: "2019 – 2021",
      location: "Hyderabad, Telangana",
    },
    {
      school: "BVBPS",
      degree: "10th Standard",
      gpa: "90%",
      timeline: "May 2019",
      location: "Hyderabad, Telangana",
    },
  ],

  skills: {
    languages: ["Java", "Python", "JavaScript"],
    frameworks: ["React.js", "Node.js", "Express", "Flask", "Bootstrap", "Docker"],
    devops: ["GitHub Actions", "CI/CD", "Render Deployments", "Containerization"],
    aitools: ["LangChain", "LangGraph", "RAG (Retrieval-Augmented Generation)", "LLMs (GPT, Gemini)", "FastAPI", "n8n"],
    aiplatforms: ["Hugging Face & Sentence Transformers", "Vector Databases (FAISS, Chroma)", "OpenAI & Gemini API"],
    db: ["MySQL", "PostgreSQL", "MongoDB"],
    soft: [
      "Effective Communication",
      "Team Collaboration",
      "Problem Solving",
      "Adaptability",
    ],
  },

  projects: [
    {
      name: "Rail-India",
      stack: "ReactJS, Node.js, Express, Bootstrap, PostgreSQL",
      bullets: [
        "Built a railway management system with real-time train info, availability, booking, routes.",
        "Used REST APIs for user queries, responsive UI with Bootstrap.",
        "Frontend on Netlify, backend on Vercel for smooth client-server flow.",
      ],
      repo: "https://github.com/LOKii1612/Rail_India",
    },
    {
      name: "Disease Detection (ML / Deep Learning)",
      stack: "Python, Flask, ML/DL, HTML/CSS",
      bullets: [
        "Web-based health analysis with disease prediction from medical parameters & imaging.",
        "Handles large datasets and multiple concurrent users for healthcare workflows.",
      ],
      repo: "https://github.com/LOKii1612/Disease_Prediction",
    },
    // {
    //   name: "Crypto dApp with Merkle Proofs",
    //   stack: "React (Vite), Node.js/Express, PostgreSQL, Solidity, Ethers/Web3",
    //   bullets: [
    //     "Secure ETH transfer dApp using MetaMask and smart contracts.",
    //     "Merkle-tree verification of transaction inclusion.",
    //     "JWT auth, Alchemy infra, env-driven config, health check.",
    //   ],
    //   repo: "https://github.com/LOKii1612/Crypto_Transaction",
    // },
    {
      name: "HR-BOT AI-Powered HR Assistant",
      stack: "FastAPI, Gemini, Sentence Transformers, FAISS, React+Vite",
      bullets: [
        "AI-powered HR assistant with FastAPI backend, Google Gemini integration for responses.",
        "FAISS vector search for semantic document retrieval, modular architecture with secure config.",
        "React + Vite frontend with interactive chat interface for automated HR query handling.",
      ],
      repo: "https://github.com/LOKii1612/HR--Bot",
    },
  ],

  experience: [
    {
      company: "Cognizant Technology Solutions",
      role: "Programmer Analyst Trainee",
      timeline: "June 2025 – Present",
      location: "Hyderabad, Telangana",
      bullets: [
        "Working on automation and GenAI-based full-stack projects using ReactJS, Node.js, and FastAPI, developing intelligent tools and scalable web solutions aligned with enterprise use cases.",
        "Notice Period: 1 week"
      ],
    },
    {
      company: "Enut Technologies",
      role: "Web Intern",
      timeline: "Sep 2023 – Dec 2023",
      location: "Hyderabad, Telangana",
      bullets: [
        "Built and deployed full-stack modules with modular design and API performance tuning.",
        "Integrated REST APIs and debugged async traffic issues.",
      ],
    },
    
  ],

  extras: [
    "AWS Certified Cloud Practitioner",
    "HR-Head: Nutrition Club, VIT (Jan 2024 – Dec 2024)",
  ],
};

export default resumeData;
