document.getElementById("page-title").textContent = APP_CONFIG.brandName;
document.getElementById("brand-name").textContent = APP_CONFIG.brandName;
document.getElementById("brand-tagline").textContent = APP_CONFIG.tagline;

let activeIndex = 0;

function renderButtons() {
  const list = document.getElementById("topic-list");
  list.innerHTML = "";

  TOPICS.forEach((topic, index) => {
    const btn = document.createElement("button");
    btn.className = `topic-btn ${index === activeIndex ? "active" : ""}`;
    btn.textContent = topic.title;
    btn.onclick = () => {
      activeIndex = index;
      renderButtons();
      renderDetail();
    };
    list.appendChild(btn);
  });
}

function renderDetail() {
  const topic = TOPICS[activeIndex];
  const imgEl = document.getElementById("topic-image");

  if (topic.image) {
    imgEl.src = topic.image;
    imgEl.alt = topic.title;
    imgEl.style.display = "block";
    imgEl.onerror = () => {
      imgEl.style.display = "none";
    };
  } else {
    imgEl.style.display = "none";
  }

  document.getElementById("topic-title").textContent = topic.title;
  document.getElementById("topic-subtitle").textContent = topic.subtitle;
  document.getElementById("topic-desc").textContent = topic.description;

  const ul = document.getElementById("topic-points");
  ul.innerHTML = topic.points.map((point) => `<li>${point}</li>`).join("");
}

function renderUpdates() {
  const container = document.getElementById("updates-list");
  container.innerHTML = APP_UPDATES.map(
    (item) => `
      <div class="update-item">
        <strong>${item.version}</strong>
        <div class="update-meta">${item.date}</div>
        <p>${item.note}</p>
      </div>
    `
  ).join("");
}

renderButtons();
renderDetail();
renderUpdates();
