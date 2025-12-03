/**
 * Creative Spark Assessment - Main Application
 * Handles test flow, payments, and results
 */

// Application State
const appState = {
    user: {
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
    },
    currentQuestion: 0,
    answers: [],
    scores: {
        visual: 0,
        ideation: 0,
        problem: 0,
        flex: 0,
        innovation: 0
    },
    totalScore: 0,
    stripe: null,
    cardElement: null
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Setup form handlers
    setupRegistrationForm();
    setupPaymentForm();

    // Initialize Stripe (test mode)
    initializeStripe();

    // Populate upsell sections
    populateUpsellGrids();
}

// Screen Navigation
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }

    // Handle progress bar visibility
    const progressContainer = document.getElementById('progressContainer');
    if (screenId === 'assessmentScreen') {
        progressContainer.style.display = 'block';
        updateProgress();
    } else {
        progressContainer.style.display = 'none';
    }

    // Update step indicator on registration
    if (screenId === 'registrationScreen') {
        updateStepIndicator(1);
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Registration Form Handler
function setupRegistrationForm() {
    const form = document.getElementById('registrationForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Collect user data
            appState.user.firstName = document.getElementById('firstName').value.trim();
            appState.user.lastName = document.getElementById('lastName').value.trim();
            appState.user.email = document.getElementById('email').value.trim();
            appState.user.phone = document.getElementById('phone').value.trim();

            // Validate
            if (!validateRegistration()) {
                return;
            }

            // Start assessment
            startAssessment();
        });
    }
}

function validateRegistration() {
    const { firstName, lastName, email, phone } = appState.user;

    if (!firstName || !lastName) {
        showNotification('Please enter your full name', 'error');
        return false;
    }

    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }

    if (!phone || phone.length < 10) {
        showNotification('Please enter a valid phone number', 'error');
        return false;
    }

    return true;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Assessment Logic
function startAssessment() {
    appState.currentQuestion = 0;
    appState.answers = [];
    resetScores();

    showScreen('assessmentScreen');
    renderQuestion();
}

function resetScores() {
    appState.scores = {
        visual: 0,
        ideation: 0,
        problem: 0,
        flex: 0,
        innovation: 0
    };
}

function renderQuestion() {
    const question = window.creativeQuestions[appState.currentQuestion];
    const container = document.getElementById('questionContainer');

    if (!question) {
        finishAssessment();
        return;
    }

    let html = `
        <div class="question-header">
            <span class="question-number">${appState.currentQuestion + 1}</span>
            <span class="question-type">${getCategoryLabel(question.category)}</span>
        </div>
        <h2 class="question-text">${question.question}</h2>
    `;

    // Add image if present
    if (question.image) {
        html += `<img src="${question.image}" alt="Question visual" class="question-image">`;
    }

    // Render based on question type
    switch (question.type) {
        case 'multiple-choice':
        case 'visual-choice':
            html += renderMultipleChoice(question);
            break;
        case 'image-choice':
            html += renderImageChoice(question);
            break;
        case 'slider':
            html += renderSlider(question);
            break;
        case 'text-input':
            html += renderTextInput(question);
            break;
    }

    // Navigation buttons
    html += `
        <div class="question-nav">
            ${appState.currentQuestion > 0 ?
                '<button class="btn btn-secondary" onclick="previousQuestion()">← Previous</button>' :
                '<div></div>'}
            <button class="btn btn-primary" onclick="nextQuestion()" id="nextBtn">
                ${appState.currentQuestion === window.creativeQuestions.length - 1 ? 'Finish Assessment →' : 'Next →'}
            </button>
        </div>
    `;

    container.innerHTML = html;
    updateProgress();

    // Restore previous answer if exists
    restorePreviousAnswer(question);
}

function getCategoryLabel(category) {
    const labels = {
        visual: '🎨 Visual Creativity',
        ideation: '💡 Ideation',
        problem: '🧩 Problem Solving',
        flex: '🔄 Flexibility',
        innovation: '🚀 Innovation'
    };
    return labels[category] || category;
}

function renderMultipleChoice(question) {
    let html = '<div class="answers-grid">';

    question.answers.forEach(answer => {
        html += `
            <label class="answer-option">
                <input type="radio" name="answer" value="${answer.id}" onchange="selectAnswer('${answer.id}')">
                <div class="answer-card">
                    <div class="answer-icon ${answer.color}">${answer.icon}</div>
                    <span class="answer-text">${answer.text}</span>
                </div>
            </label>
        `;
    });

    html += '</div>';
    return html;
}

