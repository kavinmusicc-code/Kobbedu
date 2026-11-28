(function () {
  const fallbackTopics = [
    {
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
      version: "v0.2.0 - Mobile App Preview",
      date: "November 2026",
      note: "Updated mobile-first layout, topic quick-checks, and Web Hub switch."
    },
    {
      version: "v0.1.0 - Web Base",
      date: "November 2026",
      note: "Started the learning platform with shared brand config and topic data."
    }
  ];

  if (typeof BRAND_CONFIG !== "undefined" && BRAND_CONFIG) {
    const nameEl = document.getElementById("app-brand-name");
    const tagEl = document.getElementById("app-brand-tagline");
    const titleEl = document.getElementById("app-page-title");
    if (nameEl && BRAND_CONFIG.name) nameEl.textContent = BRAND_CONFIG.name;
    if (tagEl && BRAND_CONFIG.tagline) tagEl.textContent = BRAND_CONFIG.tagline;
    if (titleEl && BRAND_CONFIG.name) titleEl.textContent = BRAND_CONFIG.name + " App";
  }

  const topics =
    typeof TOPICS !== "undefined" && Array.isArray(TOPICS) && TOPICS.length > 0
      ? TOPICS
      : fallbackTopics;

  const updates =
    typeof APP_UPDATES !== "undefined" && Array.isArray(APP_UPDATES) && APP_UPDATES.length > 0
      ? APP_UPDATES
      : fallbackUpdates;

  const tabsEl = document.getElementById("app-tabs");
  const tagEl = document.getElementById("app-visual-tag");
  const titleEl = document.getElementById("app-topic-title");
  const subEl = document.getElementById("app-topic-subtitle");
  const descEl = document.getElementById("app-topic-description");
  const pointsEl = document.getElementById("app-topic-points");
  const quizQEl = document.getElementById("app-quiz-question");
  const quizOptEl = document.getElementById("app-quiz-options");
  const quizFbEl = document.getElementById("app-quiz-feedback");
  const updatesEl = document.getElementById("app-updates-list");

  let current = 0;

  function renderQuiz(topic, idx) {
    if (!quizQEl || !quizOptEl || !quizFbEl) return;
    const q =
      topic.quiz ||
      (fallbackTopics[idx % fallbackTopics.length] &&
        fallbackTopics[idx % fallbackTopics.length].quiz);
    quizFbEl.textContent = "";
    quizOptEl.innerHTML = "";
    if (!q) return;

    quizQEl.textContent = q.question;
    q.options.forEach(function (opt) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt-btn";
      btn.textContent = opt;
      btn.addEventListener("click", function () {
        quizOptEl.querySelectorAll(".quiz-opt-btn").forEach(function (b) {
          b.classList.remove("correct", "wrong");
        });
        if (opt === q.answer) {
          btn.classList.add("correct");
          quizFbEl.textContent = "Correct!";
        } else {
          btn.classList.add("wrong");
          quizFbEl.textContent = "Try again.";
        }
      });
      quizOptEl.appendChild(btn);
    });
  }

  function renderTopic(idx) {
    current = idx;
    const topic = topics[idx];
    if (!topic) return;

    if (tabsEl) {
      tabsEl.querySelectorAll("button").forEach(function (b, i) {
        b.classList.toggle("active", i === idx);
      });
    }

    if (tagEl) tagEl.textContent = (topic.title || "TOPIC").toUpperCase();
    if (titleEl) titleEl.textContent = topic.title || "";
    if (subEl) subEl.textContent = topic.subtitle || "";
    if (descEl) descEl.textContent = topic.description || topic.summary || "";

    if (pointsEl) {
      pointsEl.innerHTML = "";
      (Array.isArray(topic.points) ? topic.points : []).forEach(function (pt) {
        const li = document.createElement("li");
        li.textContent = pt;
        pointsEl.appendChild(li);
      });
    }

    renderQuiz(topic, idx);
  }

  function renderTabs() {
    if (!tabsEl) return;
    tabsEl.innerHTML = "";
    topics.forEach(function (topic, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (idx === current ? " active" : "");
      btn.textContent = topic.title || "Topic " + (idx + 1);
      btn.addEventListener("click", function () {
        renderTopic(idx);
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderUpdates() {
    if (!updatesEl) return;
    updatesEl.innerHTML = "";
    updates.forEach(function (item) {
      const div = document.createElement("div");
      div.className = "update-row";

      const strong = document.createElement("strong");
      strong.textContent = item.version || "Update";

      const date = document.createElement("div");
      date.className = "update-date";
      date.textContent = item.date || "";

      const note = document.createElement("p");
      note.textContent = item.note || "";

      div.appendChild(strong);
      if (item.date) div.appendChild(date);
      div.appendChild(note);
      updatesEl.appendChild(div);
    });
  }

  renderTabs();
  renderTopic(0);
  renderUpdates();
})();
