/* ============================================================
   NOVA PORTFOLIO — script.js
   Author: Alex Nova
   Description: All JavaScript for the portfolio website
   Requires: Three.js r128 (loaded before this file)
   ============================================================ */

/* ============================================================
   LOADER
   ============================================================ */
let pct = 0;
const lbar   = document.getElementById('lbar');
const lpct   = document.getElementById('lpct');
const lword  = document.getElementById('lword');
const loader = document.getElementById('loader');

const lWords = ['NOVA', 'CODE', 'ART', 'BUILD', 'CREATE', 'DESIGN'];
let lwi = 0;

const lwInt = setInterval(() => {
  lwi = (lwi + 1) % lWords.length;
  lword.textContent = lWords[lwi];
}, 280);

const lInt = setInterval(() => {
  pct += Math.random() * 15;
  if (pct >= 100) {
    pct = 100;
    clearInterval(lInt);
    clearInterval(lwInt);
    lword.textContent = "LET'S GO";
    setTimeout(() => {
      loader.classList.add('gone');
      initAll();
    }, 600);
  }
  lbar.style.width = pct + '%';
  lpct.textContent  = Math.round(pct) + '%';
}, 80);

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cur     = document.getElementById('cur');
const curRing = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  curRing.style.left = rx + 'px';
  curRing.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .proj-card, .srv-card, .testi-card, .s-pill').forEach(el => {
  el.addEventListener('mouseenter', () => cur.classList.add('big'));
  el.addEventListener('mouseleave', () => cur.classList.remove('big'));
});

/* ============================================================
   MOBILE MENU
   ============================================================ */
const hamBtn  = document.getElementById('ham');
const mobMenu = document.getElementById('mob-menu');

hamBtn.addEventListener('click', () => {
  hamBtn.classList.toggle('open');
  mobMenu.classList.toggle('open');
});

mobMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamBtn.classList.remove('open');
    mobMenu.classList.remove('open');
  });
});

/* ============================================================
   MARQUEE TICKER
   ============================================================ */
const mItems = [
  'Three.js', 'WebGL', 'React', 'Next.js', 'Node.js',
  'GSAP', 'TypeScript', 'Blender', 'GLSL', 'Figma', 'UI/UX'
];

const marq = document.getElementById('marq');
marq.innerHTML = (mItems.map(t => `<div class="m-item">${t}<span>✦</span></div>`).join('')).repeat(4);

/* ============================================================
   TYPEWRITER EFFECT
   ============================================================ */
const phrases = [
  '3D Web Experiences',
  'Interactive Universes',
  'Full-Stack Systems',
  'Creative Interfaces',
  'Immersive Worlds'
];

let pi = 0, ci = 0, del = false;
const tw = document.getElementById('tw');

function type() {
  const current = phrases[pi];
  if (!del) {
    tw.textContent = current.slice(0, ++ci);
    if (ci === current.length) { del = true; setTimeout(type, 1800); return; }
  } else {
    tw.textContent = current.slice(0, --ci);
    if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(type, del ? 50 : 90);
}

/* ============================================================
   COUNT-UP ANIMATION
   ============================================================ */
function countUp(el, target, duration = 1800) {
  let start = 0;
  const step = target / duration * 16;
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.round(start);
    }
  }, 16);
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const rvObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vi'); });
}, { threshold: 0.1 });

document.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

/* ============================================================
   SERVICE CARD — RADIAL GLOW FOLLOWS MOUSE
   ============================================================ */
document.querySelectorAll('.srv-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left)  / r.width  * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top)   / r.height * 100) + '%');
  });
});

/* ============================================================
   THREE.JS — HERO GALAXY BACKGROUND
   ============================================================ */
