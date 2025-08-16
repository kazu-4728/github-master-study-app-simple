// GitHub Master - Simple HTML Application
console.log('🎓 GitHub Master App Starting...');

// Application State
let appState = {
  currentUser: null,
  currentSection: 'home',
  currentCourse: 'beginner',
  currentQuiz: 'basic',
  userProgress: {
    completedLessons: [],
    quizScores: {},
    totalStudyTime: 0,
    achievements: []
  },
  studyStartTime: null
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('📱 DOM loaded, initializing app...');
  
  // Hide loading screen
  setTimeout(() => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
    }
  }, 1000);
  
  // Initialize user
  initializeUser();
  
  // Load user progress
  loadUserProgress();
  
  // Setup event listeners
  setupEventListeners();
  
  // Load initial content
  loadLessons(appState.currentCourse);
  
  // Update UI
  updateProgressDisplay();
  
  // Start study timer
  startStudyTimer();
  
  console.log('✅ GitHub Master App initialized successfully!');
});

// User Management
function initializeUser() {
  console.log('👤 Initializing user...');
  
  // Get or create user ID
  let userId = localStorage.getItem('github_master_user_id');
  if (!userId) {
    userId = 'user_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('github_master_user_id', userId);
  }
  
  appState.currentUser = userId;
  
  // Update UI
  const userDisplay = document.getElementById('current-user');
  if (userDisplay) {
    userDisplay.textContent = userId;
  }
  
  console.log('✅ User initialized:', userId);
}

function loadUserProgress() {
  console.log('📊 Loading user progress...');
  
  const savedProgress = localStorage.getItem('github_master_progress');
  if (savedProgress) {
    try {
      appState.userProgress = JSON.parse(savedProgress);
      console.log('✅ Progress loaded from localStorage');
    } catch (error) {
      console.error('❌ Failed to load progress:', error);
    }
  }
}

function saveUserProgress() {
  console.log('💾 Saving user progress...');
  
  try {
    localStorage.setItem('github_master_progress', JSON.stringify(appState.userProgress));
    console.log('✅ Progress saved to localStorage');
  } catch (error) {
    console.error('❌ Failed to save progress:', error);
  }
}

// Event Listeners Setup
function setupEventListeners() {
  console.log('🔧 Setting up event listeners...');
  
  // Navigation links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', handleNavigation);
  });
  
  // Path items
  const pathItems = document.querySelectorAll('.path-item');
  pathItems.forEach(item => {
    item.addEventListener('click', handlePathClick);
  });
  
  // Modal close events
  window.addEventListener('click', handleModalClose);
  
  console.log('✅ Event listeners setup complete');
}

function handleNavigation(event) {
  event.preventDefault();
  const section = event.currentTarget.dataset.section;
  if (section) {
    showSection(section);
  }
}

function handlePathClick(event) {
  const level = event.currentTarget.dataset.level;
  if (level) {
    startCourse(level);
  }
}

function handleModalClose(event) {
  const lessonModal = document.getElementById('lesson-modal');
  const quizModal = document.getElementById('quiz-modal');
  
  if (event.target === lessonModal) {
    closeLessonModal();
  }
  if (event.target === quizModal) {
    closeQuizModal();
  }
}

// Navigation Functions
function showSection(sectionName) {
  console.log('📍 Switching to section:', sectionName);
  
  // Hide all sections
  const sections = document.querySelectorAll('.content-section');
  sections.forEach(section => {
    section.classList.remove('active');
  });
  
  // Show target section
  const targetSection = document.getElementById(sectionName + '-section');
  if (targetSection) {
    targetSection.classList.add('active');
    appState.currentSection = sectionName;
  }
  
  // Update navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.section === sectionName) {
      link.classList.add('active');
    }
  });
  
  // Load section-specific content
  if (sectionName === 'learn') {
    loadLessons(appState.currentCourse);
  } else if (sectionName === 'quiz') {
    // Quiz tab already loaded
  }
}

function startLearning() {
  showSection('learn');
}

function startCourse(courseType) {
  console.log('📚 Starting course:', courseType);
  showSection('learn');
  switchCourse(courseType);
}

// Course Management
function switchCourse(courseType) {
  console.log('📖 Switching to course:', courseType);
  
  appState.currentCourse = courseType;
  
  // Update course tabs
  const courseTabs = document.querySelectorAll('.course-tab');
  courseTabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.course === courseType) {
      tab.classList.add('active');
    }
  });
  
  // Update lesson grids
  const lessonGrids = document.querySelectorAll('.lessons-grid');
  lessonGrids.forEach(grid => {
    grid.classList.remove('active');
  });
  
  const targetGrid = document.getElementById(courseType + '-lessons');
  if (targetGrid) {
    targetGrid.classList.add('active');
  }
  
  // Load lessons for this course
  loadLessons(courseType);
}

