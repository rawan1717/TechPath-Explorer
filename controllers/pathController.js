const CareerPath = require("../models/CareerPath");

// This function adds the default career paths to MongoDB only if the collection is empty.
const seedDefaultPaths = async () => {
  const count = await CareerPath.countDocuments();

  if (count > 0) {
    return;
  }

  const defaultPaths = [
    {
      title: "Web Development",
      category: "Development",
      shortDescription: "Build websites and interactive web applications.",
      description:
        "Web Development focuses on creating websites and web applications using frontend and backend technologies. It includes designing pages, handling user interaction, connecting to databases, and building APIs.",
      skills: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
      tools: ["VS Code", "GitHub", "Chrome DevTools", "Postman"],
      projects: ["Portfolio Website", "To-do List App", "Blog Website"],
      difficulty: "Beginner Friendly",
      icon: "fa-solid fa-code",
      colorClass: "blue",
      quizTags: ["web", "frontend", "backend", "interaction"]
    },
    {
      title: "Artificial Intelligence",
      category: "AI & Data",
      shortDescription: "Create smart systems that learn from data.",
      description:
        "Artificial Intelligence focuses on building systems that can learn, predict, and make decisions using data. It includes machine learning, computer vision, natural language processing, and intelligent applications.",
      skills: ["Python", "Machine Learning Basics", "Data Preprocessing", "Model Evaluation"],
      tools: ["Python", "Jupyter Notebook", "Google Colab", "Scikit-learn"],
      projects: ["Image Classifier", "Simple Chatbot", "Prediction Model"],
      difficulty: "Intermediate",
      icon: "fa-solid fa-brain",
      colorClass: "purple",
      quizTags: ["ai", "machine learning", "prediction", "automation"]
    },
    {
      title: "Cybersecurity",
      category: "Security",
      shortDescription: "Protect systems, networks, and data from threats.",
      description:
        "Cybersecurity focuses on protecting digital systems from attacks and unauthorized access. It involves understanding vulnerabilities, securing networks, analyzing risks, and applying protection techniques.",
      skills: ["Networking Basics", "Security Concepts", "Linux Basics", "Risk Analysis"],
      tools: ["Wireshark", "Kali Linux", "Nmap", "Burp Suite"],
      projects: ["Password Strength Checker", "Security Awareness Website", "Basic Network Scanner"],
      difficulty: "Intermediate",
      icon: "fa-solid fa-shield-halved",
      colorClass: "green",
      quizTags: ["security", "protection", "networks", "risk"]
    },
    {
      title: "Data Analysis",
      category: "AI & Data",
      shortDescription: "Turn raw data into useful insights and reports.",
      description:
        "Data Analysis focuses on collecting, cleaning, analyzing, and visualizing data to support decision-making. It helps users understand patterns, trends, and results from data.",
      skills: ["Excel", "SQL", "Python", "Data Visualization", "Basic Statistics"],
      tools: ["Excel", "Power BI", "Python", "Pandas"],
      projects: ["Sales Dashboard", "Student Performance Analysis", "Survey Results Report"],
      difficulty: "Beginner Friendly",
      icon: "fa-solid fa-chart-column",
      colorClass: "orange",
      quizTags: ["data", "charts", "reports", "statistics"]
    },
    {
      title: "UI/UX Design",
      category: "Design",
      shortDescription: "Design beautiful and user-friendly digital experiences.",
      description:
        "UI/UX Design focuses on creating interfaces that are clear, attractive, and easy to use. It combines visual design, user needs, wireframes, prototypes, and usability testing.",
      skills: ["Wireframing", "User Research", "Prototyping", "Visual Design"],
      tools: ["Figma", "Canva", "Adobe XD", "Miro"],
      projects: ["Mobile App Prototype", "Website Redesign", "User Flow Diagram"],
      difficulty: "Beginner Friendly",
      icon: "fa-solid fa-pen-nib",
      colorClass: "pink",
      quizTags: ["design", "creativity", "prototype", "visuals"]
    },
    {
      title: "Cloud Computing",
      category: "Infrastructure",
      shortDescription: "Deploy and manage applications using cloud services.",
      description:
        "Cloud Computing focuses on running applications, storing data, and managing services through online cloud platforms. It helps applications become scalable, accessible, and easier to deploy.",
      skills: ["Cloud Basics", "Deployment", "APIs", "Databases", "Server Management"],
      tools: ["AWS", "Microsoft Azure", "Google Cloud", "Docker"],
      projects: ["Deploy a Web App", "Cloud Database Setup", "File Storage App"],
      difficulty: "Intermediate",
      icon: "fa-solid fa-cloud",
      colorClass: "cyan",
      quizTags: ["cloud", "deployment", "servers", "infrastructure"]
    }
  ];

  await CareerPath.insertMany(defaultPaths);
};

// Render the Explore page with all career paths.
const getExplorePage = async (req, res) => {
  try {
    await seedDefaultPaths();

    const paths = await CareerPath.find().sort({ title: 1 });

    res.render("explore", {
      pageTitle: "Explore Tech Paths",
      paths
    });
  } catch (error) {
    res.status(500).send("Failed to load explore page.");
  }
};

// Render the details page for one career path.
const getPathDetailsPage = async (req, res) => {
  try {
    const path = await CareerPath.findById(req.params.id);

    if (!path) {
      return res.status(404).send("Career path not found.");
    }

    res.render("path-details", {
      pageTitle: path.title,
      path
    });
  } catch (error) {
    res.status(500).send("Failed to load career path details.");
  }
};

// API: Get all career paths as JSON.
const getAllPaths = async (req, res) => {
  try {
    await seedDefaultPaths();

    const paths = await CareerPath.find().sort({ title: 1 });

    res.status(200).json(paths);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get career paths",
      error: error.message
    });
  }
};

// API: Get one career path by ID as JSON.
const getPathById = async (req, res) => {
  try {
    const path = await CareerPath.findById(req.params.id);

    if (!path) {
      return res.status(404).json({
        message: "Career path not found"
      });
    }

    res.status(200).json(path);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get career path details",
      error: error.message
    });
  }
};

module.exports = {
  getExplorePage,
  getPathDetailsPage,
  getAllPaths,
  getPathById
};