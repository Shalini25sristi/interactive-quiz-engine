const questionBank = [
  {
    question: "Which HTML element is best for wrapping a standalone navigation menu?",
    options: ["<section>", "<nav>", "<aside>", "<article>"],
    answer: "<nav>",
  },
  {
    question: "Which CSS layout method is ideal for one-dimensional alignment?",
    options: ["Grid", "Flexbox", "Float", "Inline-block"],
    answer: "Flexbox",
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Method",
      "Dynamic Output Module",
      "Document Order Map",
    ],
    answer: "Document Object Model",
  },
  {
    question: "Which JavaScript method attaches a click handler to a button?",
    options: [
      "addEventListener()",
      "querySelectorAll()",
      "setTimeout()",
      "createElement()",
    ],
    answer: "addEventListener()",
  },
  {
    question: "Which statement best describes client-side state?",
    options: [
      "Data stored on the server",
      "The UI stored in localStorage only",
      "Values tracked in memory while the app runs",
      "Only CSS variables",
    ],
    answer: "Values tracked in memory while the app runs",
  },
  {
    question: "Which HTML element represents the main content of a document?",
    options: ["<main>", "<header>", "<nav>", "<footer>"],
    answer: "<main>",
  },
  {
    question: "Which attribute provides alternative text for an image?",
    options: ["alt", "title", "role", "src"],
    answer: "alt",
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-size", "font-style", "text-transform", "letter-spacing"],
    answer: "font-size",
  },
  {
    question: "Which method selects a single element by id?",
    options: [
      "getElementById()",
      "querySelectorAll()",
      "getElementsByClassName()",
      "closest()",
    ],
    answer: "getElementById()",
  },
  {
    question: "Which box model layer sits outside padding?",
    options: ["Border", "Content", "Padding", "Outline"],
    answer: "Border",
  },
  {
    question: "Which CSS property creates space outside an element's border?",
    options: ["margin", "padding", "gap", "outline"],
    answer: "margin",
  },
  {
    question: "Which HTML element is used for an unordered list?",
    options: ["<ul>", "<ol>", "<li>", "<dl>"],
    answer: "<ul>",
  },
  {
    question: "Which CSS unit is relative to the root font size?",
    options: ["rem", "em", "px", "%"],
    answer: "rem",
  },
  {
    question: "Which JavaScript keyword declares a block-scoped variable?",
    options: ["let", "var", "const", "function"],
    answer: "let",
  },
  {
    question: "Which method converts a JSON string to an object?",
    options: ["JSON.parse()", "JSON.stringify()", "toString()", "Object()"],
    answer: "JSON.parse()",
  },
  {
    question: "Which HTML element is semantic for a self-contained composition?",
    options: ["<article>", "<section>", "<div>", "<aside>"],
    answer: "<article>",
  },
  {
    question: "Which CSS property aligns items on the cross axis in flexbox?",
    options: ["align-items", "justify-content", "align-content", "flex-wrap"],
    answer: "align-items",
  },
  {
    question: "Which event fires when a form is submitted?",
    options: ["submit", "change", "input", "click"],
    answer: "submit",
  },
  {
    question: "Which HTML attribute makes an input mandatory?",
    options: ["required", "readonly", "disabled", "checked"],
    answer: "required",
  },
  {
    question: "Which CSS property sets background color?",
    options: ["background-color", "color", "fill", "border-color"],
    answer: "background-color",
  },
  {
    question: "Which JavaScript array method adds to the end?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    question: "Which HTML element labels a form control?",
    options: ["<label>", "<legend>", "<caption>", "<mark>"] ,
    answer: "<label>",
  },
  {
    question: "Which CSS property controls stacking order?",
    options: ["z-index", "position", "overflow", "float"],
    answer: "z-index",
  },
  {
    question: "Which JavaScript method prevents default form submission?",
    options: ["preventDefault()", "stopPropagation()", "focus()", "blur()"],
    answer: "preventDefault()",
  },
  {
    question: "Which CSS property makes text bold?",
    options: ["font-weight", "font-style", "text-decoration", "text-shadow"],
    answer: "font-weight",
  },
  {
    question: "Which HTML element defines a table row?",
    options: ["<tr>", "<td>", "<th>", "<tbody>"] ,
    answer: "<tr>",
  },
  {
    question: "Which JavaScript operator checks strict equality?",
    options: ["===", "==", "=", "!=="],
    answer: "===",
  },
  {
    question: "Which CSS value makes an element a grid container?",
    options: ["display: grid", "position: grid", "float: grid", "grid: block"],
    answer: "display: grid",
  },
  {
    question: "Which HTML element is used for a line break?",
    options: ["<br>", "<hr>", "<p>", "<span>"] ,
    answer: "<br>",
  },
  {
    question: "Which JavaScript method selects the first match of a CSS selector?",
    options: ["querySelector()", "querySelectorAll()", "getElementById()", "closest()"],
    answer: "querySelector()",
  },
  {
    question: "Which CSS property controls the space between letters?",
    options: ["letter-spacing", "word-spacing", "line-height", "text-indent"],
    answer: "letter-spacing",
  },
  {
    question: "Which HTML element defines a header for a document or section?",
    options: ["<header>", "<head>", "<h1>", "<section>"] ,
    answer: "<header>",
  },
  {
    question: "Which CSS value makes an element a flex container?",
    options: ["display: flex", "position: flex", "flex: block", "align: flex"],
    answer: "display: flex",
  },
  {
    question: "Which JavaScript method converts an object to JSON?",
    options: ["JSON.stringify()", "JSON.parse()", "toJSON()", "Object.stringify()"],
    answer: "JSON.stringify()",
  },
  {
    question: "Which HTML element is used for a button?",
    options: ["<button>", "<a>", "<input>", "<select>"] ,
    answer: "<button>",
  },
  {
    question: "Which CSS property controls border radius?",
    options: ["border-radius", "border-style", "border-width", "outline"],
    answer: "border-radius",
  },
  {
    question: "Which JavaScript method schedules code after a delay?",
    options: ["setTimeout()", "setInterval()", "requestAnimationFrame()", "queueMicrotask()"],
    answer: "setTimeout()",
  },
  {
    question: "Which CSS property controls element width?",
    options: ["width", "max-width", "min-width", "inline-size"],
    answer: "width",
  },
  {
    question: "Which array property returns the number of items?",
    options: ["length", "size", "count", "items"],
    answer: "length",
  },
  {
    question: "Which HTML tag is used for emphasized text?",
    options: ["<em>", "<i>", "<strong>", "<mark>"] ,
    answer: "<em>",
  },
  {
    question: "Which CSS property sets element opacity?",
    options: ["opacity", "visibility", "display", "filter"],
    answer: "opacity",
  },
  {
    question: "Which JavaScript statement stops a loop?",
    options: ["break", "continue", "return", "stop"],
    answer: "break",
  },
  {
    question: "Which HTML element is for an ordered list?",
    options: ["<ol>", "<ul>", "<li>", "<dl>"] ,
    answer: "<ol>",
  },
  {
    question: "Which CSS property sets line height?",
    options: ["line-height", "line-spacing", "text-height", "font-height"],
    answer: "line-height",
  },
  {
    question: "Which JavaScript array method removes the last item?",
    options: ["pop()", "push()", "shift()", "slice()"],
    answer: "pop()",
  },
  {
    question: "Which HTML element represents a footer?",
    options: ["<footer>", "<section>", "<aside>", "<nav>"] ,
    answer: "<footer>",
  },
  {
    question: "Which CSS property sets a background image?",
    options: ["background-image", "background-color", "image", "filter"],
    answer: "background-image",
  },
  {
    question: "Which JavaScript method checks if an array includes a value?",
    options: ["includes()", "indexOf()", "find()", "some()"],
    answer: "includes()",
  },
  {
    question: "Which HTML input type is best for email entry?",
    options: ["email", "text", "url", "search"],
    answer: "email",
  },
  {
    question: "Which CSS property creates a transition?",
    options: ["transition", "transform", "animation", "filter"],
    answer: "transition",
  }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");