function renderImageChoice(question) {
    let html = '<div class="answers-grid image-answers">';

    question.answers.forEach(answer => {
        html += `
            <label class="answer-option">
                <input type="radio" name="answer" value="${answer.id}" onchange="selectAnswer('${answer.id}')">
                <div class="answer-card">
                    <img src="${answer.image}" alt="${answer.text}" class="answer-image">
                    <span class="answer-text">${answer.text}</span>
                </div>
            </label>
        `;
    });

    html += '</div>';
    return html;
}

function renderSlider(question) {
    return `
        <div class="slider-container">
            <div class="slider-value" id="sliderValue">5</div>
            <div class="slider-track">
                <input type="range"
                       class="slider"
                       id="sliderInput"
                       min="${question.min}"
                       max="${question.max}"
                       value="5"
                       oninput="updateSliderValue(this.value)">
            </div>
            <div class="slider-labels">
                <span>${question.minLabel}</span>
                <span>${question.maxLabel}</span>
            </div>
        </div>
    `;
}

function renderTextInput(question) {
    return `
        <div class="text-input-container">
            <textarea
                class="creative-textarea"
                id="textAnswer"
                placeholder="${question.placeholder}"
                maxlength="${question.maxLength}"
                oninput="updateCharCount(this)"
            ></textarea>
            <div class="char-count">
                <span id="charCount">0</span>/${question.maxLength} characters
            </div>
        </div>
    `;
}

function updateSliderValue(value) {
    document.getElementById('sliderValue').textContent = value;
}

function updateCharCount(textarea) {
    document.getElementById('charCount').textContent = textarea.value.length;
}

function selectAnswer(answerId) {
    appState.answers[appState.currentQuestion] = {
        questionId: window.creativeQuestions[appState.currentQuestion].id,
        answer: answerId
    };
}

function restorePreviousAnswer(question) {
    const previousAnswer = appState.answers[appState.currentQuestion];
    if (!previousAnswer) return;

    switch (question.type) {
        case 'multiple-choice':
        case 'visual-choice':
        case 'image-choice':
            const radio = document.querySelector(`input[value="${previousAnswer.answer}"]`);
            if (radio) radio.checked = true;
            break;
        case 'slider':
            const slider = document.getElementById('sliderInput');
            if (slider) {
                slider.value = previousAnswer.answer;
                updateSliderValue(previousAnswer.answer);
            }
            break;
        case 'text-input':
            const textarea = document.getElementById('textAnswer');
            if (textarea) {
                textarea.value = previousAnswer.answer;
                updateCharCount(textarea);
            }
            break;
    }
}

function previousQuestion() {
    if (appState.currentQuestion > 0) {
        appState.currentQuestion--;
        renderQuestion();
    }
}

function nextQuestion() {
    const question = window.creativeQuestions[appState.currentQuestion];

    // Get and validate answer
    let answer = getAnswer(question);
    if (answer === null && question.type !== 'text-input') {
        showNotification('Please select an answer', 'error');
        return;
    }

    // Store answer
    appState.answers[appState.currentQuestion] = {
        questionId: question.id,
        answer: answer
    };

    // Calculate score for this question
    calculateQuestionScore(question, answer);

    // Move to next question or finish
    if (appState.currentQuestion < window.creativeQuestions.length - 1) {
        appState.currentQuestion++;
        renderQuestion();
    } else {
        finishAssessment();
    }
}

function getAnswer(question) {
    switch (question.type) {
        case 'multiple-choice':
        case 'visual-choice':
        case 'image-choice':
            const selected = document.querySelector('input[name="answer"]:checked');
            return selected ? selected.value : null;
        case 'slider':
            return document.getElementById('sliderInput').value;
        case 'text-input':
            return document.getElementById('textAnswer').value.trim();
        default:
            return null;
    }
}