function buildHero() {
  const canvas = document.getElementById('bg-canvas');
  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));

  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000);
  C.position.z = 5;

  function rez() {
    R.setSize(innerWidth, innerHeight);
    C.aspect = innerWidth / innerHeight;
    C.updateProjectionMatrix();
  }
  rez();
  addEventListener('resize', rez);

  /* ── Central icosahedron sphere ── */
  const sGeo = new THREE.IcosahedronGeometry(2, 4);
  const sMat = new THREE.MeshPhongMaterial({
    color: 0x050210, emissive: 0xff2d78, emissiveIntensity: 0.08,
    transparent: true, opacity: 0.9, shininess: 40
  });
  const sphere = new THREE.Mesh(sGeo, sMat);
  S.add(sphere);

  /* ── Dual wireframe layers ── */
  S.add(new THREE.Mesh(
    new THREE.IcosahedronGeometry(2, 4),
    new THREE.MeshBasicMaterial({ color: 0xff2d78, wireframe: true, transparent: true, opacity: 0.07 })
  ));
  S.add(new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.5, 2),
    new THREE.MeshBasicMaterial({ color: 0x00f5d4, wireframe: true, transparent: true, opacity: 0.05 })
  ));

  /* ── Orbital rings ── */
  function addRing(radius, color, rotX, rotY) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.005, 8, 200),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.3 })
    );
    mesh.rotation.x = rotX;
    mesh.rotation.y = rotY;
    S.add(mesh);
    return mesh;
  }
  const ring1 = addRing(2.8, 0xff2d78, 1.2, 0.3);
  const ring2 = addRing(3.3, 0x00f5d4, 0.5, 1.1);
  const ring3 = addRing(3.8, 0xf5c518, 1.8, 0.7);

  /* ── Galaxy particle field ── */
  const N = 8000;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const palette = [[1, 0.18, 0.47], [0, 0.96, 0.83], [0.96, 0.77, 0.09]];

  for (let i = 0; i < N; i++) {
    const r  = 4 + Math.random() * 8;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3]     = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
    pos[i * 3 + 2] = r * Math.cos(ph);
    const p = palette[Math.floor(Math.random() * palette.length)];
    col[i * 3] = p[0]; col[i * 3 + 1] = p[1]; col[i * 3 + 2] = p[2];
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color',    new THREE.BufferAttribute(col, 3));
  S.add(new THREE.Points(pGeo, new THREE.PointsMaterial({
    size: 0.04, vertexColors: true, transparent: true, opacity: 0.7
  })));

  /* ── Floating glowing orbs ── */
  const smalls = [];
  for (let i = 0; i < 14; i++) {
    const colors = [0xff2d78, 0x00f5d4, 0xf5c518];
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.04 + Math.random() * 0.07, 8, 8),
      new THREE.MeshBasicMaterial({ color: colors[i % 3], transparent: true, opacity: 0.85 })
    );
    const radius = 2.2 + Math.random() * 1.8;
    const angle  = Math.random() * Math.PI * 2;
    m.position.set(radius * Math.cos(angle), (Math.random() - 0.5) * 2.5, radius * Math.sin(angle));
    m.userData = { by: m.position.y, spd: 0.5 + Math.random(), off: Math.random() * Math.PI * 2 };
    S.add(m);
    smalls.push(m);
  }

  /* ── Lighting ── */
  S.add(new THREE.AmbientLight(0xffffff, 0.1));
  const pl1 = new THREE.PointLight(0xff2d78, 3, 15); pl1.position.set( 4,  4,  4); S.add(pl1);
  const pl2 = new THREE.PointLight(0x00f5d4, 2, 15); pl2.position.set(-4, -3, -4); S.add(pl2);

  /* ── Mouse parallax ── */
  let tx = 0, ty = 0;
  document.addEventListener('mousemove', e => {
    tx = (e.clientX / innerWidth  - 0.5) * 0.6;
    ty = (e.clientY / innerHeight - 0.5) * 0.6;
  });

  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.003;
    sphere.rotation.y = t * 0.3;
    sphere.rotation.x = t * 0.15;
    ring1.rotation.z  = t * 0.4;
    ring2.rotation.x  = t * 0.2; ring2.rotation.z = -t * 0.3;
    ring3.rotation.y  = t * 0.15; ring3.rotation.z = t * 0.1;
    smalls.forEach(m => {
      m.position.y = m.userData.by + Math.sin(t * m.userData.spd + m.userData.off) * 0.3;
      m.rotation.y += 0.02;
    });
    S.rotation.y += (tx - S.rotation.y) * 0.04;
    S.rotation.x += (ty - S.rotation.x) * 0.04;
    R.render(S, C);
  })();
}

