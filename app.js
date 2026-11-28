(function () {
  const fallbackTopics = [
    {
      id: "solar-system",
      title: "Solar System",
      subtitle: "Space & Planets",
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
      id: "human-body",
      title: "Human Body",
      subtitle: "Systems & Organs",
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
      id: "basic-geometry",
      title: "Basic Geometry",
      subtitle: "Shapes, Angles & Area",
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
      id: "water-cycle",
      title: "Water Cycle",
      subtitle: "Evaporation, Clouds & Rain",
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

  const fallbackUpdates = [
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

  const brandNameEl = document.getElementById("brand-name");
  const brandTaglineEl = document.getElementById("brand-tagline");
  const pageTitleEl = document.getElementById("page-title");

  if (typeof BRAND_CONFIG !== "undefined" && BRAND_CONFIG) {
    if (brandNameEl && BRAND_CONFIG.name) brandNameEl.textContent = BRAND_CONFIG.name;
    if (brandTaglineEl && BRAND_CONFIG.tagline) brandTaglineEl.textContent = BRAND_CONFIG.tagline;
    if (pageTitleEl && BRAND_CONFIG.name) pageTitleEl.textContent = BRAND_CONFIG.name + " — Learning Hub";
  }

  const topics =
    typeof TOPICS !== "undefined" && Array.isArray(TOPICS) && TOPICS.length > 0
      ? TOPICS
      : fallbackTopics;

  const updates =
    typeof APP_UPDATES !== "undefined" && Array.isArray(APP_UPDATES) && APP_UPDATES.length > 0
      ? APP_UPDATES
      : fallbackUpdates;

  const tabsEl = document.getElementById("tabs");
  const titleEl = document.getElementById("topic-title");
  const subtitleEl = document.getElementById("topic-subtitle");
  const descEl = document.getElementById("topic-description");
  const pointsEl = document.getElementById("topic-points");
  const visualTagEl = document.getElementById("visual-tag");
  const quizQEl = document.getElementById("quiz-question");
  const quizOptionsEl = document.getElementById("quiz-options");
  const quizFeedbackEl = document.getElementById("quiz-feedback");
  const updatesListEl = document.getElementById("updates-list");

  let activeIndex = 0;

  function renderQuiz(topic, index) {
    if (!quizQEl || !quizOptionsEl || !quizFeedbackEl) return;
    const qData =
      topic.quiz ||
      (fallbackTopics[index % fallbackTopics.length] &&
        fallbackTopics[index % fallbackTopics.length].quiz);

    quizFeedbackEl.textContent = "";
    quizOptionsEl.innerHTML = "";

    if (!qData) {
      quizQEl.textContent = "Ready to review the key points above.";
      return;
    }

    quizQEl.textContent = qData.question;
    qData.options.forEach(function (opt) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt-btn";
      btn.textContent = opt;
      btn.addEventListener("click", function () {
        const allBtns = quizOptionsEl.querySelectorAll(".quiz-opt-btn");
        allBtns.forEach(function (b) {
          b.classList.remove("correct", "wrong");
        });
        if (opt === qData.answer) {
          btn.classList.add("correct");
          quizFeedbackEl.textContent = "Correct! Nice work.";
        } else {
          btn.classList.add("wrong");
          quizFeedbackEl.textContent = "Not quite — try another option.";
        }
      });
      quizOptionsEl.appendChild(btn);
    });
  }

  function renderTopic(index) {
    activeIndex = index;
    const topic = topics[index];
    if (!topic) return;

    if (tabsEl) {
      const buttons = tabsEl.querySelectorAll("button");
      buttons.forEach(function (btn, i) {
        btn.classList.toggle("active", i === index);
      });
    }

    if (visualTagEl) visualTagEl.textContent = (topic.title || "TOPIC").toUpperCase();
    if (titleEl) titleEl.textContent = topic.title || "";
    if (subtitleEl) subtitleEl.textContent = topic.subtitle || "";
    if (descEl) descEl.textContent = topic.description || topic.summary || "";

    if (pointsEl) {
      pointsEl.innerHTML = "";
      const pts = Array.isArray(topic.points) ? topic.points : [];
      pts.forEach(function (pt) {
        const li = document.createElement("li");
        li.textContent = pt;
        pointsEl.appendChild(li);
      });
    }

    renderQuiz(topic, index);
  }

  function renderTabs() {
    if (!tabsEl) return;
    tabsEl.innerHTML = "";
    topics.forEach(function (topic, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (idx === activeIndex ? " active" : "");
      btn.textContent = topic.title || "Topic " + (idx + 1);
      btn.addEventListener("click", function () {
        renderTopic(idx);
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderUpdates() {
    if (!updatesListEl) return;
    updatesListEl.innerHTML = "";
    updates.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "update-row";

      const title = document.createElement("strong");
      title.textContent = item.version || "Update";

      const date = document.createElement("div");
      date.className = "update-date";
      date.textContent = item.date || "";

      const note = document.createElement("p");
      note.textContent = item.note || "";

      row.appendChild(title);
      if (item.date) row.appendChild(date);
      row.appendChild(note);
      updatesListEl.appendChild(row);
    });
  }

  renderTabs();
  renderTopic(0);
  renderUpdates();
})();