function calculateQuestionScore(question, answer) {
    switch (question.type) {
        case 'multiple-choice':
        case 'visual-choice':
        case 'image-choice':
            const selectedAnswer = question.answers.find(a => a.id === answer);
            if (selectedAnswer && selectedAnswer.score) {
                Object.keys(selectedAnswer.score).forEach(category => {
                    appState.scores[category] += selectedAnswer.score[category];
                });
            }
            break;
        case 'slider':
            const sliderValue = parseInt(answer);
            Object.keys(question.scoreMapping).forEach(category => {
                appState.scores[category] += sliderValue * question.scoreMapping[category];
            });
            break;
        case 'text-input':
            // Base score
            const baseScore = question.scoreMapping.baseScore;
            Object.keys(baseScore).forEach(category => {
                appState.scores[category] += baseScore[category];
            });

            // Length bonus
            const lengthBonus = answer.length * question.scoreMapping.lengthBonus;
            Object.keys(baseScore).forEach(category => {
                appState.scores[category] += lengthBonus;
            });

            // Creativity keywords bonus
            const keywords = question.scoreMapping.creativityKeywords;
            const lowerAnswer = answer.toLowerCase();
            keywords.forEach(keyword => {
                if (lowerAnswer.includes(keyword)) {
                    Object.keys(baseScore).forEach(category => {
                        appState.scores[category] += 1;
                    });
                }
            });
            break;
    }
}

function updateProgress() {
    const progress = ((appState.currentQuestion + 1) / window.creativeQuestions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent =
        `Question ${appState.currentQuestion + 1} of ${window.creativeQuestions.length}`;
}

function finishAssessment() {
    calculateFinalScore();
    showScreen('paymentScreen');
}

function calculateFinalScore() {
    // Normalize scores to percentages (max possible is approximately 100 per category)
    const maxPossible = {
        visual: 80,
        ideation: 70,
        problem: 80,
        flex: 70,
        innovation: 75
    };

    Object.keys(appState.scores).forEach(category => {
        appState.scores[category] = Math.min(
            Math.round((appState.scores[category] / maxPossible[category]) * 100),
            100
        );
    });

    // Calculate total CQ score (weighted average)
    const weights = {
        visual: 0.20,
        ideation: 0.25,
        problem: 0.20,
        flex: 0.15,
        innovation: 0.20
    };

    appState.totalScore = Math.round(
        Object.keys(weights).reduce((sum, category) => {
            return sum + (appState.scores[category] * weights[category]);
        }, 0)
    );
}

// Stripe Payment Integration
function initializeStripe() {
    // Initialize Stripe with test publishable key
    // In production, replace with your actual publishable key
    try {
        appState.stripe = Stripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

        const elements = appState.stripe.elements();

        // Create card element
        appState.cardElement = elements.create('card', {
            style: {
                base: {
                    fontSize: '16px',
                    color: '#1f2937',
                    fontFamily: 'Poppins, sans-serif',
                    '::placeholder': {
                        color: '#9ca3af'
                    }
                },
                invalid: {
                    color: '#f5576c'
                }
            }
        });

        // Mount to DOM when payment screen is shown
        const observer = new MutationObserver((mutations) => {
            const cardElement = document.getElementById('cardElement');
            if (cardElement && !cardElement.hasChildNodes()) {
                appState.cardElement.mount('#cardElement');
            }
        });

        observer.observe(document.body, { childList: true, subtree: true });

        // Handle real-time validation errors
        appState.cardElement.on('change', function(event) {
            const displayError = document.getElementById('cardErrors');
            if (displayError) {
                displayError.textContent = event.error ? event.error.message : '';
            }
        });
    } catch (e) {
        console.log('Stripe initialization skipped (demo mode)');
    }
}

function setupPaymentForm() {
    // Use event delegation since form might not exist yet
    document.addEventListener('submit', function(e) {
        if (e.target.id === 'paymentForm') {
            e.preventDefault();
            processPayment();
        }
    });
}

async function processPayment() {
    const payButton = document.getElementById('payButton');
    const btnText = payButton.querySelector('.btn-text');
    const btnLoading = payButton.querySelector('.btn-loading');

    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';
    payButton.disabled = true;

    // Simulate payment processing (in production, this would be real Stripe integration)
    try {
        // In a real implementation, you would:
        // 1. Create a payment intent on your server
        // 2. Confirm the payment with Stripe
        // 3. Handle the result

        // For demo purposes, simulate successful payment after 2 seconds
        await simulatePayment();

        // Payment successful - show results
        showResults();

    } catch (error) {
        showNotification('Payment failed. Please try again.', 'error');
        btnText.style.display = 'flex';
        btnLoading.style.display = 'none';
        payButton.disabled = false;
    }
}

function simulatePayment() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true });
        }, 2000);
    });
}

// Results Display
function showResults() {
    showScreen('resultsScreen');

    // Animate score display
    animateScore();

    // Display email
    document.getElementById('userEmailDisplay').textContent = appState.user.email;

    // Send results email (simulation)
    sendResultsEmail();
}