/* ============================================================
   THREE.JS — ABOUT DNA HELIX
   ============================================================ */
function buildAbout() {
  const canvas = document.getElementById('about-canvas3d');
  if (!canvas) return;

  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));

  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  C.position.z = 4.5;

  function rez() {
    const w = canvas.clientWidth, h = canvas.clientHeight || 460;
    R.setSize(w, h, false);
    C.aspect = w / h;
    C.updateProjectionMatrix();
  }
  rez();
  addEventListener('resize', rez);

  /* ── DNA double helix ── */
  const N = 22;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 4;
    const y = (i / N) * 4.5 - 2.25;

    /* Node 1 (pink strand) */
    const n1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff2d78, transparent: true, opacity: 0.9 })
    );
    n1.position.set(Math.cos(a) * 1.2, y, Math.sin(a) * 1.2);
    S.add(n1);

    /* Node 2 (cyan strand) */
    const n2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x00f5d4, transparent: true, opacity: 0.9 })
    );
    n2.position.set(Math.cos(a + Math.PI) * 1.2, y, Math.sin(a + Math.PI) * 1.2);
    S.add(n2);

    /* Connecting bar */
    const dir = new THREE.Vector3().subVectors(n2.position, n1.position);
    const len = dir.length();
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.006, len, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 })
    );
    bar.position.copy(n1.position).addScaledVector(dir, 0.5);
    bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    S.add(bar);
  }

  S.add(new THREE.AmbientLight(0xffffff, 0.3));
  const pl1 = new THREE.PointLight(0xff2d78, 3, 10); pl1.position.set( 2,  2,  2); S.add(pl1);
  const pl2 = new THREE.PointLight(0x00f5d4, 2, 10); pl2.position.set(-2,  0, -2); S.add(pl2);

  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.006;
    S.rotation.y = t * 0.3;
    R.render(S, C);
  })();
}

/* ============================================================
   THREE.JS — PROJECT CARD SCENES
   ============================================================ */
