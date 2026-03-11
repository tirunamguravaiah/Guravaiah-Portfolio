/* ==============================================
   PORTFOLIO - script.js
   Author: John Kendric
   ============================================== */

/* ================================================
   1. HAMBURGER MENU TOGGLE
   ================================================ */
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.getElementById('navLinks').classList.remove('open');
  });
});


/* ================================================
   2. ACTIVE NAV LINK ON SCROLL
   ================================================ */
window.addEventListener('scroll', function () {
  let current = '';

  document.querySelectorAll('section[id]').forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});


/* ================================================
   3. SCROLL-TRIGGERED FADE ANIMATIONS
   ================================================ */
const animationObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document
  .querySelectorAll('.fade-in, .fade-in-left, .fade-in-right')
  .forEach(function (el) {
    animationObserver.observe(el);
  });


/* ================================================
   4. 
   ===TYPEWRITER EFFECT============================================= */
const roles = ['Frontend Developer', 'React Developer', 'Freelancer'];
let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;

const typedEl = document.getElementById('typed-text');

function typeWriter() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typedEl.textContent = currentRole.slice(0, charIndex--);
  } else {
    typedEl.textContent = currentRole.slice(0, charIndex++);
  }

  // Finished typing — pause then start deleting
  if (!isDeleting && charIndex > currentRole.length) {
    isDeleting = true;
    setTimeout(typeWriter, 1800);
    return;
  }

  // Finished deleting — move to next role
  if (isDeleting && charIndex < 0) {
    isDeleting  = false;
    roleIndex   = (roleIndex + 1) % roles.length;
    setTimeout(typeWriter, 300);
    return;
  }

  setTimeout(typeWriter, isDeleting ? 55 : 90);
}

// Start typewriter on page load
typeWriter();


/* ================================================
   5. CONTACT FORM — SEND BUTTON FEEDBACK
   ================================================ */
const sendBtn = document.getElementById('sendBtn');

if (sendBtn) {
  sendBtn.addEventListener('click', function () {
    // Change button appearance to confirm send
    sendBtn.innerHTML = 'Message Sent! ✓';
    sendBtn.style.background = '#00c878';
    sendBtn.disabled = true;

    // Reset after 3 seconds
    setTimeout(function () {
      sendBtn.innerHTML = 'Send Message &nbsp;<i class="fas fa-paper-plane"></i>';
      sendBtn.style.background = '';
      sendBtn.disabled = false;
    }, 3000);
  });
}


/* ================================================
   6. SMOOTH SCROLL FOR ANCHOR LINKS (fallback)
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});