function animateScore() {
    // Animate the circular score
    const scoreNumber = document.getElementById('scoreNumber');
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreCategory = document.getElementById('scoreCategory');

    // Add SVG gradient definition
    const svg = scoreCircle.closest('svg');
    if (!svg.querySelector('#scoreGradient')) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#fa709a"/>
                <stop offset="100%" style="stop-color:#fee140"/>
            </linearGradient>
        `;
        svg.insertBefore(defs, svg.firstChild);
    }

    // Set stroke to use gradient
    scoreCircle.style.stroke = 'url(#scoreGradient)';

    // Animate number counting
    let currentScore = 0;
    const targetScore = appState.totalScore;
    const duration = 2000;
    const increment = targetScore / (duration / 16);

    const countUp = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(countUp);
        }
        scoreNumber.textContent = Math.round(currentScore);
    }, 16);

    // Animate circle
    const circumference = 2 * Math.PI * 45; // r=45
    const offset = circumference - (targetScore / 100) * circumference;
    scoreCircle.style.strokeDashoffset = offset;

    // Set category
    scoreCategory.textContent = getScoreCategory(targetScore);

    // Animate profile bars
    setTimeout(() => {
        animateProfileBars();
    }, 500);
}

function getScoreCategory(score) {
    if (score >= 90) return '🌟 Creative Genius';
    if (score >= 80) return '🎨 Highly Creative';
    if (score >= 70) return '💡 Creative Thinker';
    if (score >= 60) return '✨ Developing Creator';
    if (score >= 50) return '🌱 Emerging Creative';
    return '🔮 Creative Explorer';
}

function animateProfileBars() {
    const categories = ['visual', 'ideation', 'problem', 'flex', 'innovation'];

    categories.forEach(category => {
        const bar = document.getElementById(`${category}Bar`);
        const scoreEl = document.getElementById(`${category}Score`);
        const score = appState.scores[category];

        if (bar && scoreEl) {
            bar.style.width = `${score}%`;
            scoreEl.textContent = `${score}%`;
        }
    });
}

// Email Simulation
function sendResultsEmail() {
    // In production, this would call your backend API to send an actual email
    console.log('Sending results email to:', appState.user.email);
    console.log('Results:', {
        user: appState.user,
        totalScore: appState.totalScore,
        categoryScores: appState.scores
    });

    // Simulate email sent notification
    setTimeout(() => {
        showNotification('Results sent to your email!', 'success');
    }, 1500);
}

// Upsell Functionality
function populateUpsellGrids() {
    // Featured tests (first 3)
    const upsellGrid = document.getElementById('upsellGrid');
    if (upsellGrid) {
        const featured = window.additionalTests.slice(0, 3);
        upsellGrid.innerHTML = featured.map(test => `
            <div class="upsell-card" onclick="selectTest(${test.id})">
                <div class="upsell-icon">${test.icon}</div>
                <h4>${test.name}</h4>
                <span class="upsell-price">${test.price}</span>
            </div>
        `).join('');
    }

    // All tests grid
    const allTestsGrid = document.getElementById('allTestsGrid');
    if (allTestsGrid) {
        allTestsGrid.innerHTML = window.additionalTests.map(test => `
            <div class="test-card" onclick="selectTest(${test.id})">
                <div class="test-icon">${test.icon}</div>
                <h4>${test.name}</h4>
                <p>${test.description}</p>
                <span class="test-price">${test.price}</span>
            </div>
        `).join('');
    }
}

function showAllTests() {
    document.getElementById('allTestsModal').classList.add('active');
}

function closeModal() {
    document.getElementById('allTestsModal').classList.remove('active');
}

function selectTest(testId) {
    const test = window.additionalTests.find(t => t.id === testId);
    if (test) {
        showNotification(`${test.name} added to cart! Coming soon.`, 'info');
    }
}

// Update step indicator
function updateStepIndicator(step) {
    const steps = document.querySelectorAll('.step-indicator .step');
    steps.forEach((el, index) => {
        if (index < step) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${getNotificationIcon(type)}</span>
        <span class="notification-message">${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #11998e, #38ef7d)' :
                     type === 'error' ? 'linear-gradient(135deg, #f5576c, #f093fb)' :
                     'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-family: 'Poppins', sans-serif;
    `;

    document.body.appendChild(notification);

    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    return icons[type] || icons.info;
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Close modal on outside click
document.addEventListener('click', function(e) {
    const modal = document.getElementById('allTestsModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});
