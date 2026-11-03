

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', onScroll);
onScroll();

function setMenu(isOpen) {
  drawer.classList.toggle('open', isOpen);
  overlay.classList.toggle('show', isOpen);
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
}

hamburger.addEventListener('click', () => setMenu(!drawer.classList.contains('open')));
overlay.addEventListener('click', () => setMenu(false));

// close the drawer whenever a link inside it is tapped
drawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});




const roles = ['Freelancer', 'Developer', 'YouTuber', 'IoT Builder', 'AI Explorer'];
const roleEl = document.getElementById('role');
let roleIndex = 0;

setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;

  // reset the animation so it plays again for the new word
  roleEl.style.animation = 'none';
  void roleEl.offsetHeight;

  roleEl.textContent = roles[roleIndex];
  roleEl.style.animation = 'slideIn 0.5s ease forwards';
}, 2200);




const projects = [
  {
    icon: '🏥',
    title: 'AAGIS',
    subtitle: 'AI-Powered Health Monitoring',
    desc: 'An intelligent health monitoring system that tracks vital signs, detects abnormal heart conditions, and provides emergency SOS alerts with location integration.',
    tags: ['Flutter', 'Firebase', 'ESP32', 'IoT', 'AI'],
    color: '#ff4d8d',
    number: '01'
  },
  {
    icon: '🛡️',
    title: 'SHADOW',
    subtitle: 'Smart Women Safety System',
    desc: 'A smart personal safety platform featuring Shadow Mode, emergency triggers, trusted contacts, and offline emergency communication.',
    tags: ['Flutter', 'React', 'Firebase', 'IoT', 'AI'],
    color: '#00a6ff',
    number: '02'
  },
  {
    icon: '🚨',
    title: 'RESQSYNC',
    subtitle: 'Disaster Management & Rescue',
    desc: 'An intelligent disaster response ecosystem connecting rescue teams, volunteers, and authorities through offline communication and resource coordination.',
    tags: ['React', 'Python', 'IoT', 'AI', 'Robotics'],
    color: '#ff5555',
    number: '03'
  },
  {
    icon: '🐶',
    title: 'AptiPup',
    subtitle: 'AI-Powered Aptitude Learning',
    desc: 'An interactive aptitude learning platform featuring personalized learning, mock tests, performance analytics, and an AI-powered learning companion.',
    tags: ['React', 'FastAPI', 'Python', 'ML', 'Firebase'],
    color: '#8b5cf6',
    number: '04'
  },
  {
    icon: '⚙️',
    title: 'MACHINOVA',
    subtitle: 'AI-Based Predictive Maintenance',
    desc: 'An intelligent industrial monitoring platform that analyzes machine sensor data, predicts potential failures, and supports preventive maintenance.',
    tags: ['React', 'FastAPI', 'Python', 'ESP32', 'ML'],
    color: '#00bd8b',
    number: '05'
  }
];

const card = document.getElementById('project-card');
const indicatorsBox = document.getElementById('indicators');
let current = 0;

// one little bar per project under the card
projects.forEach((project, i) => {
  const dot = document.createElement('button');
  dot.className = 'indicator';
  dot.setAttribute('aria-label', 'Show ' + project.title);
  dot.addEventListener('click', () => showProject(i));
  indicatorsBox.appendChild(dot);
});

function showProject(index) {
  current = index;
  const p = projects[current];

  card.style.setProperty('--accent', p.color);
  document.getElementById('project-icon').textContent = p.icon;
  document.getElementById('project-visual-icon').textContent = p.icon;
  document.getElementById('project-title').textContent = p.title;
  document.getElementById('project-subtitle').textContent = p.subtitle;
  document.getElementById('project-desc').textContent = p.desc;
  document.getElementById('project-number').textContent = p.number;
  document.getElementById('project-count').textContent = p.number + ' / 0' + projects.length;

  const tagsBox = document.getElementById('project-tags');
  tagsBox.innerHTML = '';
  p.tags.forEach((tag) => {
    const span = document.createElement('span');
    span.textContent = tag;
    tagsBox.appendChild(span);
  });

  indicatorsBox.querySelectorAll('.indicator').forEach((dot, i) => {
    dot.classList.toggle('active', i === current);
  });

  // replay the slide-in animation on the card
  card.style.animation = 'none';
  void card.offsetHeight;
  card.style.animation = '';
}

