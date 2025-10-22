const questions = [
    // Equações de 1º grau
    { question: "Qual é a solução de 2x + 3 = 7?", options: ["x = 2", "x = 3", "x = 4", "x = 1"], answer: "x = 2", explanation: "2x + 3 = 7 => 2x = 4 => x = 2" },
    { question: "Resolva: 5x - 10 = 0", options: ["x = 2", "x = 3", "x = 0", "x = 5"], answer: "x = 2", explanation: "5x - 10 = 0 => 5x = 10 => x = 2" },
    { question: "Qual é o valor de x em 3x = 12?", options: ["x = 2", "x = 4", "x = 3", "x = 6"], answer: "x = 4", explanation: "3x = 12 => x = 12/3 => x = 4" },
    { question: "Resolva: x + 5 = 8", options: ["x = 3", "x = 2", "x = 5", "x = 4"], answer: "x = 3", explanation: "x + 5 = 8 => x = 8 - 5 => x = 3" },
    { question: "Qual é a solução de 4x - 8 = 0?", options: ["x = 2", "x = 4", "x = 0", "x = 8"], answer: "x = 2", explanation: "4x - 8 = 0 => 4x = 8 => x = 2" },
    { question: "Resolva: 7x + 14 = 0", options: ["x = -2", "x = 2", "x = 0", "x = -14"], answer: "x = -2", explanation: "7x + 14 = 0 => 7x = -14 => x = -2" },
    { question: "Qual é o valor de x em x - 3 = 5?", options: ["x = 8", "x = 2", "x = 3", "x = 5"], answer: "x = 8", explanation: "x - 3 = 5 => x = 5 + 3 => x = 8" },
    { question: "Resolva: 2x + 6 = 10", options: ["x = 2", "x = 3", "x = 4", "x = 5"], answer: "x = 2", explanation: "2x + 6 = 10 => 2x = 4 => x = 2" },
    { question: "Qual é a solução de 3x + 9 = 0?", options: ["x = -3", "x = 3", "x = 0", "x = 9"], answer: "x = -3", explanation: "3x + 9 = 0 => 3x = -9 => x = -3" },
    { question: "Resolva: x + 7 = 12", options: ["x = 5", "x = 6", "x = 7", "x = 4"], answer: "x = 5", explanation: "x + 7 = 12 => x = 12 - 7 => x = 5" },
    // Equações de 2º grau incompletas
    { question: "Qual é a solução de x² - 16 = 0?", options: ["x = ±4", "x = ±2", "x = 4", "x = -4"], answer: "x = ±4", explanation: "x² - 16 = 0 => x² = 16 => x = ±4" },
    { question: "Resolva: x² = 25", options: ["x = ±5", "x = 5", "x = ±25", "x = 0"], answer: "x = ±5", explanation: "x² = 25 => x = ±√25 => x = ±5" },
    { question: "Qual é a solução de 2x² - 18 = 0?", options: ["x = ±3", "x = ±9", "x = 3", "x = -3"], answer: "x = ±3", explanation: "2x² - 18 = 0 => 2x² = 18 => x² = 9 => x = ±3" },
    { question: "Resolva: 3x² = 27", options: ["x = ±3", "x = ±9", "x = 3", "x = -3"], answer: "x = ±3", explanation: "3x² = 27 => x² = 9 => x = ±3" },
    { question: "Qual é a solução de x² - 9 = 0?", options: ["x = ±3", "x = ±9", "x = 3", "x = -3"], answer: "x = ±3", explanation: "x² - 9 = 0 => x² = 9 => x = ±3" },
    { question: "Resolva: 4x² = 16", options: ["x = ±2", "x = ±4", "x = 2", "x = -2"], answer: "x = ±2", explanation: "4x² = 16 => x² = 4 => x = ±2" },
    { question: "Qual é a solução de x² - 25 = 0?", options: ["x = ±5", "x = ±25", "x = 5", "x = -5"], answer: "x = ±5", explanation: "x² - 25 = 0 => x² = 25 => x = ±5" },
    { question: "Resolva: 5x² - 45 = 0", options: ["x = ±3", "x = ±9", "x = 3", "x = -3"], answer: "x = ±3", explanation: "5x² - 45 = 0 => 5x² = 45 => x² = 9 => x = ±3" },
    { question: "Qual é a solução de x² = 36?", options: ["x = ±6", "x = ±36", "x = 6", "x = -6"], answer: "x = ±6", explanation: "x² = 36 => x = ±√36 => x = ±6" },
    { question: "Resolva: 2x² - 8 = 0", options: ["x = ±2", "x = ±4", "x = 2", "x = -2"], answer: "x = ±2", explanation: "2x² - 8 = 0 => 2x² = 8 => x² = 4 => x = ±2" },
    // Mais questões para completar as 30
    { question: "Qual é a solução de 6x - 12 = 0?", options: ["x = 2", "x = 3", "x = 0", "x = 6"], answer: "x = 2", explanation: "6x - 12 = 0 => 6x = 12 => x = 2" },
    { question: "Resolva: x + 4 = 9", options: ["x = 5", "x = 4", "x = 3", "x = 6"], answer: "x = 5", explanation: "x + 4 = 9 => x = 9 - 4 => x = 5" },
    { question: "Qual é o valor de x em 4x = 16?", options: ["x = 4", "x = 2", "x = 8", "x = 0"], answer: "x = 4", explanation: "4x = 16 => x = 16/4 => x = 4" },
    { question: "Resolva: 3x² - 27 = 0", options: ["x = ±3", "x = ±9", "x = 3", "x = -3"], answer: "x = ±3", explanation: "3x² - 27 = 0 => 3x² = 27 => x² = 9 => x = ±3" },
    { question: "Qual é a solução de x - 6 = 0?", options: ["x = 6", "x = 0", "x = -6", "x = 3"], answer: "x = 6", explanation: "x - 6 = 0 => x = 6" },
    { question: "Resolva: 2x + 8 = 12", options: ["x = 2", "x = 3", "x = 4", "x = 1"], answer: "x = 2", explanation: "2x + 8 = 12 => 2x = 4 => x = 2" },
    { question: "Qual é a solução de x² - 4 = 0?", options: ["x = ±2", "x = ±4", "x = 2", "x = -2"], answer: "x = ±2", explanation: "x² - 4 = 0 => x² = 4 => x = ±2" },
    { question: "Resolva: 5x = 25", options: ["x = 5", "x = 3", "x = 0", "x = 10"], answer: "x = 5", explanation: "5x = 25 => x = 25/5 => x = 5" },
    { question: "Qual é a solução de x + 3 = 7?", options: ["x = 4", "x = 3", "x = 2", "x = 5"], answer: "x = 4", explanation: "x + 3 = 7 => x = 7 - 3 => x = 4" },
    { question: "Resolva: x² = 49", options: ["x = ±7", "x = ±49", "x = 7", "x = -7"], answer: "x = ±7", explanation: "x² = 49 => x = ±√49 => x = ±7" }
];

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 30;
let godMode = false;
let skipsLeft = 3;
let notebooksLeft = 3;

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const scoreElement = document.getElementById('score');
const questionNumberElement = document.getElementById('question-number');
const timerElement = document.getElementById('timer');
const feedbackElement = document.getElementById('feedback');
const finalScoreElement = document.getElementById('final-score');
const startBtn = document.getElementById('start-btn');
const godModeBtn = document.getElementById('god-mode-btn');
const skipBtn = document.getElementById('skip-btn');
const notebookBtn = document.getElementById('notebook-btn');
const quitBtn = document.getElementById('quit-btn');
const restartBtn = document.getElementById('restart-btn');
const nextTeamBtn = document.getElementById('next-team-btn');

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame() {
    currentQuestions = shuffle([...questions]).slice(0, 30);
    currentQuestionIndex = 0;
    score = 0;
    skipsLeft = 3;
    notebooksLeft = 3;
    timeLeft = 30;
    startScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    endScreen.style.display = 'none';
    skipBtn.disabled = skipsLeft === 0;
    notebookBtn.disabled = notebooksLeft === 0;
    updateScore();
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        endGame();
        return;
    }
    const q = currentQuestions[currentQuestionIndex];
    questionElement.textContent = q.question;
    optionsElement.innerHTML = '';
    q.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option');
        button.addEventListener('click', () => selectOption(option));
        optionsElement.appendChild(button);
    });
    questionNumberElement.textContent = currentQuestionIndex + 1;
    feedbackElement.textContent = '';
    timeLeft = 30;
    timerElement.textContent = timeLeft;
    if (!godMode) {
        startTimer();
    }
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            feedbackElement.textContent = 'Tempo esgotado!';
            setTimeout(nextQuestion, 1000);
        }
    }, 1000);
}

