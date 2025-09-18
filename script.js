// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("results-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("results-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Questions Array
const quizQuestionsOriginal = [
  { question: "Which is the largest ocean on Earth?", answers: [ { text: "Atlantic Ocean", correct: false }, { text: "Indian Ocean", correct: false }, { text: "Pacific Ocean", correct: true }, { text: "Arctic Ocean", correct: false }]},
  { question: "Who developed the theory of relativity?", answers: [ { text: "Isaac Newton", correct: false }, { text: "Albert Einstein", correct: true }, { text: "Galileo Galilei", correct: false }, { text: "Nikola Tesla", correct: false }]},
  { question: "Which country is known as the Land of the Rising Sun?", answers: [ { text: "China", correct: false }, { text: "Japan", correct: true }, { text: "Thailand", correct: false }, { text: "South Korea", correct: false }]},
  { question: "What is the smallest prime number?", answers: [ { text: "0", correct: false }, { text: "1", correct: false }, { text: "2", correct: true }, { text: "3", correct: false }]},
  { question: "Which gas do plants absorb during photosynthesis?", answers: [ { text: "Oxygen", correct: false }, { text: "Carbon Dioxide", correct: true }, { text: "Nitrogen", correct: false }, { text: "Hydrogen", correct: false }]},
];

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

// shuffle array
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Initialize
totalQuestionSpan.textContent = quizQuestionsOriginal.length;
maxScoreSpan.textContent = quizQuestionsOriginal.length;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", resetQuiz);

function startQuiz() {
  // Shuffle questions
  quizQuestions = shuffleArray([...quizQuestionsOriginal]);

  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");


  progressBar.style.width = "0%";

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;

  answerContainer.innerHTML = "";

  // Shuffle answers
  const shuffledAnswers = shuffleArray([...currentQuestion.answers]);
  shuffledAnswers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  Array.from(answerContainer.children).forEach(button => {
    if (button.dataset.correct === "true") button.classList.add("correct");
    else if (button === selectedButton) button.classList.add("incorrect");
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  //  progress bar 
  const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) showQuestion();
    else showResults();
  }, 1000);
}

// Results Messages
function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;
  if (percentage === 100) resultMessage.textContent = "Perfect ! You're a genius !";
  else if (percentage >= 80) resultMessage.textContent = "Great job ! You know your stuff !";
  else if (percentage >= 60) resultMessage.textContent = "Good effort ! Keep learning !";
  else if (percentage >= 40) resultMessage.textContent = "Not bad ! Try again to improve !";
  else resultMessage.textContent = "Keep studying ! You'll get better !";
}

//Reset Button
function resetQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
