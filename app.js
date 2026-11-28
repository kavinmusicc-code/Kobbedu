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

function project3D([x, y, z], scale) {
  const cosY = Math.cos(rot);
  const sinY = Math.sin(rot);
  const cosX = Math.cos(rot * 0.6);
  const sinX = Math.sin(rot * 0.6);

  const rx = x * cosY - z * sinY;
  const rz1 = x * sinY + z * cosY;

  const ry = y * cosX - rz1 * sinX;
  const rz2 = y * sinX + rz1 * cosX;

  const depth = 1 + rz2 * 0.25;
  return [rx * scale * depth, ry * scale * depth];
}

function drawWireframe(vertices, edges, scale, color) {
  const pts = vertices.map((v) => project3D(v, scale));
  ctx3d.strokeStyle = color;
  ctx3d.lineWidth = 2;

  edges.forEach(([a, b]) => {
    ctx3d.beginPath();
    ctx3d.moveTo(pts[a][0], pts[a][1]);
    ctx3d.lineTo(pts[b][0], pts[b][1]);
    ctx3d.stroke();
  });
}

function drawSolarOrbit() {
  // Sun
  ctx3d.beginPath();
  ctx3d.arc(0, 0, 14, 0, Math.PI * 2);
  ctx3d.fillStyle = "#facc15";
  ctx3d.fill();

  // Two tilted orbit rings + orbiting dots
  const orbits = [
    { rx: 42, ry: 16, tilt: -0.25, speed: 1.5, r: 4, color: "#60a5fa" },
    { rx: 68, ry: 26, tilt: 0.2, speed: -1.0, r: 5, color: "#34d399" }
  ];

  orbits.forEach((o) => {
    ctx3d.save();
    ctx3d.rotate(o.tilt);

    ctx3d.beginPath();
    ctx3d.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
    ctx3d.strokeStyle = "rgba(148, 163, 184, 0.55)";
    ctx3d.lineWidth = 1.5;
    ctx3d.stroke();

    const px = Math.cos(rot * o.speed) * o.rx;
    const py = Math.sin(rot * o.speed) * o.ry;
    ctx3d.beginPath();
    ctx3d.arc(px, py, o.r, 0, Math.PI * 2);
    ctx3d.fillStyle = o.color;
    ctx3d.fill();

    ctx3d.restore();
  });
}

function drawLight3D() {
  ctx3d.clearRect(0, 0, canvas3d.width, canvas3d.height);
  const cx = canvas3d.width / 2;
  const cy = canvas3d.height / 2;
  const shape = TOPICS[activeIndex]?.shape3d || "cube";

  ctx3d.save();
  ctx3d.translate(cx, cy);

  if (shape === "orbit") {
    drawSolarOrbit();
  } else if (shape === "octa") {
    const verts = [
      [0, 1.3, 0],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0],
      [0, 0, -1],
      [0, -1.3, 0]
    ];
    const edges = [
      [0,1],[0,2],[0,3],[0,4],
      [5,1],[5,2],[5,3],[5,4],
      [1,2],[2,3],[3,4],[4,1]
    ];
    drawWireframe(verts, edges, 36, "#f87171");
  } else if (shape === "pyramid") {
    const verts = [
      [0, -1.2, 0],
      [-1, 1, -1],
      [1, 1, -1],
      [1, 1, 1],
      [-1, 1, 1]
    ];
    const edges = [
      [0,1],[0,2],[0,3],[0,4],
      [1,2],[2,3],[3,4],[4,1]
    ];
    drawWireframe(verts, edges, 34, "#38bdf8");
  } else {
    const verts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
    ];
    const edges = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7]
    ];
    drawWireframe(verts, edges, 34, "#60a5fa");
  }

  ctx3d.restore();
  rot += 0.02;
  requestAnimationFrame(drawLight3D);
}

renderButtons();
renderDetail();
renderUpdates();
drawLight3D();