function selectOption(option) {
    if (godMode) {
        const q = currentQuestions[currentQuestionIndex];
        feedbackElement.textContent = `Resposta correta: ${q.answer}. Explicação: ${q.explanation}`;
        return;
    }
    clearInterval(timer);
    const q = currentQuestions[currentQuestionIndex];
    if (option === q.answer) {
        score += 1000;
        feedbackElement.textContent = 'Correto!';
        updateScore();
    } else {
        feedbackElement.textContent = `Errado! Resposta correta: ${q.answer}. Explicação: ${q.explanation}`;
    }
    setTimeout(nextQuestion, 2000);
}

function updateScore() {
    scoreElement.textContent = score;
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        endGame();
    }
}

function endGame() {
    clearInterval(timer);
    gameScreen.style.display = 'none';
    endScreen.style.display = 'block';
    finalScoreElement.textContent = score;
}

function skipQuestion() {
    if (skipsLeft > 0) {
        skipsLeft--;
        skipBtn.disabled = skipsLeft === 0;
        feedbackElement.textContent = `Você pulou a questão. Pulos restantes: ${skipsLeft}`;
        clearInterval(timer);
        nextQuestion();
    }
}

function consultNotebook() {
    if (notebooksLeft > 0) {
        notebooksLeft--;
        notebookBtn.disabled = notebooksLeft === 0;
        const q = currentQuestions[currentQuestionIndex];
        feedbackElement.textContent = `Dica do caderno: ${q.explanation}`;
    }
}

startBtn.addEventListener('click', startGame);
godModeBtn.addEventListener('click', () => {
    godMode = true;
    startGame();
});
skipBtn.addEventListener('click', skipQuestion);
notebookBtn.addEventListener('click', consultNotebook);
quitBtn.addEventListener('click', endGame);
restartBtn.addEventListener('click', startGame);
nextTeamBtn.addEventListener('click', () => {
    score = 0;
    updateScore();
    feedbackElement.textContent = 'Nova equipe/participante iniciado!';
});