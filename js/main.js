// ===== MAIN JS =====

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) navbar?.classList.add('scrolled');
  else navbar?.classList.remove('scrolled');

  const backTop = document.querySelector('.back-top');
  if (backTop) {
    if (window.scrollY > 400) backTop.classList.add('visible');
    else backTop.classList.remove('visible');
  }
});

// Mobile menu
const navBurger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');
if (navBurger && navLinks) {
  navBurger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!navBurger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// Copy prompt function
function copyPrompt(btn, text) {
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✅ Copied!';
    btn.classList.add('copied');
    showToast();
    setTimeout(() => {
      btn.textContent = '📋 Copy Prompt';
      btn.classList.remove('copied');
    }, 2000);
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = '✅ Copied!';
    btn.classList.add('copied');
    showToast();
    setTimeout(() => {
      btn.textContent = '📋 Copy Prompt';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// Toast notification
function showToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// FAQ toggle
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const icon = btn.querySelector('span');
  const isOpen = answer.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q span').forEach(s => s.textContent = '+');

  if (!isOpen) {
    answer.classList.add('open');
    icon.textContent = '−';
  }
}

// Homepage search redirect
function searchRedirect() {
  const q = document.getElementById('homeSearch')?.value.trim();
  if (q) window.location.href = `prompts/index.html?q=${encodeURIComponent(q)}`;
  else window.location.href = 'prompts/index.html';
}

// Enter key on search
document.getElementById('homeSearch')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') searchRedirect();
});

// Intersection Observer for fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function initFadeIns() {
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Back to top
function createBackTop() {
  const btn = document.createElement('button');
  btn.className = 'back-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '↑';
  btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(btn);
}

// Newsletter form
document.querySelectorAll('.footer-form button').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (input && input.value.includes('@')) {
      btn.textContent = '✅';
      input.value = '';
      setTimeout(() => btn.textContent = 'Join', 2000);
    }
  });
});

// Init
document.addEventListener('DOMContentLoaded', () => {
  createBackTop();
  setTimeout(initFadeIns, 300);

  // Parse URL params for prompts page
  if (typeof renderAllPrompts === 'function') {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat') || 'all';
    const q = params.get('q') || '';

    // Set active filter
    const activeTab = document.querySelector(`.filter-tab[data-cat="${cat}"]`);
    if (activeTab) {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      activeTab.classList.add('active');
    }

    // Set search input
    const searchInput = document.getElementById('promptSearch');
    if (searchInput && q) searchInput.value = q;

    renderAllPrompts(cat, q);
  }
});

// Prompts page filter
function setFilter(cat) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.filter-tab[data-cat="${cat}"]`)?.classList.add('active');
  const q = document.getElementById('promptSearch')?.value || '';
  renderAllPrompts(cat, q);
  window.history.replaceState({}, '', `?cat=${cat}${q ? '&q=' + encodeURIComponent(q) : ''}`);
}

// Prompts page search
let searchTimeout;
function filterSearch(val) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    const activeTab = document.querySelector('.filter-tab.active');
    const cat = activeTab?.dataset.cat || 'all';
    renderAllPrompts(cat, val);
  }, 300);
}

// Contact form
function submitContact(e) {
  e && e.preventDefault();
  const btn = document.getElementById('contactBtn');
  if (btn) {
    btn.textContent = '✅ Message Sent!';
    btn.style.background = 'var(--accent3)';
    btn.style.color = '#000';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.style.color = '';
    }, 3000);
  }
}
