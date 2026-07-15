/**
 * APRATIM - Event Configuration Data
 * Edit these arrays to update the event details on the website.
 */

// 1. Event Date & Time (Format: YYYY-MM-DDTHH:MM:SS)
const EVENT_DATE = "2026-08-15T10:00:00"; 

// 2. Timeline / Schedule Data
const timelineData = [
  { time: "10:00 AM", title: "Inaugural Ceremony", desc: "Lighting of the lamp and welcome address.", icon: "fa-solid fa-microphone" },
  { time: "10:40 AM", title: "Round 1 Performances", desc: "First set of solo and group acts hit the stage.", icon: "fa-solid fa-music" },
  { time: "01:00 PM", title: "Lunch Break", desc: "Networking and refreshments.", icon: "fa-solid fa-utensils" },
  { time: "02:00 PM", title: "Round 2 Performances", desc: "The remaining finalists perform.", icon: "fa-solid fa-star" },
  { time: "05:00 PM", title: "Prize Distribution", desc: "Announcing the winners and presenting awards.", icon: "fa-solid fa-trophy" },
  { time: "05:30 PM", title: "Closing Ceremony", desc: "Vote of thanks and final celebrations.", icon: "fa-solid fa-flag-checkered" }
];

// 3. Categories Data
const categoriesData = [
  { id: "singing", title: "Singing", desc: "Solo or duet vocal performances across any genre.", icon: "fa-solid fa-microphone-lines" },
  { id: "dancing", title: "Dancing", desc: "Showcase your moves. Classical, western, or hip-hop.", icon: "fa-solid fa-shoe-prints" },
  { id: "standup", title: "Stand-up Comedy", desc: "Bring the house down with your best tight five.", icon: "fa-solid fa-masks-theater" },
  { id: "instrumental", title: "Instrumental", desc: "Let your instruments do the talking.", icon: "fa-solid fa-guitar" },
  { id: "drama", title: "Drama & Skit", desc: "Theatrical performances and expressive storytelling.", icon: "fa-solid fa-people-group" },
  { id: "misc", title: "Other Talents", desc: "Beatboxing, mimicry, magic, and everything else.", icon: "fa-solid fa-wand-magic-sparkles" }
];

// 4. Judges Data (Optional)
const judgesData = [
  { name: "Person 1", role: "Head of Cultural Comm", img: "fa-solid fa-user-tie" },
  { name: "Person 2", role: "Alumni / Musician", img: "fa-solid fa-user-music" },
  { name: "Person 3", role: "Choreographer", img: "fa-solid fa-user-astronaut" }
];

/**
 * CORE LOGIC & INITIALIZATION
 */
document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  renderTimeline();
  renderCategories();
  renderJudges();
  populateCategoryDropdown();
  setupCountdown();
  setupMarquee();
  setupScrollAnimations();
  setupForm();
  setupNavbar();
  initSpotlightCursor();
  initFomoNotifications();
});

// --- Particle Background Canvas ---
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * 1 - 0.5;
      this.color = Math.random() > 0.5 ? 'rgba(255, 0, 85, 0.5)' : 'rgba(0, 240, 255, 0.5)';
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if (this.x > width) this.x = 0;
      if (this.x < 0) this.x = width;
      if (this.y > height) this.y = 0;
      if (this.y < 0) this.y = height;
    }
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw subtle spotlight overlay
    const gradient = ctx.createRadialGradient(width/2, 0, 10, width/2, height/2, width);
    gradient.addColorStop(0, 'rgba(255, 204, 0, 0.05)');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// --- Dynamic Rendering ---
