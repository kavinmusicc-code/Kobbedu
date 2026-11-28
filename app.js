(function () {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS) || TOPICS.length === 0) {
    const countStat = document.getElementById("topics-count-stat");
    if (countStat) countStat.textContent = "0 Topics";
    const scoreStat = document.getElementById("score-stat");
    if (scoreStat) scoreStat.textContent = "0 / 0";
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (typeof renderUpdates === "function") renderUpdates();
    return;
  }
  const defaultTopics = [
    {
      title: "Solar System",
      subtitle: "Space & Planets",
      hint: "8 planets orbit the Sun",
      description: "Basic concepts about the Sun and the planets orbiting it.",
      points: [
        "The Sun sits at the center of our solar system.",
        "Earth is the third planet from the Sun and supports life."
      ],
      quiz: {
        question: "Which planet is third from the Sun?",
        options: ["Mars", "Earth", "Venus"],
        answer: "Earth"
      }
    },
    {
      title: "Human Body",
      subtitle: "Systems & Organs",
      hint: "Heart, lungs & daily energy",
      description: "How major body systems work together to keep us active and healthy.",
      points: [
        "The heart pumps blood throughout the body.",
        "Lungs help bring oxygen in and release carbon dioxide."
      ],
      quiz: {
        question: "Which organ pumps blood through the body?",
        options: ["Lungs", "Heart", "Stomach"],
        answer: "Heart"
      }
    },
    {
      title: "Basic Geometry",
      subtitle: "Shapes, Angles & Area",
      hint: "Triangles, squares & angles",
      description: "Everyday shapes and how their angles and sides relate.",
      points: [
        "A triangle has three sides and three angles.",
        "A square has four equal sides and four right angles."
      ],
      quiz: {
        question: "How many sides does a triangle have?",
        options: ["Three", "Four", "Five"],
        answer: "Three"
      }
    },
    {
      title: "Water Cycle",
      subtitle: "Evaporation, Clouds & Rain",
      hint: "Evaporation -> condensation -> rain",
      description: "How water continuously moves between oceans, air, and land.",
      points: [
        "Heat from the Sun causes evaporation from water bodies.",
        "Water vapor cools to form clouds and returns as rain."
      ],
      quiz: {
        question: "What happens when water vapor cools in the sky?",
        options: ["It forms clouds", "It disappears", "It turns into rock"],
        answer: "It forms clouds"
      }
    }
  ];

  const defaultUpdates = [
    {
      version: "v0.2.0 - Clean Hub & Quick Checks",
      date: "November 2026",
      note: "Refreshed layout with structured cards, topic quick-checks, and mobile app link."
    },
    {
      version: "v0.1.0 - Web Base",
      date: "November 2026",
      note: "Started the web hub with topic switching and brand config."
    }
  ];

  function safeRun(fn) {
    try {
      fn();
    } catch (e) {
      console.error("KOBBEDU render warning:", e);
    }
  }

  safeRun(function () {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS) || TOPICS.length === 0) {
    const countStat = document.getElementById("topics-count-stat");
    if (countStat) countStat.textContent = "0 Topics";
    const scoreStat = document.getElementById("score-stat");
    if (scoreStat) scoreStat.textContent = "0 / 0";
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (typeof renderUpdates === "function") renderUpdates();
    return;
  }
    if (typeof BRAND_CONFIG !== "undefined" && BRAND_CONFIG) {
      const nameEl = document.getElementById("brand-name");
      const tagEl = document.getElementById("brand-tagline");
      const titleEl = document.getElementById("page-title");
      if (nameEl && BRAND_CONFIG.name) nameEl.textContent = BRAND_CONFIG.name;
      if (tagEl && BRAND_CONFIG.tagline) tagEl.textContent = BRAND_CONFIG.tagline;
      if (titleEl && BRAND_CONFIG.name) titleEl.textContent = BRAND_CONFIG.name + " — Learn Visually";
    }
  });

  const rawTopics =
    typeof TOPICS !== "undefined" && Array.isArray(TOPICS) && TOPICS.length > 0
      ? TOPICS
      : defaultTopics;

  const topics = rawTopics.map(function (t, i) {
    const fb = defaultTopics[i % defaultTopics.length];
    return {
      title: (t && t.title) || fb.title,
      subtitle: (t && t.subtitle) || fb.subtitle,
      hint: (t && t.hint) || fb.hint,
      description: (t && (t.description || t.summary)) || fb.description,
      points:
        t && Array.isArray(t.points) && t.points.length > 0 ? t.points : fb.points,
      quiz:
        t && t.quiz && t.quiz.question && Array.isArray(t.quiz.options)
          ? t.quiz
          : fb.quiz
    };
  });

  const updates =
    typeof APP_UPDATES !== "undefined" && Array.isArray(APP_UPDATES) && APP_UPDATES.length > 0
      ? APP_UPDATES
      : defaultUpdates;

  const tabsEl = document.getElementById("tabs");
  const tagEl = document.getElementById("visual-tag");
  const hintEl = document.getElementById("visual-hint");
  const titleEl = document.getElementById("topic-title");
  const subEl = document.getElementById("topic-subtitle");
  const descEl = document.getElementById("topic-description");
  const pointsEl = document.getElementById("topic-points");
  const quizQEl = document.getElementById("quiz-question");
  const quizOptEl = document.getElementById("quiz-options");
  const quizFbEl = document.getElementById("quiz-feedback");
  const updatesEl = document.getElementById("updates-list");
  const countStatEl = document.getElementById("topics-count-stat");
  const scoreStatEl = document.getElementById("score-stat");
  const scoreBadgeEl = document.getElementById("quiz-score-badge");

  let activeIdx = 0;
  const solvedSet = new Set();

  function updateScoreUI() {
    const solvedCount = solvedSet.size;
    const total = topics.length;
    if (countStatEl) countStatEl.textContent = total + " Topics";
    if (scoreStatEl) scoreStatEl.textContent = solvedCount + " / " + total;
    if (scoreBadgeEl) scoreBadgeEl.textContent = "Checked: " + solvedCount + " / " + total;
  }

  function renderQuiz(q, topicIdx) {
    if (!quizQEl || !quizOptEl || !quizFbEl || !q) return;
    quizFeedbackEl.textContent = solvedSet.has(topicIdx) ? "Completed earlier!" : "";
    quizOptEl.innerHTML = "";
    quizQEl.textContent = q.question;

    q.options.forEach(function (opt) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt-btn";
      btn.textContent = opt;
      if (solvedSet.has(topicIdx) && opt === q.answer) {
        btn.classList.add("correct");
      }
      btn.addEventListener("click", function () {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS) || TOPICS.length === 0) {
    const countStat = document.getElementById("topics-count-stat");
    if (countStat) countStat.textContent = "0 Topics";
    const scoreStat = document.getElementById("score-stat");
    if (scoreStat) scoreStat.textContent = "0 / 0";
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (typeof renderUpdates === "function") renderUpdates();
    return;
  }
        quizOptEl.querySelectorAll(".quiz-opt-btn").forEach(function (b) {
          b.classList.remove("correct", "wrong");
        });
        if (opt === q.answer) {
          btn.classList.add("correct");
          solvedSet.add(topicIdx);
          updateScoreUI();
          quizFeedbackEl.textContent = "Correct! Nice work.";
        } else {
          btn.classList.add("wrong");
          quizFeedbackEl.textContent = "Not quite — try another option.";
        }
      });
      quizOptEl.appendChild(btn);
    });
  }

  function renderTopic(idx) {
    safeRun(function () {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS) || TOPICS.length === 0) {
    const countStat = document.getElementById("topics-count-stat");
    if (countStat) countStat.textContent = "0 Topics";
    const scoreStat = document.getElementById("score-stat");
    if (scoreStat) scoreStat.textContent = "0 / 0";
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (typeof renderUpdates === "function") renderUpdates();
    return;
  }
      activeIdx = idx;
      const topic = topics[idx];
      if (!topic) return;

      if (tabsEl) {
        tabsEl.querySelectorAll("button").forEach(function (b, i) {
          b.classList.toggle("active", i === idx);
        });
      }

      if (tagEl) tagEl.textContent = topic.title.toUpperCase();
      if (hintEl) hintEl.textContent = topic.hint || "";
      if (titleEl) titleEl.textContent = topic.title;
      if (subEl) subEl.textContent = topic.subtitle;
      if (descEl) descEl.textContent = topic.description;

      if (pointsEl) {
        pointsEl.innerHTML = "";
        topic.points.forEach(function (pt) {
          const li = document.createElement("li");
          li.textContent = pt;
          pointsEl.appendChild(li);
        });
      }

      renderQuiz(topic.quiz, idx);
    });
  }

  function renderTabs() {
    safeRun(function () {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS) || TOPICS.length === 0) {
    const countStat = document.getElementById("topics-count-stat");
    if (countStat) countStat.textContent = "0 Topics";
    const scoreStat = document.getElementById("score-stat");
    if (scoreStat) scoreStat.textContent = "0 / 0";
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (typeof renderUpdates === "function") renderUpdates();
    return;
  }
      if (!tabsEl) return;
      tabsEl.innerHTML = "";
      topics.forEach(function (topic, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn" + (idx === activeIdx ? " active" : "");
        btn.textContent = topic.title;
        btn.addEventListener("click", function () {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS) || TOPICS.length === 0) {
    const countStat = document.getElementById("topics-count-stat");
    if (countStat) countStat.textContent = "0 Topics";
    const scoreStat = document.getElementById("score-stat");
    if (scoreStat) scoreStat.textContent = "0 / 0";
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (typeof renderUpdates === "function") renderUpdates();
    return;
  }
          renderTopic(idx);
        });
        tabsEl.appendChild(btn);
      });
    });
  }

  function renderUpdates() {
    safeRun(function () {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS) || TOPICS.length === 0) {
    const countStat = document.getElementById("topics-count-stat");
    if (countStat) countStat.textContent = "0 Topics";
    const scoreStat = document.getElementById("score-stat");
    if (scoreStat) scoreStat.textContent = "0 / 0";
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (typeof renderUpdates === "function") renderUpdates();
    return;
  }
      if (!updatesEl) return;
      updatesEl.innerHTML = "";
      updates.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "update-row";

        const strong = document.createElement("strong");
        strong.textContent = (item && item.version) || "Update";

        const date = document.createElement("div");
        date.className = "update-date";
        date.textContent = (item && item.date) || "";

        const note = document.createElement("p");
        note.textContent = (item && item.note) || "";

        row.appendChild(strong);
        if (date.textContent) row.appendChild(date);
        row.appendChild(note);
        updatesEl.appendChild(row);
      });
    });
  }

  updateScoreUI();
  renderTabs();
  renderTopic(0);
    const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

    const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderUpdates();
})();



