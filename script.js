// Quiz state
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// DOM Elements
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const questionNumber = document.getElementById('questionNumber');
const scoreDisplay = document.getElementById('score');
const totalDisplay = document.getElementById('total');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const restartBtnFinal = document.getElementById('restartBtnFinal');
const quizContainer = document.getElementById('quizContainer');
const resultsContainer = document.getElementById('resultsContainer');
const progressBar = document.getElementById('progress');

// Shuffle array function
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Load questions from data.json
async function loadQuestions() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        questions = shuffleArray(data);
        totalDisplay.textContent = questions.length;
        displayQuestion();
    } catch (error) {
        console.error('Error loading questions:', error);
        questionText.textContent = 'Error loading questions. Please make sure data.json exists.';
    }
}

// Display current question
function displayQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    const question = questions[currentQuestionIndex];
    answered = false;
    
    // Update question text and number
    questionText.textContent = question.question;
    questionNumber.textContent = currentQuestionIndex + 1;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = progress + '%';
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    nextBtn.style.display = 'none';
    
    // Create options array and shuffle them
    const optionKeys = Object.keys(question.options);
    const optionsArray = optionKeys.map(key => ({
        key: key,
        text: question.options[key]
    }));
    
    // Shuffle options
    const shuffledOptions = shuffleArray(optionsArray);
    
    // Create option elements
    shuffledOptions.forEach(option => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `
            <span class="option-letter">${option.key.toUpperCase()})</span>
            <span>${option.text}</span>
        `;
        optionDiv.dataset.option = option.text;
        optionDiv.addEventListener('click', () => handleOptionClick(optionDiv, option.text, question.answer));
        optionsContainer.appendChild(optionDiv);
    });
}

// Handle option click
function handleOptionClick(optionElement, selectedAnswer, correctAnswer) {
    if (answered) return;
    
    answered = true;
    const allOptions = optionsContainer.querySelectorAll('.option');
    
    // Disable all options
    allOptions.forEach(opt => opt.classList.add('disabled'));
    
    // Check if answer is correct
    if (selectedAnswer === correctAnswer) {
        optionElement.classList.add('correct');
        score++;
        scoreDisplay.textContent = score;
    } else {
        optionElement.classList.add('incorrect');
        
        // Highlight correct answer
        allOptions.forEach(opt => {
            if (opt.dataset.option === correctAnswer) {
                opt.classList.add('correct');
            }
        });
    }
    
    // Show next button
    nextBtn.style.display = 'block';
}

// Next question
function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

// Show results
function showResults() {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    const finalScore = document.getElementById('finalScore');
    const finalTotal = document.getElementById('finalTotal');
    const percentage = document.getElementById('percentage');
    
    finalScore.textContent = score;
    finalTotal.textContent = questions.length;
    
    const percentageValue = Math.round((score / questions.length) * 100);
    percentage.textContent = percentageValue;
    
    // Update progress bar to 100%
    progressBar.style.width = '100%';
}

// Restart quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    
    scoreDisplay.textContent = '0';
    quizContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // Shuffle questions again on restart
    loadQuestions();
}

// Event listeners
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
restartBtnFinal.addEventListener('click', restartQuiz);

// Initialize
loadQuestions();