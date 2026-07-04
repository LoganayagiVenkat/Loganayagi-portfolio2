/* ===========================================================
   LOGANAYAGI 2026 — script.js
   No frameworks. Vanilla JS only.
=========================================================== */
(() => {
  "use strict";

  /* ---------------------------------------------------------
     0. SVG GRADIENT DEF (used by profile ring) — injected once
  --------------------------------------------------------- */
  const svgDefs = document.createElementNS("http://www.w3.org/2000/svg","svg");
  svgDefs.setAttribute("width","0"); svgDefs.setAttribute("height","0");
  svgDefs.style.position="absolute";
  svgDefs.innerHTML = `<defs>
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f8dff"/>
      <stop offset="55%" stop-color="#a259ff"/>
      <stop offset="100%" stop-color="#ff4fd8"/>
    </linearGradient>
  </defs>`;
  document.body.prepend(svgDefs);

  /* ---------------------------------------------------------
     1. BOOT SEQUENCE
  --------------------------------------------------------- */
  const bootScreen = document.getElementById("bootScreen");
  const bootFill = document.getElementById("bootFill");
  const bootStatus = document.getElementById("bootStatus");
  const bootMsgs = [
    "Initializing kernel modules…",
    "Mounting skill matrices…",
    "Compiling project archives…",
    "Calibrating neon subsystems…",
    "Loading profile: Loganayagi V…",
    "Ready."
  ];
  let bootStep = 0;
  const bootTimer = setInterval(() => {
    bootStep++;
    const pct = Math.min(100, bootStep * (100/bootMsgs.length));
    bootFill.style.width = pct + "%";
    bootStatus.textContent = bootMsgs[Math.min(bootStep, bootMsgs.length-1)];
    if (bootStep >= bootMsgs.length) {
      clearInterval(bootTimer);
      setTimeout(() => bootScreen.classList.add("hidden"), 450);
    }
  }, 380);

  /* ---------------------------------------------------------
     2. CUSTOM CURSOR
  --------------------------------------------------------- */
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;
  window.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });
  (function ringLoop(){
    rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
    cursorRing.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(ringLoop);
  })();
  document.addEventListener("mouseover", e => {
    if (e.target.closest("button, a, input, textarea, .proj-card, .cert-card")) {
      cursorRing.classList.add("active");
    }
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest("button, a, input, textarea, .proj-card, .cert-card")) {
      cursorRing.classList.remove("active");
    }
  });

  /* ---------------------------------------------------------
     3. PARTICLE BACKGROUND
  --------------------------------------------------------- */
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  const colors = ["#4f8dff","#a259ff","#2fe6e6","#ff4fd8"];

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  function initParticles(){
    const count = Math.min(70, Math.floor(window.innerWidth/22));
    particles = Array.from({length: count}, () => ({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*1.8 + 0.6,
      vx: (Math.random()-0.5)*0.25,
      vy: (Math.random()-0.5)*0.25,
      c: colors[Math.floor(Math.random()*colors.length)],
      a: Math.random()*0.5 + 0.2
    }));
  }
  function drawParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.c;
      ctx.globalAlpha = p.a;
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.c;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    // connecting lines
    for (let i=0;i<particles.length;i++){
      for (let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if (d < 110){
          ctx.beginPath();
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle = "rgba(150,160,255,0.07)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  resizeCanvas(); initParticles(); drawParticles();
  window.addEventListener("resize", () => { resizeCanvas(); initParticles(); });

  /* ---------------------------------------------------------
     4. CLOCK
  --------------------------------------------------------- */
  function tickClock(){
    const now = new Date();
    document.getElementById("clockTime").textContent = now.toLocaleTimeString("en-IN",{hour12:false});
    document.getElementById("clockDate").textContent = now.toLocaleDateString("en-IN",{weekday:"short", month:"short", day:"numeric"});
  }
  tickClock(); setInterval(tickClock, 1000);

  /* ---------------------------------------------------------
     5. TYPING EFFECT
  --------------------------------------------------------- */
  const typedEl = document.getElementById("typedText");
  const phrases = ["Computer Science Engineering Student"];
  let pIdx = 0, cIdx = 0, deleting = false;
  function typeLoop(){
    const current = phrases[pIdx];
    if (!deleting){
      cIdx++;
      typedEl.textContent = current.slice(0, cIdx);
      if (cIdx === current.length){
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      cIdx--;
      typedEl.textContent = current.slice(0, cIdx);
      if (cIdx === 0){
        deleting = false;
        pIdx = (pIdx+1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  typeLoop();

  /* ---------------------------------------------------------
     6. THEME TOGGLE
  --------------------------------------------------------- */
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    const body = document.body;
    const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", next);
    playClick();
    showToast(next === "dark" ? "Dark mode engaged" : "Light mode engaged");
  });

  /* ---------------------------------------------------------
     7. SOUND EFFECTS (optional, WebAudio, no external files)
  --------------------------------------------------------- */
  let soundOn = true;
  let actx = null;
  function getActx(){
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    return actx;
  }
  function blip(freq=440, dur=0.06, type="sine", vol=0.05){
    if (!soundOn) return;
    try{
      const ac = getActx();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type; osc.frequency.value = freq;
      gain.gain.value = vol;
      osc.connect(gain).connect(ac.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
      osc.stop(ac.currentTime + dur + 0.02);
    }catch(e){ /* audio unsupported */ }
  }
  function playClick(){ blip(620,0.05,"triangle",0.04); }
  function playOpen(){ blip(420,0.09,"sine",0.05); blip(720,0.07,"sine",0.03); }
  function playClose(){ blip(300,0.07,"sine",0.04); }

  document.getElementById("soundToggle").addEventListener("click", (e) => {
    soundOn = !soundOn;
    e.currentTarget.style.opacity = soundOn ? "1" : "0.4";
    showToast(soundOn ? "Sound on" : "Sound muted");
  });

  /* ---------------------------------------------------------
     8. TOAST
  --------------------------------------------------------- */
  let toastTimer;
  function showToast(msg){
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------------------------------------------------------
     9. DATA
  --------------------------------------------------------- */
  const SKILLS = [
    { name:"C", pct:85, color:"#4f8dff" },
    { name:"C++", pct:82, color:"#4f8dff" },
    { name:"Java", pct:80, color:"#a259ff" },
    { name:"HTML", pct:95, color:"#ff4fd8" },
    { name:"CSS", pct:90, color:"#ff4fd8" },
    { name:"JavaScript", pct:88, color:"#2fe6e6" },
    { name:"React.js", pct:78, color:"#2fe6e6" },
    { name:"Node.js", pct:75, color:"#4f8dff" },
    { name:"Cloud Computing", pct:70, color:"#a259ff" },
    { name:"IoT", pct:84, color:"#2fe6e6" },
    { name:"AI", pct:65, color:"#ff4fd8" },
    { name:"Deep Learning", pct:60, color:"#4f8dff" },
  ];

  const PROJECTS = [
    {
      title:"Mappathon IoT Project",
      tech:["IoT","Sensors","Mapping","Embedded C"],
      emoji:"🛰️",
      bg:"linear-gradient(135deg,#4f8dff55,#2fe6e655)",
      short:"Disaster-relief field-mapping system using IoT sensor nodes.",
      desc:"A sensor-driven mapping solution built for the Mappathon challenge, combining low-cost IoT nodes with live geo-tagged data collection to assist disaster-relief and infrastructure-survey teams. Focused on low-power transmission, reliable field data capture, and a simple dashboard to visualize incoming readings."
    },
    {
      title:"Smart Home Automation System",
      tech:["C++","Embedded Systems","Relays","Sensors"],
      emoji:"🏠",
      bg:"linear-gradient(135deg,#a259ff55,#4f8dff55)",
      short:"C++ powered automation for lighting, appliances and security.",
      desc:"A microcontroller-based home automation system written in C++, enabling remote and sensor-triggered control of lighting, appliances and basic security alerts. Designed with a modular architecture so new devices/sensors can be added without touching the core control logic."
    },
    {
      title:"Online Job Portal System",
      tech:["Java","JDBC","MySQL","Swing/Web"],
      emoji:"💼",
      bg:"linear-gradient(135deg,#2fe6e655,#ff4fd855)",
      short:"Java-based platform connecting job seekers with recruiters.",
      desc:"A full-fledged job portal built in Java, allowing recruiters to post openings and candidates to search, filter and apply for roles. Implements role-based access, application tracking and a relational database layer for persistent, structured storage of users, jobs and applications."
    },
    {
      title:"Voice Based Email System",
      tech:["React.js","Node.js","Speech API","Express"],
      emoji:"🎙️",
      bg:"linear-gradient(135deg,#ff4fd855,#a259ff55)",
      short:"Hands-free email composer and reader using voice commands.",
      desc:"A React + Node.js application that lets users compose, read and send emails entirely through voice commands — built with accessibility in mind for users with limited mobility. Uses browser speech-recognition APIs on the frontend and an Express backend to handle authentication and mail dispatch."
    },
  ];

  const CERTS = [
    { name:"NPTEL Cloud Computing", score:"56%", icon:"☁️" },
    { name:"NPTEL IoT", score:"56%", icon:"📡" },
    { name:"NPTEL IIoT", score:"78%", icon:"🏭" },
    { name:"NPTEL Deep Learning", score:"55%", icon:"🧠" },
    { name:"Infosys Prodigy Internship", score:"Completed", icon:"🎖️" },
  ];

  const STATS = [
    { num:1926, label:"Programs Solved" },
    { num:955, label:"Medals" },
    { num:168, label:"Daily Challenges" },
    { num:144, label:"Daily Tests" },
  ];

  const EDUCATION = [
    { title:"B.E. Computer Science & Engineering", meta:"National Engineering College · CGPA 8.0", desc:"Third-year undergraduate, focused on software engineering, IoT and AI systems." },
    { title:"Higher Secondary (12th)", meta:"88%", desc:"Completed higher secondary education with strong performance in Mathematics & Science." },
    { title:"Secondary (10th)", meta:"85%", desc:"Built core foundations in mathematics, science and computer fundamentals." },
  ];

  const EVENTS = [
    { title:"AI Code Sprint", place:"Kalasalingam University", desc:"Competitive coding & AI problem-solving sprint." },
    { title:"Java Jungle", place:"Sri Eshwar College of Engineering", desc:"Java-focused coding challenge and hackathon event." },
  ];

  /* ---------------------------------------------------------
     10. WINDOW MANAGER
  --------------------------------------------------------- */
  const overlay = document.getElementById("windowOverlay");
  const openWindows = {}; // id -> element
  let zTop = 10;

  function openWindow(id){
    if (openWindows[id]){
      bringToFront(openWindows[id]);
      return;
    }
    const tpl = document.getElementById(`tpl-${id}`);
    if (!tpl) return;
    const win = document.createElement("div");
    win.className = "app-window";
    win.dataset.id = id;
    win.style.zIndex = ++zTop;
    win.appendChild(tpl.content.cloneNode(true));
    overlay.appendChild(win);
    overlay.classList.add("has-windows");
    openWindows[id] = win;

    // slight position offset so multiple windows stagger
    const count = Object.keys(openWindows).length;
    win.style.marginLeft = ((count-1) % 4) * 18 + "px";
    win.style.marginTop = ((count-1) % 4) * 18 + "px";

    requestAnimationFrame(() => win.classList.add("open"));
    playOpen();

    win.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => closeWindow(id)));
    win.addEventListener("mousedown", () => bringToFront(win));
    makeDraggable(win);

    populateWindow(id, win);
    document.querySelectorAll(`.dock-icon[data-open="${id}"]`).forEach(b => b.classList.add("active"));
  }

  function closeWindow(id){
    const win = openWindows[id];
    if (!win) return;
    win.classList.remove("open");
    win.classList.add("closing");
    playClose();
    setTimeout(() => {
      win.remove();
      delete openWindows[id];
      if (Object.keys(openWindows).length === 0) overlay.classList.remove("has-windows");
    }, 380);
    document.querySelectorAll(`.dock-icon[data-open="${id}"]`).forEach(b => b.classList.remove("active"));
  }

  function bringToFront(win){
    win.style.zIndex = ++zTop;
  }

  function makeDraggable(win){
    const head = win.querySelector(".win-head");
    if (!head) return;
    let dragging = false, sx=0, sy=0, ox=0, oy=0;
    head.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      dragging = true;
      const rect = win.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY;
      ox = rect.left; oy = rect.top;
      win.style.left = ox + "px"; win.style.top = oy + "px";
      win.style.transform = "scale(1)";
      win.style.margin = "0";
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      win.style.left = (ox+dx) + "px";
      win.style.top = (oy+dy) + "px";
    });
    window.addEventListener("mouseup", () => dragging = false);
  }

  // bind dock + hero buttons
  document.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => { openWindow(btn.dataset.open); playClick(); });
  });

  // close overlay background click (only when clicking empty overlay area)
  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay){
      Object.keys(openWindows).forEach(closeWindow);
    }
  });

  // ESC to close topmost
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape"){
      const ids = Object.keys(openWindows);
      if (ids.length) closeWindow(ids[ids.length-1]);
    }
  });

  /* ---------------------------------------------------------
     11. POPULATE WINDOW CONTENT (per id)
  --------------------------------------------------------- */
  function populateWindow(id, win){
    if (id === "skills") renderSkills(win);
    if (id === "projects") renderProjects(win);
    if (id === "certs") renderCerts(win);
    if (id === "coding") renderCoding(win);
    if (id === "education") renderEducation(win);
    if (id === "events") renderEvents(win);
    if (id === "contact") bindContactForm(win);
  }

  function renderSkills(win){
    const grid = win.querySelector("#skillsGrid");
    grid.innerHTML = SKILLS.map(s => `
      <div class="skill-card">
        <div class="skill-head">
          <span class="skill-name"><span class="skill-icon" style="background:${s.color}"></span>${s.name}</span>
          <span class="skill-pct">${s.pct}%</span>
        </div>
        <div class="skill-bar-track"><div class="skill-bar-fill" data-pct="${s.pct}" style="background:linear-gradient(90deg,${s.color},#ff4fd8)"></div></div>
      </div>
    `).join("");
    requestAnimationFrame(() => {
      setTimeout(() => {
        grid.querySelectorAll(".skill-bar-fill").forEach(el => {
          el.style.width = el.dataset.pct + "%";
        });
      }, 80);
    });
  }

  function renderProjects(win){
    const grid = win.querySelector("#projectsGrid");
    grid.innerHTML = PROJECTS.map((p,i) => `
      <div class="proj-card" data-idx="${i}">
        <div class="proj-thumb" style="background:${p.bg}">${p.emoji}</div>
        <div class="proj-body">
          <h3 class="proj-title">${p.title}</h3>
          <div class="proj-tech">${p.tech.map(t=>`<span class="tech-tag">${t}</span>`).join("")}</div>
          <p class="proj-desc">${p.short}</p>
          <div class="proj-more">View details →</div>
        </div>
      </div>
    `).join("");

    grid.querySelectorAll(".proj-card").forEach(card => {
      card.addEventListener("click", () => {
        playClick();
        const p = PROJECTS[card.dataset.idx];
        const tpl = document.getElementById("tpl-project-detail").content.cloneNode(true);
        const detail = document.createElement("div");
        detail.appendChild(tpl);
        const root = detail.firstElementChild;
        win.querySelector(".win-body").style.position = "relative";
        root.querySelector(".pd-img").style.background = p.bg;
        root.querySelector(".pd-img").textContent = p.emoji;
        root.querySelector(".pd-title").textContent = p.title;
        root.querySelector(".pd-tech").innerHTML = p.tech.map(t=>`<span class="tech-tag">${t}</span>`).join("");
        root.querySelector(".pd-desc").textContent = p.desc;
        win.querySelector(".win-body").appendChild(root);
        requestAnimationFrame(() => root.classList.add("show"));
        root.querySelector("[data-close-detail]").addEventListener("click", () => {
          root.classList.remove("show");
          setTimeout(() => root.remove(), 380);
        });
      });
    });
  }

  function renderCerts(win){
    const grid = win.querySelector("#certsGrid");
    grid.innerHTML = CERTS.map((c,i) => `
      <div class="cert-card" data-idx="${i}">
        <div class="cert-badge">${c.icon}</div>
        <div class="cert-name">${c.name}</div>
        <div class="cert-score">${c.score}</div>
      </div>
    `).join("");
    grid.querySelectorAll(".cert-card").forEach(card => {
      card.addEventListener("click", () => {
        playClick();
        const c = CERTS[card.dataset.idx];
        const tpl = document.getElementById("tpl-cert-modal").content.cloneNode(true);
        const wrap = document.createElement("div");
        wrap.style.cssText = "position:fixed;inset:0;z-index:600;display:flex;align-items:center;justify-content:center;background:rgba(4,4,10,.6);backdrop-filter:blur(6px);";
        const box = document.createElement("div");
        box.style.cssText = "background:var(--bg2);border:1px solid var(--border);border-radius:20px;max-width:360px;width:90%;box-shadow:0 30px 80px -20px rgba(0,0,0,.7);";
        box.appendChild(tpl);
        box.querySelector(".cert-modal-badge").textContent = c.icon;
        box.querySelector(".cert-modal-title").textContent = c.name;
        box.querySelector(".cert-modal-score").textContent = "Score: " + c.score;
        wrap.appendChild(box);
        document.body.appendChild(wrap);
        const closeModal = () => wrap.remove();
        box.querySelector("[data-close-cert]").addEventListener("click", closeModal);
        wrap.addEventListener("mousedown", (e) => { if (e.target === wrap) closeModal(); });
      });
    });
  }

  function renderCoding(win){
    const grid = win.querySelector("#statsGrid");
    grid.innerHTML = STATS.map(s => `
      <div class="stat-card">
        <div class="stat-num" data-target="${s.num}">0</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join("");
    grid.querySelectorAll(".stat-num").forEach(el => animateCount(el));
    drawBarChart(win.querySelector("#codingChart"));
  }

  function animateCount(el){
    const target = parseInt(el.dataset.target,10);
    const dur = 1400;
    const start = performance.now();
    function step(now){
      const t = Math.min(1, (now-start)/dur);
      const eased = 1 - Math.pow(1-t, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(step);
  }

  function drawBarChart(canvasEl){
    if (!canvasEl) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvasEl.getBoundingClientRect();
    canvasEl.width = (rect.width || canvasEl.parentElement.clientWidth) * dpr;
    canvasEl.height = 160 * dpr;
    const c = canvasEl.getContext("2d");
    c.scale(dpr,dpr);
    const w = canvasEl.width/dpr, h = 160;
    const data = STATS.map(s => s.num);
    const max = Math.max(...data);
    const barW = (w/data.length) * 0.45;
    const gap = (w/data.length);
    const colorsBar = ["#4f8dff","#a259ff","#2fe6e6","#ff4fd8"];

    let progress = 0;
    function frame(){
      c.clearRect(0,0,w,h);
      progress = Math.min(1, progress + 0.025);
      data.forEach((val,i) => {
        const barH = (val/max) * (h-30) * progress;
        const x = gap*i + gap/2 - barW/2;
        const y = h - barH - 20;
        const grad = c.createLinearGradient(0,y,0,h-20);
        grad.addColorStop(0, colorsBar[i % colorsBar.length]);
        grad.addColorStop(1, "rgba(255,255,255,0.05)");
        c.fillStyle = grad;
        roundRect(c, x, y, barW, barH, 6);
        c.fill();
        c.fillStyle = "#9aa0c3";
        c.font = "10px JetBrains Mono, monospace";
        c.textAlign = "center";
        c.fillText(STATS[i].label.split(" ")[0], gap*i+gap/2, h-6);
      });
      if (progress < 1) requestAnimationFrame(frame);
    }
    frame();
  }
  function roundRect(ctx,x,y,w,h,r){
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.arcTo(x+w,y,x+w,y+h,r);
    ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);
    ctx.arcTo(x,y,x+w,y,r);
    ctx.closePath();
  }

  function renderEducation(win){
    const tl = win.querySelector("#eduTimeline");
    tl.innerHTML = EDUCATION.map(e => `
      <div class="tl-item">
        <span class="tl-dot"></span>
        <div class="tl-card">
          <div class="tl-title">${e.title}</div>
          <div class="tl-meta">${e.meta}</div>
          <div class="tl-desc">${e.desc}</div>
        </div>
      </div>
    `).join("");
  }

  function renderEvents(win){
    const grid = win.querySelector("#eventsGrid");
    grid.innerHTML = EVENTS.map(ev => `
      <div class="event-card">
        <div class="event-title">${ev.title}</div>
        <div class="event-place">📍 ${ev.place}</div>
        <p class="proj-desc" style="margin-top:8px;">${ev.desc}</p>
      </div>
    `).join("");
  }

  function bindContactForm(win){
    const form = win.querySelector("#contactForm");
    const note = win.querySelector("#formNote");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      note.textContent = "Message captured locally — connect a backend to send it live. Thank you!";
      playOpen();
      showToast("Message ready — thanks for reaching out!");
      form.reset();
    });
  }

  /* ---------------------------------------------------------
     12. OPEN ABOUT BY DEFAULT? — no, keep desktop clean on load.
  --------------------------------------------------------- */

})();