document.getElementById('next-btn').addEventListener('click', () => {
  showProject((current + 1) % projects.length);
});

document.getElementById('prev-btn').addEventListener('click', () => {
  showProject((current - 1 + projects.length) % projects.length);
});

showProject(0);


/* ---------- contact form---------- */

const form = document.getElementById('contact-form');
const sendBtn = document.getElementById('send-btn');

function setStatus(status) {
  sendBtn.className = 'send-btn' + (status === 'idle' ? '' : ' ' + status);
  sendBtn.disabled = status === 'loading';
  sendBtn.innerHTML = '';

  if (status === 'idle') sendBtn.textContent = 'Send Message →';
  if (status === 'sent') sendBtn.textContent = 'Message Sent ✅';
  if (status === 'failed') sendBtn.textContent = 'Failed, try again ❌';
  if (status === 'loading') {
    const spinner = document.createElement('span');
    spinner.className = 'btn-spinner';
    sendBtn.appendChild(spinner);
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  setStatus('loading');

  // give up if EmailJS doesn't answer in 6 seconds
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: 'service_34xwzpi',
        template_id: 'template_366r5yh',
        user_id: 'corO8D2QGGaIOVAqH',
        template_params: {
          name: form.elements.name.value,
          email: form.elements.email.value,
          message: form.elements.message.value
        }
      })
    });

    if (res.ok) {
      setStatus('sent');
      form.reset();
    } else {
      setStatus('failed');
    }
  } catch (err) {
    setStatus('failed');
  }

  clearTimeout(timer);
  setTimeout(() => setStatus('idle'), 3000);
});


/* ---------- particle background ---------- */

const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const mouse = { x: null, y: null, radius: 120 };

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

document.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

// the line-drawing loop checks every pair, so keep it lighter on phones
const PARTICLE_COUNT = window.innerWidth < 768 ? 250 : 620;
const LINK_DISTANCE = 120;

function Particle() {
  this.x = Math.random() * canvas.width;
  this.y = Math.random() * canvas.height;
  this.size = Math.random() * 2 + 0.5;
  this.speedX = (Math.random() - 0.5) * 0.4;
  this.speedY = (Math.random() - 0.5) * 0.4;

  const opacity = Math.random() * 0.5 + 0.1;
  this.color = Math.random() > 0.5
    ? 'rgba(0, 229, 255, ' + opacity + ')'
    : 'rgba(123, 97, 255, ' + opacity + ')';
}

Particle.prototype.update = function () {
  this.x += this.speedX;
  this.y += this.speedY;

  // wrap around the edges
  if (this.x < 0) this.x = canvas.width;
  if (this.x > canvas.width) this.x = 0;
  if (this.y < 0) this.y = canvas.height;
  if (this.y > canvas.height) this.y = 0;

  // push away from the cursor
  if (mouse.x !== null) {
    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < mouse.radius) {
      const force = (mouse.radius - dist) / mouse.radius;
      const angle = Math.atan2(dy, dx);
      this.x += Math.cos(angle) * force * 3;
      this.y += Math.sin(angle) * force * 3;
    }
  }
};

Particle.prototype.draw = function () {
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
  ctx.fillStyle = this.color;
  ctx.fill();
};

const particles = [];
for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push(new Particle());
}

function drawLinks() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < LINK_DISTANCE) {
        const alpha = (1 - dist / LINK_DISTANCE) * 0.15;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = 'rgba(0, 229, 255, ' + alpha + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  drawLinks();

  requestAnimationFrame(animate);
}

animate();
