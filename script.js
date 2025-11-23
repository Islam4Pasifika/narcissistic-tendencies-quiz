// Quiz Data - Separated for easy management
const QUIZ_DATA = {
  questions: [
    {
      text: "When you walk into a room, how do you feel?",
      options: [
        {
          label: "🅐",
          text: "Confident — I expect people to notice me.",
          points: 3,
        },
        {
          label: "🅑",
          text: "Relaxed — I notice people but don't need attention.",
          points: 2,
        },
        { label: "🅒", text: "Slightly self-conscious.", points: 1 },
        {
          label: "🅓",
          text: "Uncomfortable — I'd rather stay quiet.",
          points: 0,
        },
      ],
    },
    {
      text: "How often do you fantasize about success, power, beauty, or ideal love?",
      options: [
        { label: "🅐", text: "Very often — it drives me.", points: 3 },
        {
          label: "🅑",
          text: "Sometimes — when I imagine the future.",
          points: 2,
        },
        { label: "🅒", text: "Occasionally — mostly grounded.", points: 1 },
        { label: "🅓", text: "Rarely.", points: 0 },
      ],
    },
    {
      text: "When someone compliments you, how do you feel?",
      options: [
        { label: "🅐", text: "Proud — I think they're right.", points: 3 },
        { label: "🅑", text: "Good — but I stay humble.", points: 2 },
        { label: "🅒", text: "A little embarrassed.", points: 1 },
        { label: "🅓", text: "Indifferent.", points: 0 },
      ],
    },
    {
      text: "If someone criticizes you, what's your response?",
      options: [
        { label: "🅐", text: "Defensive — they don't get me.", points: 3 },
        { label: "🅑", text: "Consider it carefully.", points: 2 },
        { label: "🅒", text: "Feel hurt and withdraw.", points: 1 },
        { label: "🅓", text: "Accept and improve.", points: 0 },
      ],
    },
    {
      text: "How do you handle being ignored?",
      options: [
        { label: "🅐", text: "I feel slighted and seek attention.", points: 3 },
        { label: "🅑", text: "I try to re-engage subtly.", points: 2 },
        { label: "🅒", text: "I don't mind.", points: 1 },
        { label: "🅓", text: "I'm fine staying unnoticed.", points: 0 },
      ],
    },
    {
      text: "Do you believe you deserve more than others?",
      options: [
        { label: "🅐", text: "Yes — I'm special.", points: 3 },
        { label: "🅑", text: "Sometimes, if I've earned it.", points: 2 },
        { label: "🅒", text: "Not really.", points: 1 },
        { label: "🅓", text: "No — equality is key.", points: 0 },
      ],
    },
    {
      text: "How important is power or leadership to you?",
      options: [
        { label: "🅐", text: "Very — I like being in charge.", points: 3 },
        { label: "🅑", text: "Somewhat.", points: 2 },
        { label: "🅒", text: "Occasionally.", points: 1 },
        { label: "🅓", text: "Not at all.", points: 0 },
      ],
    },
    {
      text: "How do you feel about influencing others?",
      options: [
        { label: "🅐", text: "I enjoy persuading people.", points: 3 },
        { label: "🅑", text: "Only when necessary.", points: 2 },
        { label: "🅒", text: "Rarely.", points: 1 },
        { label: "🅓", text: "Never.", points: 0 },
      ],
    },
    {
      text: "Do you enjoy being admired?",
      options: [
        { label: "🅐", text: "Yes — I crave it.", points: 3 },
        { label: "🅑", text: "Sometimes.", points: 2 },
        { label: "🅒", text: "Not really.", points: 1 },
        { label: "🅓", text: "No.", points: 0 },
      ],
    },
    {
      text: "How do you rate your abilities compared to others?",
      options: [
        { label: "🅐", text: "Better than most.", points: 3 },
        { label: "🅑", text: "Confident in some areas.", points: 2 },
        { label: "🅒", text: "Average.", points: 1 },
        { label: "🅓", text: "Balanced — strengths & limits.", points: 0 },
      ],
    },
    {
      text: "How much do you want credit for your work?",
      options: [
        { label: "🅐", text: "A lot — I deserve recognition.", points: 3 },
        { label: "🅑", text: "Some.", points: 2 },
        { label: "🅒", text: "A little.", points: 1 },
        { label: "🅓", text: "Doesn't matter.", points: 0 },
      ],
    },
    {
      text: "How often do you feel envious?",
      options: [
        { label: "🅐", text: "Frequently.", points: 3 },
        { label: "🅑", text: "Sometimes.", points: 2 },
        { label: "🅒", text: "Rarely.", points: 1 },
        { label: "🅓", text: "Almost never.", points: 0 },
      ],
    },
    {
      text: "Do rules apply differently to you?",
      options: [
        { label: "🅐", text: "Yes — I'm exceptional.", points: 3 },
        { label: "🅑", text: "Occasionally.", points: 2 },
        { label: "🅒", text: "Only a bit.", points: 1 },
        { label: "🅓", text: "No.", points: 0 },
      ],
    },
    {
      text: "When someone asks for help, how do you feel?",
      options: [
        { label: "🅐", text: "Powerful — I like being needed.", points: 3 },
        { label: "🅑", text: "Helpful but cautious.", points: 2 },
        { label: "🅒", text: "Neutral.", points: 1 },
        { label: "🅓", text: "Reluctant.", points: 0 },
      ],
    },
    {
      text: "Do you exaggerate your achievements?",
      options: [
        { label: "🅐", text: "Often.", points: 3 },
        { label: "🅑", text: "Sometimes.", points: 2 },
        { label: "🅒", text: "Rarely.", points: 1 },
        { label: "🅓", text: "Never.", points: 0 },
      ],
    },
    {
      text: "Do you watch how impressed people are by you?",
      options: [
        { label: "🅐", text: "Always.", points: 3 },
        { label: "🅑", text: "Sometimes.", points: 2 },
        { label: "🅒", text: "Rarely.", points: 1 },
        { label: "🅓", text: "Never.", points: 0 },
      ],
    },
    {
      text: "When someone else succeeds, you feel—",
      options: [
        { label: "🅐", text: "Annoyed.", points: 3 },
        { label: "🅑", text: "Motivated to compete.", points: 2 },
        { label: "🅒", text: "Inspired.", points: 1 },
        { label: "🅓", text: "Neutral.", points: 0 },
      ],
    },
    {
      text: "How do you handle others' emotions?",
      options: [
        { label: "🅐", text: "I use empathy strategically.", points: 3 },
        { label: "🅑", text: "Supportive but distant.", points: 2 },
        { label: "🅒", text: "I care but struggle.", points: 1 },
        { label: "🅓", text: "Calmly empathic.", points: 0 },
      ],
    },
    {
      text: "Should others admire you by default?",
      options: [
        { label: "🅐", text: "Yes — I'm unique.", points: 3 },
        { label: "🅑", text: "Sometimes.", points: 2 },
        { label: "🅒", text: "Rarely.", points: 1 },
        { label: "🅓", text: "No.", points: 0 },
      ],
    },
    {
      text: "How much attention do you crave?",
      options: [
        { label: "🅐", text: "Constantly.", points: 3 },
        { label: "🅑", text: "Often.", points: 2 },
        { label: "🅒", text: "Sometimes.", points: 1 },
        { label: "🅓", text: "Hardly ever.", points: 0 },
      ],
    },
  ],
  scoring: [
    {
      min: 0,
      max: 15,
      level: "🖤 Low Narcissistic Traits",
      interpretation:
        "Empathic, grounded, humble — low external validation needs.",
    },
    {
      min: 16,
      max: 30,
      level: "❤️ Balanced Traits",
      interpretation:
        "Healthy confidence, sometimes expressive — typical personality balance.",
    },
    {
      min: 31,
      max: 45,
      level: "🔥 High Narcissistic Traits",
      interpretation:
        "Assertive, bold, attention-seeking — may clash in relationships.",
    },
    {
      min: 46,
      max: 60,
      level: "💀 Extreme / Grandiose Narcissism",
      interpretation:
        "Seeks admiration, entitled, strong grandiosity — traits linked to DSM-5 narcissistic profile.",
    },
  ],
};

