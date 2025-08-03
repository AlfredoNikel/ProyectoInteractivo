const quizData = [
  {
    question: 'What is the capital of France?',
    options: ['Paris', 'London', 'Berlin', 'Madrid'],
    answer: 'Paris',
  },
  {
    question: 'What is the largest planet in our solar system?',
    options: ['Mars', 'Saturn', 'Jupiter', 'Neptune'],
    answer: 'Jupiter',
  },
  {
    question: 'Which country won the FIFA World Cup in 2018?',
    options: ['Brazil', 'Germany', 'France', 'Argentina'],
    answer: 'France',
  },
  {
    question: 'What is the tallest mountain in the world?',
    options: ['Mount Everest', 'K2', 'Kangchenjunga', 'Makalu'],
    answer: 'Mount Everest',
  },
  {
    question: 'Which is the largest ocean on Earth?',
    options: ['Pacific Ocean', 'Indian Ocean', 'Atlantic Ocean', 'Arctic Ocean'],
    answer: 'Pacific Ocean',
  },
  {
    question: 'What is the chemical symbol for gold?',
    options: ['Au', 'Ag', 'Cu', 'Fe'],
    answer: 'Au',
  },
  {
    question: 'Who painted the Mona Lisa?',
    options: ['Pablo Picasso', 'Vincent van Gogh', 'Leonardo da Vinci', 'Michelangelo'],
    answer: 'Leonardo da Vinci',
  },
  {
    question: 'Which planet is known as the Red Planet?',
    options: ['Mars', 'Venus', 'Mercury', 'Uranus'],
    answer: 'Mars',
  },
  {
    question: 'What is the largest species of shark?',
    options: ['Great White Shark', 'Whale Shark', 'Tiger Shark', 'Hammerhead Shark'],
    answer: 'Whale Shark',
  },
  {
    question: 'Which animal is known as the King of the Jungle?',
    options: ['Lion', 'Tiger', 'Elephant', 'Giraffe'],
    answer: 'Lion',
  },
  // 🚀 Nuevas preguntas
  {
    question: 'Which programming language is used for web styling?',
    options: ['HTML', 'CSS', 'Python', 'Java'],
    answer: 'CSS',
  },
  {
    question: 'In which year did man first land on the Moon?',
    options: ['1965', '1969', '1972', '1959'],
    answer: '1969',
  },
  {
    question: 'What is the smallest prime number?',
    options: ['0', '1', '2', '3'],
    answer: '2',
  },
];

const quizContainer = document.getElementById('quiz');
const resultContainer = document.getElementById('result');
const submitButton = document.getElementById('submit');
const retryButton = document.getElementById('retry');
const showAnswerButton = document.getElementById('showAnswer');

let currentQuestion = 0;
let score = 0;
let incorrectAnswers = [];
let timer;
let timeLeft = 10;

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 20;

  const timerElement = document.createElement('p');
  timerElement.id = 'timer';
  timerElement.textContent = ` Tiempo restante: ${timeLeft}s`;
  quizContainer.appendChild(timerElement);

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').textContent = ` Tiempo restante: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion(); // pasa a la siguiente automáticamente
    }
  }, 1000);
}

function displayQuestion() {
  const questionData = quizData[currentQuestion];

  const questionElement = document.createElement('div');
  questionElement.className = 'question';
  questionElement.innerHTML = questionData.question;

  const optionsElement = document.createElement('div');
  optionsElement.className = 'options';

  // feedback vacío (solo se llenará después de Submit o timeout)
  const feedback = document.createElement('p');
  feedback.id = 'feedback';
  feedback.style.fontWeight = 'bold';

  const shuffledOptions = [...questionData.options];
  shuffleArray(shuffledOptions);

  for (let i = 0; i < shuffledOptions.length; i++) {
    const option = document.createElement('label');
    option.className = 'option';

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'quiz';
    radio.value = shuffledOptions[i];

    const optionText = document.createTextNode(shuffledOptions[i]);

    option.appendChild(radio);
    option.appendChild(optionText);
    optionsElement.appendChild(option);
  }

  quizContainer.innerHTML = '';
  quizContainer.appendChild(questionElement);
  quizContainer.appendChild(optionsElement);
  quizContainer.appendChild(feedback);

  startTimer();
}

function nextQuestion() {
  const selectedOption = document.querySelector('input[name="quiz"]:checked');
  const feedback = document.getElementById("feedback");

  if (selectedOption && selectedOption.value === quizData[currentQuestion].answer) {
    score++;
    feedback.textContent = " Correcto!";
    feedback.style.color = "green";
  } else if (selectedOption) {
    incorrectAnswers.push({
      question: quizData[currentQuestion].question,
      incorrectAnswer: selectedOption.value,
      correctAnswer: quizData[currentQuestion].answer,
    });
    feedback.textContent = " Incorrecto!";
    feedback.style.color = "red";
  } else {
    feedback.textContent = "Tiempo agotado!";
    feedback.style.color = "orange";
  }

  clearInterval(timer);

  // esperar 1.5 segundos antes de avanzar
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      displayQuestion();
    } else {
      displayResult();
    }
  }, 1500);
}

function displayResult() {
  clearInterval(timer);
  quizContainer.style.display = 'none';
  submitButton.style.display = 'none';
  retryButton.style.display = 'inline-block';
  showAnswerButton.style.display = 'inline-block';
  resultContainer.innerHTML = `You scored ${score} out of ${quizData.length}!`;

  // Guardar historial en localStorage
  let history = JSON.parse(localStorage.getItem('quizHistory')) || [];
  history.push({ date: new Date().toLocaleString(), score });
  localStorage.setItem('quizHistory', JSON.stringify(history));

  // Mostrar historial
  let historyHtml = '<h3>📜 Historial de intentos</h3>';
  history.forEach(item => {
    historyHtml += `<p>${item.date}: ${item.score}/${quizData.length}</p>`;
  });
  resultContainer.innerHTML += historyHtml;
}

function retryQuiz() {
  currentQuestion = 0;
  score = 0;
  incorrectAnswers = [];
  quizContainer.style.display = 'block';
  submitButton.style.display = 'inline-block';
  retryButton.style.display = 'none';
  showAnswerButton.style.display = 'none';
  resultContainer.innerHTML = '';
  displayQuestion();
}

function showAnswer() {
  quizContainer.style.display = 'none';
  submitButton.style.display = 'none';
  retryButton.style.display = 'inline-block';
  showAnswerButton.style.display = 'none';

  let incorrectAnswersHtml = '';
  for (let i = 0; i < incorrectAnswers.length; i++) {
    incorrectAnswersHtml += `
      <p>
        <strong>Question:</strong> ${incorrectAnswers[i].question}<br>
        <strong>Your Answer:</strong> ${incorrectAnswers[i].incorrectAnswer}<br>
        <strong>Correct Answer:</strong> ${incorrectAnswers[i].correctAnswer}
      </p>
    `;
  }

  resultContainer.innerHTML = `
    <p>You scored ${score} out of ${quizData.length}!</p>
    <p>Incorrect Answers:</p>
    ${incorrectAnswersHtml}
  `;
}

submitButton.addEventListener('click', nextQuestion);
retryButton.addEventListener('click', retryQuiz);
showAnswerButton.addEventListener('click', showAnswer);

// inicializar
displayQuestion();