function loadLessons(courseType) {
  console.log('📚 Loading lessons for:', courseType);
  
  const container = document.getElementById(courseType + '-lessons');
  if (!container) {
    console.error('❌ Container not found for course:', courseType);
    return;
  }
  
  const lessons = LESSON_DATA[courseType] || [];
  
  if (lessons.length === 0) {
    container.innerHTML = '<div class="text-center">📚 このコースのレッスンは準備中です</div>';
    return;
  }
  
  const lessonsHtml = lessons.map(lesson => {
    const isCompleted = appState.userProgress.completedLessons.includes(lesson.id);
    const completedClass = isCompleted ? 'completed' : '';
    const completedIcon = isCompleted ? '<i class="fas fa-check-circle" style="color: var(--success-color);"></i>' : '';
    
    return `
      <div class="lesson-card ${completedClass}" onclick="openLesson('${lesson.id}')">
        <div class="lesson-icon">
          ${completedIcon || '<i class="fas fa-book"></i>'}
        </div>
        <h3>${lesson.title}</h3>
        <p>${lesson.description}</p>
        <div class="lesson-meta">
          <span><i class="fas fa-clock"></i> ${lesson.duration}分</span>
          <span><i class="fas fa-signal"></i> ${lesson.difficulty}</span>
        </div>
        <button class="lesson-btn" onclick="event.stopPropagation(); openLesson('${lesson.id}')">
          <i class="fas fa-play"></i> ${isCompleted ? '復習' : '開始'}
        </button>
      </div>
    `;
  }).join('');
  
  container.innerHTML = lessonsHtml;
}

// Lesson Management
function openLesson(lessonId) {
  console.log('📖 Opening lesson:', lessonId);
  
  // Find lesson data
  let lesson = null;
  for (const course in LESSON_DATA) {
    lesson = LESSON_DATA[course].find(l => l.id === lessonId);
    if (lesson) break;
  }
  
  if (!lesson) {
    console.error('❌ Lesson not found:', lessonId);
    return;
  }
  
  // Show lesson modal
  const modal = document.getElementById('lesson-modal');
  const content = document.getElementById('lesson-content');
  
  if (modal && content) {
    content.innerHTML = lesson.content;
    modal.style.display = 'block';
  }
}