const feedbackEl = document.getElementById("feedback");
const quizEl = document.getElementById("quiz");
const scoreScreenEl = document.getElementById("score-screen");
const scoreTextEl = document.getElementById("score-text");
const restartButton = document.getElementById("restart");
const currentScoreEl = document.getElementById("current-score");
const highScoreEl = document.getElementById("high-score");
const durationButtons = Array.from(document.querySelectorAll(".duration__button"));
const progressFillEl = document.getElementById("progress-fill");
const reviewListEl = document.getElementById("review-list");

let currentQuestionIndex = 0;
let score = 0;
let quizLength = 10;
let activeQuestions = [];
let highScore = 0;
let reviewAnswers = [];

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function getHighScoreKey(length) {
  return `quizHighScore_${length}`;
}

function loadHighScore(length) {
  return Number(localStorage.getItem(getHighScoreKey(length)) || 0);
}

function saveHighScore(length, value) {
  localStorage.setItem(getHighScoreKey(length), String(value));
}

function updateScoreDisplay() {
  currentScoreEl.textContent = String(score);
  highScoreEl.textContent = String(highScore);
}

function updateProgressBar() {
  if (!progressFillEl) {
    return;
  }
  const total = activeQuestions.length || 1;
  const progress = Math.min(currentQuestionIndex / total, 1);
  progressFillEl.style.width = `${Math.round(progress * 100)}%`;
}