function buildProject(id, c1, c2, type) {
  const canvas = document.getElementById(id);
  if (!canvas) return;

  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));

  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  C.position.z = 5;

  function rez() {
    const w = canvas.clientWidth, h = canvas.clientHeight || 260;
    R.setSize(w, h, false);
    C.aspect = w / h;
    C.updateProjectionMatrix();
  }
  rez();
  addEventListener('resize', rez);

  let mesh, wire;

  /* ── TorusKnot ── */
  if (type === 'knot') {
    mesh = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1, 0.3, 180, 20),
      new THREE.MeshPhongMaterial({ color: 0x05020f, emissive: c1, emissiveIntensity: 0.4, shininess: 80 })
    );
    wire = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1, 0.3, 180, 20),
      new THREE.MeshBasicMaterial({ color: c1, wireframe: true, transparent: true, opacity: 0.18 })
    );

  /* ── Concentric rings ── */
  } else if (type === 'rings') {
    mesh = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const tm = new THREE.Mesh(
        new THREE.TorusGeometry(0.4 + i * 0.22, 0.025, 12, 80),
        new THREE.MeshBasicMaterial({ color: [c1, c2, 0xf5c518, c1, c2][i], transparent: true, opacity: 0.75 })
      );
      tm.rotation.x = i * 0.4;
      tm.rotation.y = i * 0.6;
      mesh.add(tm);
    }
    wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.3, 0),
      new THREE.MeshBasicMaterial({ color: c1, wireframe: true, transparent: true, opacity: 0.1 })
    );

  /* ── Dot sphere ── */
  } else {
    mesh = new THREE.Group();
    for (let i = 0; i < 50; i++) {
      const a = i / 50 * Math.PI * 2;
      const r = 1.2 + Math.sin(i * 0.5) * 0.35;
      const sm = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 6, 6),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? c1 : c2, transparent: true, opacity: 0.9 })
      );
      sm.position.set(r * Math.cos(a), Math.sin(i * 0.3) * 0.6, r * Math.sin(a));
      mesh.add(sm);
    }
    wire = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.9, 0),
      new THREE.MeshBasicMaterial({ color: c1, wireframe: true, transparent: true, opacity: 0.12 })
    );
  }

  S.add(mesh);
  S.add(wire);

  /* ── Particle cloud ── */
  const pb = new Float32Array(300 * 3);
  for (let i = 0; i < 300; i++) {
    pb[i * 3]     = (Math.random() - 0.5) * 8;
    pb[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pb[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const pG = new THREE.BufferGeometry();
  pG.setAttribute('position', new THREE.BufferAttribute(pb, 3));
  S.add(new THREE.Points(pG, new THREE.PointsMaterial({ color: c1, size: 0.028, transparent: true, opacity: 0.4 })));

  /* ── Lighting ── */
  S.add(new THREE.AmbientLight(0xffffff, 0.2));
  const pl1 = new THREE.PointLight(c1, 4, 12); pl1.position.set( 3,  3,  3); S.add(pl1);
  const pl2 = new THREE.PointLight(c2, 2, 12); pl2.position.set(-3, -2, -3); S.add(pl2);

  /* ── Hover speed-up ── */
  let t = 0, hov = false;
  canvas.closest('.proj-card').addEventListener('mouseenter', () => hov = true);
  canvas.closest('.proj-card').addEventListener('mouseleave', () => hov = false);

  (function animate() {
    requestAnimationFrame(animate);
    t += hov ? 0.014 : 0.005;
    mesh.rotation.x = t * 0.4;  mesh.rotation.y = t * 0.6;
    wire.rotation.x = -t * 0.3; wire.rotation.y = t * 0.4;
    R.render(S, C);
  })();
}

/* ============================================================
   THREE.JS — CONTACT PARTICLE BACKGROUND
   ============================================================ */
function buildContact() {
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;

  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 1.5));

  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(60, 2, 0.1, 200);
  C.position.z = 8;

  function rez() {
    const el = canvas.parentElement;
    R.setSize(el.clientWidth, el.clientHeight, false);
    C.aspect = el.clientWidth / el.clientHeight;
    C.updateProjectionMatrix();
  }
  rez();
  addEventListener('resize', rez);

  /* ── Drifting particles ── */
  const N = 3000;
  const pb = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pb[i * 3]     = (Math.random() - 0.5) * 30;
    pb[i * 3 + 1] = (Math.random() - 0.5) * 20;
    pb[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  const pG = new THREE.BufferGeometry();
  pG.setAttribute('position', new THREE.BufferAttribute(pb, 3));
  const pts = new THREE.Points(pG, new THREE.PointsMaterial({ color: 0xff2d78, size: 0.04, transparent: true, opacity: 0.35 }));
  S.add(pts);

  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.002;
    pts.rotation.y = t;
    R.render(S, C);
  })();
}

/* ============================================================
   INIT ALL  —  called after loader finishes
   ============================================================ */
function initAll() {
  /* Build all Three.js scenes */
  buildHero();
  buildAbout();
  buildProject('pc1', 0xff2d78, 0x00f5d4, 'knot');
  buildProject('pc2', 0x00f5d4, 0xf5c518, 'rings');
  buildProject('pc3', 0xf5c518, 0xff2d78, 'dots');
  buildContact();

  /* Trigger reveal for already-visible elements */
  document.querySelectorAll('.rv').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('vi');
  });

  /* Start typewriter & count-up animations */
  setTimeout(() => {
    type();
    countUp(document.getElementById('cn1'), 60);
    countUp(document.getElementById('cn2'), 40, 1600);
    countUp(document.getElementById('cn3'),  5, 1400);
  }, 400);
}