function closeLessonModal() {
  const modal = document.getElementById('lesson-modal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function completeLesson(lessonId) {
  console.log('✅ Completing lesson:', lessonId);
  
  // Add to completed lessons if not already completed
  if (!appState.userProgress.completedLessons.includes(lessonId)) {
    appState.userProgress.completedLessons.push(lessonId);
    
    // Save progress
    saveUserProgress();
    
    // Update UI
    updateProgressDisplay();
    
    // Reload lessons to show completion
    loadLessons(appState.currentCourse);
    
    // Show success message
    showMessage('🎉 レッスン完了！お疲れ様でした！', 'success');
  }
  
  // Close modal
  closeLessonModal();
}

function nextLesson(lessonId) {
  console.log('➡️ Moving to next lesson:', lessonId);
  closeLessonModal();
  
  // Small delay to allow modal to close
  setTimeout(() => {
    openLesson(lessonId);
  }, 300);
}

// Quiz Management
function loadQuiz(quizType) {
  console.log('🧠 Loading quiz:', quizType);
  
  appState.currentQuiz = quizType;
  
  // Update quiz tabs
  const quizTabs = document.querySelectorAll('.quiz-tab');
  quizTabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.quiz === quizType) {
      tab.classList.add('active');
    }
  });
  
  // Load quiz questions
  const questions = QUIZ_DATA[quizType] || [];
  const container = document.getElementById('quiz-content');
  
  if (!container) return;
  
  if (questions.length === 0) {
    container.innerHTML = '<div class="text-center">🧠 このカテゴリのクイズは準備中です</div>';
    return;
  }
  
  let currentQuestion = 0;
  let score = 0;
  let answers = [];
  
  function renderQuestion() {
    if (currentQuestion >= questions.length) {
      showQuizResults();
      return;
    }
    
    const question = questions[currentQuestion];
    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
    
    container.innerHTML = `
      <div class="quiz-question">
        <div class="quiz-progress">
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${progressPercent}%"></div>
          </div>
          <span>問題 ${currentQuestion + 1} / ${questions.length}</span>
        </div>
        
        <h3>Q${currentQuestion + 1}. ${question.question}</h3>
        
        <div class="quiz-options">
          ${question.options.map((option, index) => `
            <div class="quiz-option" data-index="${index}" onclick="selectOption(${index})">
              ${option}
            </div>
          `).join('')}
        </div>
        
        <div class="quiz-actions" style="margin-top: 20px;">
          <button class="btn btn-primary" id="submit-answer" onclick="submitAnswer()" disabled>
            回答する
          </button>
        </div>
      </div>
    `;
  }
  
  window.selectOption = function(index) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((option, i) => {
      option.classList.remove('selected');
      if (i === index) {
        option.classList.add('selected');
      }
    });
    
    document.getElementById('submit-answer').disabled = false;
  };
  
  window.submitAnswer = function() {
    const selected = document.querySelector('.quiz-option.selected');
    if (!selected) return;
    
    const selectedIndex = parseInt(selected.dataset.index);
    const question = questions[currentQuestion];
    const isCorrect = selectedIndex === question.correct;
    
    // Show correct/incorrect
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((option, i) => {
      if (i === question.correct) {
        option.classList.add('correct');
      } else if (i === selectedIndex && !isCorrect) {
        option.classList.add('incorrect');
      }
      option.onclick = null; // Disable clicking
    });
    
    // Show explanation
    container.innerHTML += `
      <div class="quiz-explanation" style="margin-top: 20px; padding: 16px; background: var(--bg-secondary); border-radius: 8px;">
        <h4>${isCorrect ? '✅ 正解！' : '❌ 不正解'}</h4>
        <p>${question.explanation}</p>
        <button class="btn btn-primary" onclick="nextQuestion()" style="margin-top: 10px;">
          ${currentQuestion + 1 < questions.length ? '次の問題' : '結果を見る'}
        </button>
      </div>
    `;
    
    // Record answer
    answers.push({
      questionId: question.id,
      selected: selectedIndex,
      correct: question.correct,
      isCorrect: isCorrect
    });
    
    if (isCorrect) score++;
  };
  
  window.nextQuestion = function() {
    currentQuestion++;
    renderQuestion();
  };
  
  function showQuizResults() {
    const percentage = Math.round((score / questions.length) * 100);
    
    // Save quiz score
    appState.userProgress.quizScores[quizType] = percentage;
    saveUserProgress();
    updateProgressDisplay();
    
    container.innerHTML = `
      <div class="quiz-results text-center">
        <h2>🎉 クイズ完了！</h2>
        <div class="score-display" style="margin: 30px 0;">
          <div style="font-size: 48px; font-weight: bold; color: var(--primary-color);">
            ${percentage}%
          </div>
          <div style="font-size: 18px; color: var(--text-secondary);">
            ${score} / ${questions.length} 問正解
          </div>
        </div>
        
        <div class="score-message">
          ${percentage >= 80 ? 
            '<p style="color: var(--success-color);">🏆 素晴らしい！よく理解できています！</p>' :
            percentage >= 60 ?
            '<p style="color: var(--warning-color);">👍 良い結果です！復習してさらに向上しましょう！</p>' :
            '<p style="color: var(--danger-color);">📚 もう一度レッスンを復習してから挑戦してみましょう！</p>'
          }
        </div>
        
        <div class="quiz-actions" style="margin-top: 30px;">
          <button class="btn btn-primary" onclick="loadQuiz('${quizType}')">
            <i class="fas fa-redo"></i> もう一度挑戦
          </button>
          <button class="btn btn-secondary" onclick="showSection('learn')" style="margin-left: 10px;">
            <i class="fas fa-book"></i> レッスンに戻る
          </button>
        </div>
      </div>
    `;
  }
  
  renderQuestion();
}

// Terminal Functions
function handleTerminalInput(event) {
  if (event.key === 'Enter') {
    const input = event.target;
    const command = input.value.trim();
    
    if (command) {
      executeCommand(command);
      input.value = '';
    }
  }
}

function executeCommand(command) {
  console.log('💻 Executing command:', command);
  
  const output = document.getElementById('terminal-output');
  
  // Add command to terminal
  const commandLine = document.createElement('div');
  commandLine.className = 'terminal-line';
  commandLine.innerHTML = `<span class="prompt">$ </span><span class="text">${command}</span>`;
  output.appendChild(commandLine);
  
  // Get command result
  const result = TERMINAL_COMMANDS[command] || {
    output: `Command not found: ${command}. Type 'help' for available commands.`,
    type: 'error'
  };
  
  // Handle clear command
  if (result.type === 'clear') {
    output.innerHTML = `
      <div class="terminal-line">
        <span class="prompt">$ </span>
        <span class="text">Welcome to Git Practice Terminal!</span>
      </div>
      <div class="terminal-line">
        <span class="prompt">$ </span>
        <span class="text">Type 'help' to see available commands.</span>
      </div>
    `;
    return;
  }
  
  // Add result to terminal
  const resultLines = result.output.split('\n');
  resultLines.forEach(line => {
    const resultLine = document.createElement('div');
    resultLine.className = 'terminal-line';
    resultLine.innerHTML = `<span class="text ${result.type}">${line}</span>`;
    output.appendChild(resultLine);
  });
  
  // Scroll to bottom
  output.scrollTop = output.scrollHeight;
}

