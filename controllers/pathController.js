const CareerPath = require("../models/CareerPath");
const Favorite = require("../models/Favorite");

const seedDefaultPaths = async () => {
  const count = await CareerPath.countDocuments();

  if (count > 0) {
    return;
  }

  const defaultPaths = [
    {
      title: "Web Development",
      category: "Development",
      shortDescription: "Build websites and web applications.",
      description:
        "Web Development focuses on creating websites and web applications using frontend and backend technologies. It includes designing user interfaces, building server-side logic, and connecting applications to databases.",
      skills: ["HTML", "CSS", "JavaScript", "Node.js", "Databases"],
      tools: ["VS Code", "GitHub", "Node.js", "MongoDB"],
      projects: ["Portfolio Website", "Blog App", "Task Manager"],
      difficulty: "Beginner Friendly",
      icon: "fa-solid fa-code",
      colorClass: "blue",
      quizTags: ["coding", "web", "frontend", "backend"]
    },
    {
      title: "Artificial Intelligence",
      category: "AI",
      shortDescription: "Create smart systems that learn from data.",
      description:
        "Artificial Intelligence focuses on building systems that can learn, predict, and make decisions using data. It includes machine learning, natural language processing, and computer vision.",
      skills: ["Python", "Machine Learning", "Data Handling", "Algorithms"],
      tools: ["Python", "Jupyter Notebook", "TensorFlow", "Scikit-learn"],
      projects: ["Chatbot", "Image Classifier", "Recommendation System"],
      difficulty: "Intermediate",
      icon: "fa-solid fa-brain",
      colorClass: "purple",
      quizTags: ["ai", "data", "logic", "machine learning"]
    },
    {
      title: "Cybersecurity",
      category: "Security",
      shortDescription: "Protect systems, networks, and data.",
      description:
        "Cybersecurity focuses on protecting computers, networks, and data from attacks. It includes ethical hacking, network security, and security awareness.",
      skills: ["Networking", "Linux", "Security Basics", "Problem Solving"],
      tools: ["Wireshark", "Kali Linux", "Nmap", "Burp Suite"],
      projects: ["Password Strength Checker", "Network Scanner", "Security Awareness Website"],
      difficulty: "Intermediate",
      icon: "fa-solid fa-shield-halved",
      colorClass: "red",
      quizTags: ["security", "network", "protection", "analysis"]
    },
    {
      title: "Data Analysis",
      category: "Data",
      shortDescription: "Analyze data and turn it into insights.",
      description:
        "Data Analysis focuses on collecting, cleaning, and analyzing data to help people make better decisions. It includes statistics, visualization, and reporting.",
      skills: ["Excel", "Python", "Statistics", "Data Visualization"],
      tools: ["Excel", "Power BI", "Python", "Pandas"],
      projects: ["Sales Dashboard", "Survey Analysis", "Student Performance Report"],
      difficulty: "Beginner Friendly",
      icon: "fa-solid fa-chart-line",
      colorClass: "green",
      quizTags: ["data", "analysis", "numbers", "charts"]
    },
    {
      title: "UI/UX Design",
      category: "Design",
      shortDescription: "Design simple and user-friendly digital experiences.",
      description:
        "UI/UX Design focuses on creating interfaces that are easy to use and visually clear. It includes user research, wireframes, prototypes, and usability testing.",
      skills: ["Design Thinking", "Wireframing", "Prototyping", "User Research"],
      tools: ["Figma", "Canva", "Adobe XD"],
      projects: ["Mobile App Prototype", "Website Redesign", "User Journey Map"],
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

const getExplorePage = async (req, res) => {
  try {
    await seedDefaultPaths();

    const paths = await CareerPath.find().sort({ title: 1 });

    let savedPathIds = [];

    if (req.session.userId) {
      const favorites = await Favorite.find({
        userId: req.session.userId
      });

      savedPathIds = favorites.map((favorite) => favorite.pathId.toString());
    }

    res.render("explore", {
      pageTitle: "Explore Tech Paths",
      paths,
      savedPathIds
    });

  } catch (error) {
    res.status(500).send("Failed to load explore page.");
  }
};

const getPathDetailsPage = async (req, res) => {
  try {
    const path = await CareerPath.findById(req.params.id);

    if (!path) {
      return res.status(404).send("Career path not found.");
    }

    let isFavorite = false;

    if (req.session.userId) {
      const favorite = await Favorite.findOne({
        pathId: path._id,
        userId: req.session.userId
      });

      if (favorite) {
        isFavorite = true;
      }
    }

    res.render("path-details", {
      pageTitle: path.title,
      path,
      isFavorite
    });

  } catch (error) {
    res.status(500).send("Failed to load career path details.");
  }
};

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