// Quiz State
const quizState = {
  answers: {},
  currentQuestion: 0,
  totalQuestions: QUIZ_DATA.questions.length,
};

// Close splash screen and start quiz
function closeSplash() {
  const splashScreen = document.getElementById("splashScreen");
  const container = document.querySelector(".container");
  
  splashScreen.classList.add("hidden");
  container.style.display = "block";
  document.body.classList.remove("splash-open");
  
  // Start the quiz automatically
  startQuiz();
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  // Hide main container initially
  const container = document.querySelector(".container");
  if (container) {
    container.style.display = "none";
  }

  // Add class to body to prevent scrolling when splash is open
  document.body.classList.add("splash-open");
});

// Initialize Quiz
function startQuiz() {
  // Reset to first question
  quizState.currentQuestion = 0;
  
  document.getElementById("progressContainer").classList.add("active");
  document.getElementById("quizContainer").classList.add("active");
  document.getElementById("submitBtn").style.display = "block";

  renderQuestions();
  updateProgress();
}

// Render current question only
function renderQuestions() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";

  const index = quizState.currentQuestion;
  const question = QUIZ_DATA.questions[index];
  
  const questionDiv = document.createElement("div");
  questionDiv.className = "question";
  questionDiv.id = `question-${index}`;

  const isAnswered = quizState.answers[index] !== undefined;
  const statusClass = isAnswered ? "answered" : "";

  questionDiv.innerHTML = `
    <div class="question-number">
      Question ${index + 1} of ${quizState.totalQuestions}
      <span class="question-status ${statusClass}" id="status-${index}">
        ${isAnswered ? "✓ Answered" : ""}
      </span>
    </div>
    <div class="question-text">${question.text}</div>
    <div class="options">
      ${question.options
        .map((option, optIndex) => {
          const isSelected = quizState.answers[index] === option.points;
          return `
            <div class="option ${isSelected ? "selected" : ""}" 
                 onclick="selectOption(${index}, ${optIndex})" 
                 id="q${index}_opt${optIndex}">
              <span class="option-label">${optIndex + 1}</span>
              <span class="option-text">${option.text}</span>
            </div>
          `;
        })
        .join("")}
    </div>
    <div class="question-navigation">
      <button class="nav-btn prev-btn" onclick="previousQuestion()" ${index === 0 ? 'disabled' : ''}>
        ← Previous
      </button>
      <button class="nav-btn next-btn" onclick="nextQuestion()" ${index === quizState.totalQuestions - 1 ? 'disabled' : ''}>
        Next →
      </button>
    </div>
  `;

  if (isAnswered) {
    questionDiv.classList.add("answered");
  }

  container.appendChild(questionDiv);
  updateSubmitButton();
}