// Progress and Statistics
function updateProgressDisplay() {
  console.log('📊 Updating progress display...');
  
  // Calculate overall progress
  const totalLessons = Object.values(LESSON_DATA).flat().length;
  const completedLessons = appState.userProgress.completedLessons.length;
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  
  // Update progress bar
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('overall-progress');
  
  if (progressFill) progressFill.style.width = overallProgress + '%';
  if (progressText) progressText.textContent = overallProgress;
  
  // Update stats
  const lessonsCompletedEl = document.getElementById('lessons-completed');
  const studyTimeEl = document.getElementById('study-time');
  
  if (lessonsCompletedEl) lessonsCompletedEl.textContent = completedLessons;
  if (studyTimeEl) {
    const studyMinutes = Math.floor(appState.userProgress.totalStudyTime / 60000);
    studyTimeEl.textContent = studyMinutes;
  }
  
  // Update quiz score (average)
  const quizScores = Object.values(appState.userProgress.quizScores);
  const averageScore = quizScores.length > 0 ? 
    Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length) : 0;
  
  const quizScoreEl = document.getElementById('quiz-score');
  if (quizScoreEl) quizScoreEl.textContent = averageScore;
  
  // Update course progress
  updateCourseProgress();
}

function updateCourseProgress() {
  ['beginner', 'intermediate', 'advanced'].forEach(course => {
    const courseLessons = LESSON_DATA[course] || [];
    const completed = courseLessons.filter(lesson => 
      appState.userProgress.completedLessons.includes(lesson.id)
    ).length;
    
    const progressPercent = courseLessons.length > 0 ? 
      (completed / courseLessons.length) * 100 : 0;
    
    const progressBar = document.getElementById(course + '-progress');
    const countEl = document.getElementById(course + '-count');
    
    if (progressBar) progressBar.style.width = progressPercent + '%';
    if (countEl) countEl.textContent = `${completed}/${courseLessons.length} 完了`;
  });
}

function startStudyTimer() {
  appState.studyStartTime = Date.now();
  
  // Update study time every minute
  setInterval(() => {
    if (appState.studyStartTime) {
      const currentTime = Date.now();
      const sessionTime = currentTime - appState.studyStartTime;
      appState.userProgress.totalStudyTime += 60000; // Add 1 minute
      
      // Reset start time
      appState.studyStartTime = currentTime;
      
      // Save and update display
      saveUserProgress();
    }
  }, 60000); // Every minute
}

// Utility Functions
function showMessage(message, type = 'info') {
  console.log('📢 Showing message:', message);
  
  const messageEl = document.createElement('div');
  messageEl.className = `${type}-message`;
  messageEl.textContent = message;
  messageEl.style.position = 'fixed';
  messageEl.style.top = '20px';
  messageEl.style.right = '20px';
  messageEl.style.zIndex = '9999';
  messageEl.style.maxWidth = '300px';
  
  document.body.appendChild(messageEl);
  
  // Remove after 3 seconds
  setTimeout(() => {
    if (messageEl.parentNode) {
      messageEl.parentNode.removeChild(messageEl);
    }
  }, 3000);
}

function showCongratulations() {
  showMessage('🎉 全コース完了！おめでとうございます！', 'success');
  
  // Add achievement
  if (!appState.userProgress.achievements.includes('master')) {
    appState.userProgress.achievements.push('master');
    saveUserProgress();
    
    setTimeout(() => {
      showMessage('🏆 新しい実績: GitHub Master達成！', 'success');
    }, 1000);
  }
}

// Quiz Modal Functions
function closeQuizModal() {
  const modal = document.getElementById('quiz-modal');
  if (modal) {
    modal.style.display = 'none';
  }
}

// Global functions for HTML onclick events
window.showSection = showSection;
window.startLearning = startLearning;
window.startCourse = startCourse;
window.switchCourse = switchCourse;
window.openLesson = openLesson;
window.closeLessonModal = closeLessonModal;
window.completeLesson = completeLesson;
window.nextLesson = nextLesson;
window.loadQuiz = loadQuiz;
window.closeQuizModal = closeQuizModal;
window.handleTerminalInput = handleTerminalInput;
window.showCongratulations = showCongratulations;

console.log('📝 GitHub Master App script loaded successfully!');