function renderTimeline() {
  const container = document.getElementById('timeline-container');
  container.innerHTML = timelineData.map((item, index) => `
    <div class="timeline-item scroll-anim" style="transition-delay: ${index * 0.1}s">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <span class="time-badge"><i class="${item.icon}"></i> ${item.time}</span>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="text-muted">${item.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderCategories() {
  const container = document.getElementById('categories-container');
  container.innerHTML = categoriesData.map((cat, index) => `
    <div class="category-card scroll-anim" style="transition-delay: ${index * 0.1}s">
      <i class="${cat.icon} cat-icon"></i>
      <h3 class="cat-title">${cat.title}</h3>
      <p class="cat-desc">${cat.desc}</p>
    </div>
  `).join('');
}

function renderJudges() {
  const container = document.getElementById('judges-container');
  container.innerHTML = judgesData.map((judge, index) => `
    <div class="judge-card scroll-anim" style="transition-delay: ${index * 0.1}s">
      <div class="judge-img-placeholder">
        <i class="${judge.img}"></i>
      </div>
      <div class="judge-info">
        <h3 class="judge-name">${judge.name}</h3>
        <span class="judge-role">${judge.role}</span>
      </div>
    </div>
  `).join('');
}

function populateCategoryDropdown() {
  const select = document.getElementById('talentCategory');
  categoriesData.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat.id;
    option.textContent = cat.title;
    select.appendChild(option);
  });
}

// --- Countdown Timer ---
function setupCountdown() {
  const eventTime = new Date(EVENT_DATE).getTime();
  
  const elDays = document.getElementById('days');
  const elHours = document.getElementById('hours');
  const elMins = document.getElementById('minutes');
  const elSecs = document.getElementById('seconds');

  function update() {
    const now = new Date().getTime();
    const diff = eventTime - now;

    if (diff <= 0) {
      elDays.textContent = '00';
      elHours.textContent = '00';
      elMins.textContent = '00';
      elSecs.textContent = '00';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    elDays.textContent = d < 10 ? '0' + d : d;
    elHours.textContent = h < 10 ? '0' + h : h;
    elMins.textContent = m < 10 ? '0' + m : m;
    
    // Quick flip animation for seconds
    if(elSecs.textContent !== (s < 10 ? '0' + s : s).toString()) {
        elSecs.textContent = s < 10 ? '0' + s : s;
        elSecs.style.transform = 'scale(1.1)';
        elSecs.style.color = 'var(--accent-magenta)';
        setTimeout(() => {
            elSecs.style.transform = 'scale(1)';
            elSecs.style.color = 'var(--text-main)';
        }, 150);
    }
  }
  
  setInterval(update, 1000);
  update();
}

// --- Marquee Duplication ---
function setupMarquee() {
  const marquees = document.querySelectorAll('.marquee-content');
  marquees.forEach(m => {
    const clone = m.innerHTML;
    // Duplicate 4 times for seamless infinite loop on ultra-wide screens
    m.innerHTML = clone + clone + clone + clone;
  });
}

// --- Scroll Animations ---
function setupScrollAnimations() {
  const elements = document.querySelectorAll('.scroll-anim');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

// --- Form Logic ---
function setupForm() {
  const form = document.getElementById('registration-form');
  const successMsg = document.getElementById('form-success');
  const radioSolo = document.querySelector('input[value="Solo"]');
  const radioTeam = document.querySelector('input[value="Team"]');
  const teamGroup = document.getElementById('teamMembersGroup');
  const teamInput = document.getElementById('teamMembers');

  // Toggle Team Members Input
  radioTeam.addEventListener('change', () => {
    teamGroup.classList.remove('hidden');
    teamInput.setAttribute('required', 'true');
  });
  
  radioSolo.addEventListener('change', () => {
    teamGroup.classList.add('hidden');
    teamInput.removeAttribute('required');
  });

  // Submit Handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate API Call
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = "Submitting...";
    btn.disabled = true;

    setTimeout(() => {
      // Hide all form inputs and show success
      Array.from(form.children).forEach(child => {
        if (child !== successMsg) child.classList.add('hidden');
      });
      successMsg.classList.remove('hidden');
      
      // Fire tiny confetti burst (simple simulation)
      for(let i=0; i<30; i++) {
          createConfetti();
      }
    }, 1000);
  });
}

function createConfetti() {
    const conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.width = '10px';
    conf.style.height = '10px';
    conf.style.backgroundColor = Math.random() > 0.5 ? 'var(--accent-secondary)' : 'var(--accent-primary)';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.top = '-10px';
    conf.style.zIndex = '9999';
    conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    document.body.appendChild(conf);

    const animation = conf.animate([
        { transform: `translate3d(0,0,0) rotate(0deg)`, opacity: 1 },
        { transform: `translate3d(${Math.random()*100 - 50}px, 100vh, 0) rotate(${Math.random()*360}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 2000 + 1000,
        easing: 'cubic-bezier(.37,0,.63,1)'
    });

    animation.onfinish = () => conf.remove();
}

// --- Navbar & Back to Top ---
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > window.innerHeight) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- Spotlight Cursor ---
function initSpotlightCursor() {
  const cursor = document.getElementById('spotlight-cursor');
  if (!cursor) return;

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  // Shrink cursor on clickable elements
  const clickables = document.querySelectorAll('a, button, input, select, textarea, .custom-radio, .judge-card, .category-card');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}

// --- Live FOMO Notifications ---
function initFomoNotifications() {
  const container = document.getElementById('fomo-container');
  if (!container) return;

  const names = ["Rahul", "Priya", "Ankit", "Sneha", "Vikram", "Rohan", "Aditi", "Karan", "Neha", "Arjun"];
  const sections = ["Sec A", "Sec B", "Sec C", "Sec D", "Sec E", "Sec F"];
  const talents = ["Solo Dance", "Beatboxing", "Stand-Up Comedy", "Vocal Performance", "Mimicry", "Magic Show", "Rap", "Poetry"];

  function showNotification() {
    const name = names[Math.floor(Math.random() * names.length)];
    const sec = sections[Math.floor(Math.random() * sections.length)];
    const talent = talents[Math.floor(Math.random() * talents.length)];

    const toast = document.createElement('div');
    toast.className = 'fomo-toast';
    toast.innerHTML = `<i class="fa-solid fa-fire"></i> <span><strong>${name} (${sec})</strong> just registered for ${talent}!</span>`;
    
    container.appendChild(toast);

    // Remove toast after animation ends (5s total)
    setTimeout(() => {
      if (container.contains(toast)) {
        toast.remove();
      }
    }, 5500);
  }

  // Initial delay, then randomly every 8-15 seconds
  setTimeout(function loop() {
    showNotification();
    const nextWait = Math.random() * 7000 + 8000;
    setTimeout(loop, nextWait);
  }, 3000);
}
