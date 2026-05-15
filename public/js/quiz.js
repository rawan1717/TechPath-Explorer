class Question {
  constructor(id, text, options) {
    this.id = id;
    this.text = text;
    this.options = options;
  }
}

class Quiz {
  constructor(questions, careerPaths) {
    this.questions = questions;
    this.careerPaths = careerPaths;
    this.answers = [];
  }

  addAnswer(questionId, questionText, selectedOption) {
    const existingAnswerIndex = this.answers.findIndex(
      (answer) => answer.questionId === questionId
    );

    const answer = {
      questionId,
      question: questionText,
      selectedOption: selectedOption.text,
      tags: selectedOption.tags
    };

    if (existingAnswerIndex >= 0) {
      this.answers[existingAnswerIndex] = answer;
    } else {
      this.answers.push(answer);
    }
  }

  getProgress() {
    return Math.round((this.answers.length / this.questions.length) * 100);
  }

  calculateResult() {
    const scoreSummary = {};

    this.careerPaths.forEach((path) => {
      scoreSummary[path._id] = 0;

      const pathTags = path.quizTags || [];

      this.answers.forEach((answer) => {
        answer.tags.forEach((tag) => {
          if (pathTags.includes(tag)) {
            scoreSummary[path._id] += 1;
          }
        });
      });
    });

    const bestPathId = Object.keys(scoreSummary).reduce((bestId, currentId) => {
      return scoreSummary[currentId] > scoreSummary[bestId]
        ? currentId
        : bestId;
    });

    const recommendedPath = this.careerPaths.find(
      (path) => path._id === bestPathId
    );

    return new Result(recommendedPath, this.answers, scoreSummary);
  }
}

class Result {
  constructor(recommendedPath, answers, scoreSummary) {
    this.recommendedPath = recommendedPath;
    this.answers = answers;
    this.scoreSummary = scoreSummary;
    this.createdAt = new Date();
  }
}

const careerPathsData = document.getElementById("careerPathsData");

const paths = careerPathsData
  ? JSON.parse(careerPathsData.textContent)
  : [];

const questions = [
  new Question(1, "Which activity do you enjoy the most?", [
    {
      text: "Building websites and web apps",
      tags: ["web", "frontend", "backend", "javascript"]
    },
    {
      text: "Training smart systems and exploring AI ideas",
      tags: ["ai", "machine-learning", "automation", "problem-solving"]
    },
    {
      text: "Protecting systems and finding vulnerabilities",
      tags: ["security", "cybersecurity", "networking", "risk"]
    },
    {
      text: "Turning numbers and data into useful insights",
      tags: ["data", "analysis", "statistics", "visualization"]
    }
  ]),

  new Question(2, "What kind of projects do you prefer?", [
    {
      text: "Interactive websites and online platforms",
      tags: ["web", "frontend", "ui", "javascript"]
    },
    {
      text: "Dashboards, charts, and reports",
      tags: ["data", "analysis", "visualization", "business"]
    },
    {
      text: "Creative interfaces and user experiences",
      tags: ["ui", "ux", "design", "prototype"]
    },
    {
      text: "Cloud apps, servers, and scalable systems",
      tags: ["cloud", "servers", "deployment", "devops"]
    }
  ]),

  new Question(3, "Which environment do you prefer?", [
    {
      text: "Creative and visually oriented work",
      tags: ["ui", "ux", "design", "creativity"]
    },
    {
      text: "Technical and problem-solving work",
      tags: ["web", "ai", "problem-solving", "logic"]
    },
    {
      text: "Analytical and research-driven work",
      tags: ["data", "ai", "statistics", "research"]
    },
    {
      text: "High-security and risk-aware work",
      tags: ["security", "cybersecurity", "networking", "risk"]
    }
  ]),

  new Question(4, "What impact do you want to make?", [
    {
      text: "Make technology easier and more beautiful",
      tags: ["ui", "ux", "design", "accessibility"]
    },
    {
      text: "Automate tasks and build intelligent systems",
      tags: ["ai", "machine-learning", "automation", "data"]
    },
    {
      text: "Help organizations make better decisions",
      tags: ["data", "analysis", "business", "visualization"]
    },
    {
      text: "Build and manage reliable cloud solutions",
      tags: ["cloud", "servers", "deployment", "devops"]
    }
  ]),

  new Question(5, "Which tools sound most interesting to you?", [
    {
      text: "HTML, CSS, JavaScript, Node.js",
      tags: ["web", "frontend", "backend", "javascript"]
    },
    {
      text: "Python, machine learning libraries, AI tools",
      tags: ["ai", "machine-learning", "python", "data"]
    },
    {
      text: "Security tools, networks, and ethical hacking",
      tags: ["security", "cybersecurity", "networking", "risk"]
    },
    {
      text: "Figma, wireframes, and prototypes",
      tags: ["ui", "ux", "design", "prototype"]
    }
  ]),

  new Question(6, "What type of challenge sounds fun?", [
    {
      text: "Creating a website from idea to launch",
      tags: ["web", "frontend", "backend", "deployment"]
    },
    {
      text: "Finding patterns in real-world data",
      tags: ["data", "analysis", "statistics", "visualization"]
    },
    {
      text: "Designing a smooth app experience",
      tags: ["ui", "ux", "design", "creativity"]
    },
    {
      text: "Deploying and monitoring online services",
      tags: ["cloud", "servers", "deployment", "devops"]
    }
  ])
];

