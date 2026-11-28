document.getElementById("page-title").textContent = APP_CONFIG.brandName;
document.getElementById("brand-name").textContent = APP_CONFIG.brandName;
document.getElementById("brand-tagline").textContent = APP_CONFIG.tagline;

let activeIndex = 0;
let rot = 0;

const canvas3d = document.getElementById("view-3d");
const ctx3d = canvas3d.getContext("2d");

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

function drawLight3D() {
  ctx3d.clearRect(0, 0, canvas3d.width, canvas3d.height);
  const cx = canvas3d.width / 2;
  const cy = canvas3d.height / 2;
  const size = 34;

  ctx3d.save();
  ctx3d.translate(cx, cy);
  ctx3d.strokeStyle = "#60a5fa";
  ctx3d.lineWidth = 2;

  const pts = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
  ].map(([x, y, z]) => {
    const rx = x * Math.cos(rot) - z * Math.sin(rot);
    const rz = x * Math.sin(rot) + z * Math.cos(rot);
    return [rx * size, y * size + rz * 8];
  });

  const edges = [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7]
  ];

  edges.forEach(([a, b]) => {
    ctx3d.beginPath();
    ctx3d.moveTo(pts[a][0], pts[a][1]);
    ctx3d.lineTo(pts[b][0], pts[b][1]);
    ctx3d.stroke();
  });

  ctx3d.restore();
  rot += 0.015;
  requestAnimationFrame(drawLight3D);
}

renderButtons();
renderDetail();
renderUpdates();
drawLight3D();

// Open local file immediately to check
Start-Process "index.html"
