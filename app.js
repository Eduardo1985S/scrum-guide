(function () {
  const data = window.SCRUM_DATA || { guideTopics: {}, quizQuestions: [], sfpcQuestions: [] };

  const topicLabelMap = {
    all: "Todos os temas",
    roles: "Papeis Scrum",
    events: "Eventos Scrum",
    artifacts: "Artefatos",
    theory: "Teoria Agil"
  };

  const certLabelMap = {
    psm: "PSM I",
    sfpc: "SFPC"
  };

  const state = {
    track: "psm",
    qty: 10,
    mode: "study",
    topic: "all",
    questions: [],
    answers: [],
    currentIndex: 0,
    timerId: null,
    remainingSeconds: 0,
    timedOut: false
  };

  const el = {
    navLinks: document.querySelectorAll(".nav-link"),
    navMenu: document.getElementById("navLinks"),
    hamburger: document.getElementById("hamburger"),

    tocLinks: document.querySelectorAll(".toc-link"),
    guideContent: document.getElementById("guideContent"),

    qtyButtons: document.querySelectorAll(".qty-btn"),
    modeButtons: document.querySelectorAll(".mode-btn"),
    certTrack: document.getElementById("certTrack"),
    topicFilter: document.getElementById("topicFilter"),

    startQuizBtn: document.getElementById("startQuizBtn"),
    quizConfig: document.getElementById("quizConfig"),
    quizContainer: document.getElementById("quizContainer"),
    quizResults: document.getElementById("quizResults"),

    questionCounter: document.getElementById("questionCounter"),
    quizProgressFill: document.getElementById("quizProgressFill"),
    questionTag: document.getElementById("questionTag"),
    questionText: document.getElementById("questionText"),
    optionsList: document.getElementById("optionsList"),
    feedbackBox: document.getElementById("feedbackBox"),

    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    quitQuizBtn: document.getElementById("quitQuizBtn"),

    quizTimer: document.getElementById("quizTimer"),
    timerDisplay: document.getElementById("timerDisplay"),

    scoreNum: document.getElementById("scoreNum"),
    scoreBreakdown: document.getElementById("scoreBreakdown"),
    resultsEmoji: document.getElementById("resultsEmoji"),
    resultsTitle: document.getElementById("resultsTitle"),
    resultsMessage: document.getElementById("resultsMessage"),
    retryBtn: document.getElementById("retryBtn"),
    reviewBtn: document.getElementById("reviewBtn"),
    reviewSection: document.getElementById("reviewSection")
  };

  function init() {
    initNavigation();
    initGuide();
    initQuizConfig();
    initQuizActions();
    updateStartButtonLabel();
  }

  function initNavigation() {
    if (el.hamburger && el.navMenu) {
      el.hamburger.addEventListener("click", function () {
        el.navMenu.classList.toggle("open");
      });
    }

    el.navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (el.navMenu) {
          el.navMenu.classList.remove("open");
        }
      });
    });

    const sections = Array.from(document.querySelectorAll("section[id]"));
    window.addEventListener("scroll", function () {
      const scrollPos = window.scrollY + 140;
      let activeId = "home";

      sections.forEach(function (section) {
        if (section.offsetTop <= scrollPos) {
          activeId = section.id;
        }
      });

      el.navLinks.forEach(function (link) {
        const id = link.getAttribute("data-section");
        link.classList.toggle("active", id === activeId);
      });
    });
  }

  function initGuide() {
    renderGuideTopics();

    el.tocLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        const topicKey = link.getAttribute("data-topic");
        setActiveTopic(topicKey);
      });
    });

    setActiveTopic("intro");
  }

  function renderGuideTopics() {
    if (!el.guideContent) {
      return;
    }

    const blocks = Object.entries(data.guideTopics).map(function (entry) {
      const key = entry[0];
      const topic = entry[1];
      return [
        '<article class="topic-block" data-topic-block="' + key + '">',
        '  <div class="topic-card">',
        '    <h2>' + topic.title + "</h2>",
        topic.html,
        "  </div>",
        "</article>"
      ].join("\n");
    });

    el.guideContent.innerHTML = blocks.join("\n");
  }

  function setActiveTopic(topicKey) {
    const blocks = document.querySelectorAll(".topic-block");

    blocks.forEach(function (block) {
      block.classList.toggle("active", block.getAttribute("data-topic-block") === topicKey);
    });

    el.tocLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-topic") === topicKey);
    });
  }

  function initQuizConfig() {
    if (el.certTrack) {
      el.certTrack.addEventListener("change", function () {
        state.track = el.certTrack.value || "psm";
        updateStartButtonLabel();
      });
    }

    el.qtyButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        el.qtyButtons.forEach(function (btn) { btn.classList.remove("active"); });
        button.classList.add("active");
        state.qty = Number(button.getAttribute("data-qty")) || 10;
        updateStartButtonLabel();
      });
    });

    el.modeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        el.modeButtons.forEach(function (btn) { btn.classList.remove("active"); });
        button.classList.add("active");
        state.mode = button.getAttribute("data-mode") || "study";
        updateStartButtonLabel();
      });
    });

    if (el.topicFilter) {
      el.topicFilter.addEventListener("change", function () {
        state.topic = el.topicFilter.value;
        updateStartButtonLabel();
      });
    }

    if (el.startQuizBtn) {
      el.startQuizBtn.addEventListener("click", startQuiz);
    }
  }

  function initQuizActions() {
    if (el.prevBtn) {
      el.prevBtn.addEventListener("click", function () {
        if (state.currentIndex > 0) {
          state.currentIndex -= 1;
          renderQuestion();
        }
      });
    }

    if (el.nextBtn) {
      el.nextBtn.addEventListener("click", function () {
        const hasAnswer = state.answers[state.currentIndex] !== null;
        if (!hasAnswer) {
          return;
        }

        if (state.currentIndex >= state.questions.length - 1) {
          finishQuiz();
          return;
        }

        state.currentIndex += 1;
        renderQuestion();
      });
    }

    if (el.quitQuizBtn) {
      el.quitQuizBtn.addEventListener("click", resetToConfig);
    }

    if (el.retryBtn) {
      el.retryBtn.addEventListener("click", resetToConfig);
    }

    if (el.reviewBtn) {
      el.reviewBtn.addEventListener("click", function () {
        el.reviewSection.classList.toggle("hidden");
        if (!el.reviewSection.classList.contains("hidden")) {
          renderReview();
        }
      });
    }
  }

  function startQuiz() {
    const pool = getQuestionPool();
    const effectiveQty = Math.min(state.qty, pool.length);
    const selected = shuffle(pool).slice(0, effectiveQty);

    if (selected.length === 0) {
      return;
    }

    state.questions = selected;
    state.answers = Array(selected.length).fill(null);
    state.currentIndex = 0;
    state.timedOut = false;

    stopTimer();
    if (state.mode === "exam") {
      state.remainingSeconds = selected.length * 45;
      el.quizTimer.classList.remove("hidden");
      updateTimerDisplay();
      state.timerId = window.setInterval(function () {
        state.remainingSeconds -= 1;
        updateTimerDisplay();

        if (state.remainingSeconds <= 0) {
          state.timedOut = true;
          finishQuiz();
        }
      }, 1000);
    } else {
      el.quizTimer.classList.add("hidden");
    }

    el.quizConfig.classList.add("hidden");
    el.quizResults.classList.add("hidden");
    el.reviewSection.classList.add("hidden");
    el.quizContainer.classList.remove("hidden");

    renderQuestion();
  }

  function getQuestionPool() {
    const source = state.track === "sfpc" ? data.sfpcQuestions : data.quizQuestions;

    if (state.topic === "all") {
      return source.slice();
    }

    return source.filter(function (q) {
      return q.topic === state.topic;
    });
  }

  function renderQuestion() {
    const current = state.questions[state.currentIndex];
    if (!current) {
      return;
    }

    const total = state.questions.length;
    const answered = state.answers[state.currentIndex];

    el.questionCounter.textContent = "Questao " + (state.currentIndex + 1) + " de " + total;
    el.quizProgressFill.style.width = (((state.currentIndex + 1) / total) * 100).toFixed(2) + "%";
    el.questionTag.textContent = topicLabelMap[current.topic] || "Tema";
    el.questionText.textContent = current.question;

    el.optionsList.innerHTML = "";
    current.options.forEach(function (optionText, index) {
      const li = document.createElement("li");
      li.className = "option-item";

      if (answered === index) {
        li.classList.add("selected");
      }

      if (state.mode === "study" && answered !== null) {
        if (index === current.correct) {
          li.classList.add("correct");
        } else if (index === answered && answered !== current.correct) {
          li.classList.add("wrong");
        }
        li.classList.add("locked");
      }

      li.innerHTML = [
        '<span class="option-letter">' + String.fromCharCode(65 + index) + "</span>",
        '<span class="option-text">' + optionText + "</span>"
      ].join("");

      li.addEventListener("click", function () {
        selectAnswer(index);
      });

      el.optionsList.appendChild(li);
    });

    if (state.mode === "study" && answered !== null) {
      renderFeedback(current, answered);
    } else {
      el.feedbackBox.classList.add("hidden");
      el.feedbackBox.textContent = "";
      el.feedbackBox.classList.remove("correct-fb", "wrong-fb");
    }

    el.prevBtn.disabled = state.currentIndex === 0;
    el.nextBtn.disabled = answered === null;
    el.nextBtn.textContent = state.currentIndex === total - 1 ? "Finalizar" : "Proxima ->";
  }

  function selectAnswer(optionIndex) {
    state.answers[state.currentIndex] = optionIndex;
    renderQuestion();
  }

  function renderFeedback(question, answerIndex) {
    const isCorrect = answerIndex === question.correct;
    el.feedbackBox.classList.remove("hidden", "correct-fb", "wrong-fb");
    el.feedbackBox.classList.add(isCorrect ? "correct-fb" : "wrong-fb");
    el.feedbackBox.textContent = (isCorrect ? "Correto. " : "Incorreto. ") + question.explanation;
  }

  function finishQuiz() {
    stopTimer();

    const total = state.questions.length;
    const correctCount = state.questions.reduce(function (acc, q, index) {
      return acc + (state.answers[index] === q.correct ? 1 : 0);
    }, 0);

    const wrongCount = total - correctCount;
    const scorePct = total === 0 ? 0 : Math.round((correctCount / total) * 100);

    el.quizContainer.classList.add("hidden");
    el.quizResults.classList.remove("hidden");

    el.scoreNum.textContent = String(scorePct);
    el.scoreBreakdown.innerHTML = [
      buildBreakdown("Acertos", correctCount, "var(--green)"),
      buildBreakdown("Erros", wrongCount, "var(--red)"),
      buildBreakdown("Total", total, "var(--text)")
    ].join("");

    const resultMeta = getResultMeta(scorePct, state.timedOut);
    el.resultsEmoji.textContent = resultMeta.emoji;
    el.resultsTitle.textContent = resultMeta.title;
    el.resultsMessage.textContent = resultMeta.message;

    el.reviewSection.classList.add("hidden");
    el.reviewSection.innerHTML = "";
  }

  function buildBreakdown(label, value, colorVar) {
    return [
      '<div class="breakdown-item">',
      '  <span class="breakdown-num" style="color:' + colorVar + '">' + value + "</span>",
      '  <span class="breakdown-label">' + label + "</span>",
      "</div>"
    ].join("\n");
  }

  function getResultMeta(scorePct, timedOut) {
    const certText = certLabelMap[state.track] || certLabelMap.psm;

    if (timedOut) {
      return {
        emoji: "⏱",
        title: "Tempo encerrado",
        message: "O modo prova terminou por tempo. Revise os erros e tente novamente para ganhar velocidade no " + certText + "."
      };
    }

    if (scorePct >= 85) {
      return {
        emoji: "🏅",
        title: "Excelente desempenho",
        message: "Nivel muito bom para o estilo " + certText + ". Continue refinando temas mais fracos."
      };
    }

    if (scorePct >= 70) {
      return {
        emoji: "👍",
        title: "Bom progresso",
        message: "Base solida. Foque em eventos, compromissos e perguntas situacionais para subir sua taxa."
      };
    }

    return {
      emoji: "📚",
      title: "Hora de reforcar fundamentos",
      message: "Revise o guia e use o modo estudo para entender as explicacoes antes do proximo modo prova."
    };
  }

  function renderReview() {
    const html = state.questions.map(function (q, index) {
      const userAnswer = state.answers[index];
      const correct = userAnswer === q.correct;
      const yourText = userAnswer === null ? "Nao respondida" : q.options[userAnswer];
      return [
        '<article class="review-item ' + (correct ? "r-correct" : "r-wrong") + '">',
        '  <div class="review-qnum">Questao ' + (index + 1) + " - " + (topicLabelMap[q.topic] || "Tema") + "</div>",
        '  <p class="review-qtext">' + q.question + "</p>",
        '  <div class="review-answer"><strong>Sua resposta:</strong> ' + yourText + "</div>",
        '  <div class="review-answer"><strong>Resposta correta:</strong> ' + q.options[q.correct] + "</div>",
        '  <div class="review-explain">' + q.explanation + "</div>",
        "</article>"
      ].join("\n");
    });

    el.reviewSection.innerHTML = html.join("\n");
  }

  function resetToConfig() {
    stopTimer();
    state.questions = [];
    state.answers = [];
    state.currentIndex = 0;
    state.timedOut = false;

    el.quizContainer.classList.add("hidden");
    el.quizResults.classList.add("hidden");
    el.reviewSection.classList.add("hidden");
    el.quizConfig.classList.remove("hidden");
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const totalSec = Math.max(0, state.remainingSeconds);
    const minutes = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const seconds = String(totalSec % 60).padStart(2, "0");
    el.timerDisplay.textContent = minutes + ":" + seconds;
  }

  function updateStartButtonLabel() {
    if (!el.startQuizBtn) {
      return;
    }

    const modeText = state.mode === "exam" ? "Modo Prova" : "Modo Estudo";
    const topicText = topicLabelMap[state.topic] || topicLabelMap.all;
    const certText = certLabelMap[state.track] || certLabelMap.psm;
    el.startQuizBtn.textContent = "Iniciar Simulado ▶ " + state.qty + " questoes | " + certText + " | " + modeText + " | " + topicText;
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  init();
})();