const quiz = new Quiz(questions, paths);

let latestResult = null;

const questionsContainer = document.getElementById("questionsContainer");
const quizForm = document.getElementById("quizForm");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const resultTitle = document.getElementById("resultTitle");
const resultDescription = document.getElementById("resultDescription");
const resultIcon = document.getElementById("resultIcon");
const strengthTags = document.getElementById("strengthTags");
const saveResultBtn = document.getElementById("saveResultBtn");
const explorePathBtn = document.getElementById("explorePathBtn");
const saveMessage = document.getElementById("saveMessage");
const resetBtn = document.getElementById("resetBtn");

function renderQuestions() {
  const grid = document.createElement("div");
  grid.className = "questions-grid";

  questions.forEach((question) => {
    const questionBox = document.createElement("div");
    questionBox.className = "question-box";

    questionBox.innerHTML = `
      <div class="question-title">
        <span class="question-number">${question.id}</span>
        <h3>${question.text}</h3>
      </div>
    `;

    question.options.forEach((option, optionIndex) => {
      const optionId = `q${question.id}-option${optionIndex}`;

      const label = document.createElement("label");
      label.className = "option-label";
      label.setAttribute("for", optionId);

      label.innerHTML = `
        <input
          type="radio"
          id="${optionId}"
          name="question-${question.id}"
          value="${optionIndex}"
        />
        <span>${option.text}</span>
      `;

      const input = label.querySelector("input");

      input.addEventListener("change", () => {
        const allLabels = questionBox.querySelectorAll(".option-label");
        allLabels.forEach((item) => item.classList.remove("selected"));

        label.classList.add("selected");

        quiz.addAnswer(question.id, question.text, option);
        updateProgress();
      });

      questionBox.appendChild(label);
    });

    grid.appendChild(questionBox);
  });

  questionsContainer.appendChild(grid);
}

function updateProgress() {
  const progress = quiz.getProgress();
  progressText.textContent = `${progress}%`;
  progressFill.style.width = `${progress}%`;
}

function getMatchedTags(pathTags, answers) {
  const answerTags = answers.flatMap((answer) => answer.tags);
  return [...new Set(answerTags.filter((tag) => pathTags.includes(tag)))];
}

function showResult(result) {
  if (!result.recommendedPath) {
    resultTitle.textContent = "No matching path found";
    resultDescription.textContent = "Please try different answers.";
    return;
  }

  const path = result.recommendedPath;

  resultTitle.textContent = path.title;
  resultDescription.textContent =
    path.shortDescription || "This path matches your interests and strengths.";

  resultIcon.innerHTML = `<i class="${path.icon || "fa-solid fa-route"}"></i>`;

  strengthTags.innerHTML = "";

  const matchedTags = getMatchedTags(path.quizTags || [], result.answers);

  matchedTags.slice(0, 4).forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    strengthTags.appendChild(span);
  });

  saveResultBtn.disabled = false;
  explorePathBtn.classList.remove("disabled");
  explorePathBtn.href = `/paths/${path._id}`;

  saveMessage.textContent = "";
  saveMessage.className = "save-message";
}

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (quiz.answers.length < quiz.questions.length) {
    alert("Please answer all questions before viewing your result.");
    return;
  }

  latestResult = quiz.calculateResult();
  showResult(latestResult);
});

saveResultBtn.addEventListener("click", async () => {
  if (!latestResult || !latestResult.recommendedPath) {
    return;
  }

  try {
    saveResultBtn.disabled = true;
    saveResultBtn.textContent = "Saving...";

    const response = await fetch("/api/quiz/result", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        recommendedPath: latestResult.recommendedPath._id,
        recommendedPathTitle: latestResult.recommendedPath.title,
        answers: latestResult.answers,
        scoreSummary: latestResult.scoreSummary
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Save failed");
    }

    saveMessage.textContent = "Result saved successfully!";
    saveMessage.className = "save-message success";
  } catch (error) {
    saveMessage.textContent = "Could not save result. Try again.";
    saveMessage.className = "save-message error";
    saveResultBtn.disabled = false;
  } finally {
    saveResultBtn.textContent = "Save Result";
  }
});

resetBtn.addEventListener("click", () => {
  quiz.answers = [];
  latestResult = null;

  quizForm.reset();

  document.querySelectorAll(".option-label").forEach((label) => {
    label.classList.remove("selected");
  });

  updateProgress();

  resultIcon.innerHTML = `<i class="fa-solid fa-route"></i>`;
  resultTitle.textContent = "Take the quiz first";
  resultDescription.textContent =
    "Your recommended career path will appear here after answering all questions.";

  strengthTags.innerHTML = "";
  saveResultBtn.disabled = true;
  explorePathBtn.classList.add("disabled");
  explorePathBtn.href = "#";
  saveMessage.textContent = "";
  saveMessage.className = "save-message";
});

renderQuestions();
updateProgress();