// Navigate to specific question
function navigateToQuestion(index) {
  quizState.currentQuestion = index;
  renderQuestions();
  updateProgress();
  
  // Scroll to top of question
  const container = document.getElementById("quizContainer");
  if (container) {
    container.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Navigate to previous question
function previousQuestion() {
  if (quizState.currentQuestion > 0) {
    quizState.currentQuestion--;
    navigateToQuestion(quizState.currentQuestion);
  }
}

// Navigate to next question
function nextQuestion() {
  if (quizState.currentQuestion < quizState.totalQuestions - 1) {
    quizState.currentQuestion++;
    navigateToQuestion(quizState.currentQuestion);
  }
}

// Select an option
function selectOption(questionIndex, optionIndex) {
  const question = QUIZ_DATA.questions[questionIndex];
  const selectedOption = question.options[optionIndex];

  // Remove previous selection for this question
  const questionDiv = document.getElementById(`question-${questionIndex}`);
  questionDiv.querySelectorAll(".option").forEach((opt) => {
    opt.classList.remove("selected");
  });

  // Mark new selection
  const selectedElement = document.getElementById(
    `q${questionIndex}_opt${optionIndex}`
  );
  selectedElement.classList.add("selected");

  // Store answer
  quizState.answers[questionIndex] = selectedOption.points;

  // Update question status
  const statusElement = document.getElementById(`status-${questionIndex}`);
  if (statusElement) {
    statusElement.textContent = "✓ Answered";
    statusElement.classList.add("answered");
  }

  questionDiv.classList.add("answered");

  // Re-render to update the question display
  renderQuestions();
  updateProgress();
  updateSubmitButton();
}

// Update progress bar and text
function updateProgress() {
  const answeredCount = Object.keys(quizState.answers).length;
  const percentage = Math.round(
    (answeredCount / quizState.totalQuestions) * 100
  );

  document.getElementById(
    "progressText"
  ).textContent = `Question ${answeredCount} of ${quizState.totalQuestions} answered`;
  document.getElementById(
    "progressPercentage"
  ).textContent = `${percentage}% Complete`;
  document.getElementById("progressBar").style.width = `${percentage}%`;
}

// Update submit button state
function updateSubmitButton() {
  const allAnswered =
    Object.keys(quizState.answers).length === quizState.totalQuestions;
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = !allAnswered;

  if (allAnswered) {
    submitBtn.textContent = "🎯 Submit & See Results";
  } else {
    const remaining =
      quizState.totalQuestions - Object.keys(quizState.answers).length;
    submitBtn.textContent = `Submit (${remaining} remaining)`;
  }
}

// Calculate and display score
function calculateScore() {
  const totalScore = Object.values(quizState.answers).reduce(
    (sum, points) => sum + points,
    0
  );

  // Find matching score range
  const result =
    QUIZ_DATA.scoring.find(
      (range) => totalScore >= range.min && totalScore <= range.max
    ) || QUIZ_DATA.scoring[QUIZ_DATA.scoring.length - 1];

  // Animate score counting
  animateScore(totalScore, result);

  document.getElementById("results").classList.add("active");
  document.getElementById("submitBtn").style.display = "none";
  document.getElementById("resetBtn").style.display = "block";

  // Scroll to results
  setTimeout(() => {
    document
      .getElementById("results")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

// Animate score counting
function animateScore(finalScore, result) {
  const scoreDisplay = document.getElementById("scoreDisplay");
  let currentScore = 0;
  const increment = Math.max(1, Math.ceil(finalScore / 30));

  const timer = setInterval(() => {
    currentScore += increment;
    if (currentScore >= finalScore) {
      currentScore = finalScore;
      clearInterval(timer);
    }
    scoreDisplay.textContent = currentScore;
  }, 30);

  // Set result after animation
  setTimeout(() => {
    document.getElementById("levelDisplay").textContent = result.level;
    document.getElementById("interpretation").textContent =
      result.interpretation;
  }, 500);
}

// Reset quiz
function resetQuiz() {
  quizState.answers = {};
  quizState.currentQuestion = 0;

  document.getElementById("quizContainer").classList.remove("active");
  document.getElementById("progressContainer").classList.remove("active");
  document.getElementById("results").classList.remove("active");
  document.getElementById("submitBtn").style.display = "none";
  document.getElementById("resetBtn").style.display = "none";
  document.getElementById("quizContainer").innerHTML = "";

  // Restart the quiz
  startQuiz();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}
