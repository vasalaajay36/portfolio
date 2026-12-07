/**
 * Vasala Ajay Portfolio — Central Profile Data Store
 * Single source of truth for resume, credentials, skills, projects, and profiles.
 */

// TODO: verify - Certifications credential URLs to be confirmed by user
export const CERTIFICATE_URLS = {
  pythonAi: "certificates/python-using-ai-workshop.pdf",
  hackerrank: "https://www.hackerrank.com/profile/ajayvasala01",
  javaProgramming: "certificates/java-programming-certificate.jpg",
  pythonFullStack: "certificates/eduskills-python-fullstack.pdf",
  nptelEntrepreneurship: "/certificates/nptel-entrepreneurship.pdf"
};

export const profileData = {
  name: "Vasala Ajay",
  eyebrow: "Hey, I'm",
  tagline: "B.Tech AI Scholar & Software Developer",
  location: "Hyderabad, India",

  metrics: {
    problemsSolved: "200+",
    cgpa: "8.56 / 10",
    productionSystems: "2+"
  },

  contact: {
    phone: "+91 7207323177",
    email: "vasalaajay36@gmail.com",
    linkedin: "https://www.linkedin.com/in/vasala-ajay",
    github: "https://github.com/vasalaajay36"
  },

  summary:
    "Building practical software solutions through Java full-stack development, Artificial Intelligence, and problem-solving. Currently pursuing B.Tech in Artificial Intelligence at Anurag University and the BS Degree in Data Science at IIT Madras.",

  aboutStatement:
    "Building practical software solutions through Java full-stack development, Artificial Intelligence, and problem-solving. Currently pursuing B.Tech in Artificial Intelligence at Anurag University and the BS Degree in Data Science at IIT Madras.",

  // TODO: verify - academic metrics: site previously stated 8.56 CGPA, resume indicates 8.63 CGPA.
  education: [
    {
      institution: "Anurag University",
      degree: "B.Tech in Artificial Intelligence",
      year: "Expected 2028 (3rd Year, 1st Sem)",
      // TODO: verify - CGPA confirmation: site currently displays 8.56 / 10, resume states 8.63 / 10
      cgpa: "8.56 / 10",
      cgpaResume: "8.63 / 10",
      details: "Specializing in Machine Learning, Deep Learning, and Autonomous Systems."
    },
    {
      institution: "IIT Madras",
      degree: "BS in Data Science and Applications",
      year: "Online, Ongoing",
      details: "Qualified via JEE Main entrance examination."
    },
    {
      institution: "Jawahar Navodaya Vidyalaya (JNV Adilabad)",
      degree: "Class XII (Senior Secondary) & Class X (Secondary)",
      year: "CBSE Board",
      details: "XII: 87% · X: 86.8% · NMMS National Scholar (2019–2020)."
    }
  ],

  achievements: [
    {
      id: "jee-iitm",
      badge: "National Qualification",
      title: "IIT Madras BS Qualification via JEE Main",
      desc: "Successfully qualified for the Indian Institute of Technology Madras BS in Data Science & Applications program via JEE Main."
    },
    {
      id: "nmms",
      badge: "Government Scholarship",
      title: "NMMS National Scholar (2019–2020)",
      desc: "Awarded the National Means-cum-Merit Scholarship (NMMS) for academic distinction and competitive problem-solving aptitude."
    }
  ],

  skills: {
    programming: ["Python", "C", "SQL"],
    toolsAndLibraries: ["NumPy", "Matplotlib", "Jupyter Notebook", "VS Code", "Git"],
    coreCS: ["Data Structures", "Algorithms", "Object-Oriented Programming (OOP)"],
    fullStack: ["Java", "Spring Boot", "React", "Node.js", "PostgreSQL", "REST APIs"]
  },

  certifications: [
    {
      id: "python-ai-workshop",
      title: "Python Using AI Workshop",
      issuer: "AI For Techies",
      year: "2026",
      verifyUrl: CERTIFICATE_URLS.pythonAi
    },
    {
      id: "hackerrank-problem-solving",
      title: "HackerRank Skill Certification (Problem Solving)",
      issuer: "HackerRank",
      year: "2024",
      verifyUrl: CERTIFICATE_URLS.hackerrank
    },
    {
      id: "mindluster-java",
      title: "Java Programming Easily",
      issuer: "MindLuster",
      year: "2026",
      verifyUrl: CERTIFICATE_URLS.javaProgramming
    },
    {
      id: "eduskills-python-fullstack",
      title: "Python Full Stack Internship",
      issuer: "EduSkills Academy",
      year: "2026",
      verifyUrl: CERTIFICATE_URLS.pythonFullStack
    },
    {
      id: "nptel-entrepreneurship",
      title: "Entrepreneurship",
      issuer: "NPTEL",
      category: "Entrepreneurship",
      verifyUrl: CERTIFICATE_URLS.nptelEntrepreneurship
    }
  ],

  languages: ["English", "Hindi", "Telugu"],
  availability: "Open to Internships (Remote / On-site in Hyderabad)",
  interests: ["Competitive Programming", "Artificial Intelligence", "Full-Stack Development"],

  codingProfiles: [
    {
      platform: "LeetCode",
      // TODO: verify - confirm handle format (ajay_vasala vs ajay_vasala_)
      handle: "ajay_vasala_",
      url: "https://leetcode.com/u/ajay_vasala_/",
      badge: "DSA & Problem Solving",
      icon: "leetcode"
    },
    {
      platform: "GitHub",
      handle: "vasalaajay36",
      url: "https://github.com/vasalaajay36",
      badge: "Open Source Repos",
      icon: "github"
    },
    {
      platform: "Codeforces",
      handle: "AjayVasala",
      url: "https://codeforces.com/profile/AjayVasala",
      badge: "Contest Rounds",
      icon: "codeforces"
    },
    {
      platform: "CodeChef",
      handle: "ajay_d18",
      url: "https://www.codechef.com/users/ajay_d18",
      badge: "Rated Starters",
      icon: "codechef"
    },
    {
      platform: "HackerRank",
      handle: "ajayvasala01",
      url: "https://www.hackerrank.com/ajayvasala01",
      badge: "Problem Solving Certified",
      icon: "hackerrank"
    },
    {
      platform: "GeeksforGeeks",
      handle: "vasalaas94a",
      url: "https://auth.geeksforgeeks.org/user/vasalaas94a/",
      badge: "Core CS & Algorithms",
      icon: "gfg"
    }
  ],

  projects: [
    {
      id: "cryptowallet",
      title: "CryptoWallet – Digital Wallet Management System",
      badge: "Live App · Vercel Deployed",
      year: "2026",
      desc: "A full-stack digital wallet application that allows users to register, manage their wallets, view transactions, and transfer funds between users.",
      tech: ["Java", "Spring Boot", "React.js", "PostgreSQL", "Vite"],
      image: "images/digital-wallet-dashboard.png",
      liveUrl: "https://crypto-wallet-ajay-6a97.vercel.app/",
      repoUrl: "https://github.com/vasalaajay36/digital-wallet-management-system"
    },
    {
      id: "studysync",
      title: "StudySync – Student Productivity Platform",
      badge: "Live App · Render Deployed",
      year: "2026",
      desc: "A student productivity platform to manage study sessions, subjects, tasks, and coding practice in one place.",
      tech: ["Java", "Spring Boot", "React.js", "PostgreSQL", "Docker"],
      image: "images/studysync-preview.png",
      liveUrl: "https://studysync-hmji.onrender.com",
      repoUrl: "https://github.com/vasalaajay36/studysync"
    }
  ],

  footer: "© 2026 Vasala Ajay · B.Tech AI, Anurag University · Hyderabad, India"
};

// Also expose as window.PROFILE_DATA for standard vanilla script tag consumption
if (typeof window !== "undefined") {
  window.PROFILE_DATA = profileData;
}