function setActiveDurationButton(length) {
  durationButtons.forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.count) === length);
  });
}

function showFeedback(message, isCorrect) {
  feedbackEl.textContent = message;
  feedbackEl.classList.add("feedback--show");
  feedbackEl.classList.toggle("feedback--correct", isCorrect);
  feedbackEl.classList.toggle("feedback--wrong", !isCorrect);
}

function clearFeedback() {
  feedbackEl.textContent = "";
  feedbackEl.classList.remove("feedback--show", "feedback--correct", "feedback--wrong");
}

function showScoreScreen() {
  if (score > highScore) {
    highScore = score;
    saveHighScore(quizLength, highScore);
  }

  updateScoreDisplay();
  if (progressFillEl) {
    progressFillEl.style.width = "100%";
  }
  quizEl.hidden = true;
  scoreScreenEl.hidden = false;
  scoreTextEl.textContent = `You scored ${score}/${activeQuestions.length}!`;
  renderReview();
}

function renderReview() {
  if (!reviewListEl) {
    return;
  }
  reviewListEl.innerHTML = "";
  reviewAnswers.forEach((entry, index) => {
    const item = document.createElement("div");
    item.className = "review__item";

    const question = document.createElement("p");
    question.className = "review__question";
    question.textContent = `${index + 1}. ${entry.question}`;

    const selected = document.createElement("p");
    selected.className = "review__answer";
    selected.classList.add(entry.isCorrect ? "is-correct" : "is-wrong");
    selected.innerHTML = `Your answer: <strong>${entry.selected}</strong>`;

    const correct = document.createElement("p");
    correct.className = "review__answer is-correct";
    correct.innerHTML = `Correct answer: <strong>${entry.correct}</strong>`;

    item.appendChild(question);
    item.appendChild(selected);
    item.appendChild(correct);
    reviewListEl.appendChild(item);
  });
}

function loadQuestion() {
  if (currentQuestionIndex >= activeQuestions.length) {
    showScoreScreen();
    return;
  }

  const current = activeQuestions[currentQuestionIndex];
  progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${activeQuestions.length}`;
  questionEl.textContent = current.question;
  questionEl.classList.remove("question--wrong");
  updateProgressBar();

  optionsEl.innerHTML = "";
  current.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option;
    button.addEventListener("click", () => handleAnswer(option, button));
    optionsEl.appendChild(button);
  });

  clearFeedback();
}

function disableOptions() {
  const buttons = optionsEl.querySelectorAll("button");
  buttons.forEach((button) => {
    button.disabled = true;
  });
}

function handleAnswer(selectedOption, button) {
  const correctAnswer = activeQuestions[currentQuestionIndex].answer;
  const isCorrect = selectedOption === correctAnswer;

  if (isCorrect) {
    score += 1;
    button.classList.add("option--correct");
  } else {
    button.classList.add("option--wrong");
    questionEl.classList.add("question--wrong");
  }

  reviewAnswers.push({
    question: activeQuestions[currentQuestionIndex].question,
    selected: selectedOption,
    correct: correctAnswer,
    isCorrect,
  });

  updateScoreDisplay();
  showFeedback(isCorrect ? "Correct!" : "Wrong!", isCorrect);
  disableOptions();

  setTimeout(() => {
    currentQuestionIndex += 1;
    loadQuestion();
  }, 1000);
}

function startQuiz(length) {
  quizLength = length;
  highScore = loadHighScore(quizLength);
  score = 0;
  currentQuestionIndex = 0;
  activeQuestions = shuffle([...questionBank]).slice(0, quizLength);
  reviewAnswers = [];
  quizEl.hidden = false;
  scoreScreenEl.hidden = true;
  if (reviewListEl) {
    reviewListEl.innerHTML = "";
  }
  updateScoreDisplay();
  loadQuestion();
}

function restartQuiz() {
  startQuiz(quizLength);
}

durationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const length = Number(button.dataset.count);
    setActiveDurationButton(length);
    startQuiz(length);
  });
});

restartButton.addEventListener("click", restartQuiz);

setActiveDurationButton(quizLength);
startQuiz(quizLength);
