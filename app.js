document.getElementById("doc-title").textContent = `${APP_CONFIG.brandName} — ${APP_CONFIG.tagline}`;
document.getElementById("brand-name").textContent = APP_CONFIG.brandName;
document.getElementById("brand-tagline").textContent = APP_CONFIG.tagline;
document.getElementById("brand-initial").textContent = APP_CONFIG.brandName.charAt(0);

let currentModule = LEARNING_MODULES[0];
let autoRotate = true;
let scale = 1;
let angle = 0;
let arStream = null;

const canvas = document.getElementById("scene3d");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function renderCards() {
  const container = document.getElementById("cards-container");
  container.innerHTML = "";
  LEARNING_MODULES.forEach((mod) => {
    const div = document.createElement("div");
    div.className = `topic-card ${mod.id === currentModule.id ? "active" : ""}`;
    div.innerHTML = `<span class="tag">${mod.category}</span><h4>${mod.title}</h4><p>${mod.summary}</p>`;
    div.onclick = () => selectModule(mod);
    container.appendChild(div);
  });
}

function selectModule(mod) {
  currentModule = mod;
  document.getElementById("mod-category").textContent = mod.category;
  document.getElementById("mod-title").textContent = mod.title;
  document.getElementById("mod-summary").textContent = mod.summary;
  const factsUl = document.getElementById("mod-facts");
  factsUl.innerHTML = mod.facts.map((f) => `<li>${f}</li>`).join("");
  renderCards();
}

function draw3D() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = 65 * scale;

  ctx.save();
  ctx.translate(cx, cy);

  if (currentModule.shape === "planet") {
    // Planet + Orbit ring
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
    ctx.fillStyle = currentModule.modelColor;
    ctx.fill();

    ctx.rotate(0.4);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.4, r * 0.42, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#FDE047";
    ctx.lineWidth = 3;
    ctx.stroke();

    const mx = Math.cos(angle) * r * 1.4;
    const my = Math.sin(angle) * r * 0.42;
    ctx.beginPath();
    ctx.arc(mx, my, 8 * scale, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
  } else {
    // Wireframe 3D Rotating Cube / Crystal
    const pts = [
      [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
      [-1,-1, 1],[1,-1, 1],[1,1, 1],[-1,1, 1]
    ].map(([x, y, z]) => {
      const rx = x * Math.cos(angle) - z * Math.sin(angle);
      const rz = x * Math.sin(angle) + z * Math.cos(angle);
      const factor = currentModule.shape === "crystal" && Math.abs(y) === 1 ? 0.4 : 1;
      return [rx * r * factor, y * r + rz * 18 * scale];
    });

    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    ctx.strokeStyle = currentModule.modelColor;
    ctx.lineWidth = 3;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(pts[a][0], pts[a][1]);
      ctx.lineTo(pts[b][0], pts[b][1]);
      ctx.stroke();
    });
  }

  ctx.restore();
  if (autoRotate) angle += 0.02;
  requestAnimationFrame(draw3D);
}

document.getElementById("btn-rotate").onclick = (e) => {
  autoRotate = !autoRotate;
  e.target.textContent = `Auto Rotate: ${autoRotate ? "ON" : "OFF"}`;
};
document.getElementById("btn-zoom-in").onclick = () => (scale = Math.min(1.8, scale + 0.15));
document.getElementById("btn-zoom-out").onclick = () => (scale = Math.max(0.5, scale - 0.15));

document.getElementById("toggle-ar").onclick = async (e) => {
  const video = document.getElementById("ar-camera");
  if (!arStream) {
    try {
      arStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      video.srcObject = arStream;
      video.style.display = "block";
      e.target.textContent = "Stop Camera AR";
    } catch (err) {
      alert("Camera permission नहीं मिली या कैमरा उपलब्ध नहीं है।");
    }
  } else {
    arStream.getTracks().forEach((t) => t.stop());
    arStream = null;
    video.style.display = "none";
    e.target.textContent = "Start Camera AR";
  }
};

selectModule(currentModule);
draw3D();
