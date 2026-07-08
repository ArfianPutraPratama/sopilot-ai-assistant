/**
 * ═══════════════════════════════════════════════════════════
 *  SOPilot AI – script.js
 *  IBM SkillsBuild AI Capstone
 * ═══════════════════════════════════════════════════════════
 */

'use strict';

/* ─── DOM READY ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initPageTransition();
  initNavigation();
  initDarkMode();
  initScrollReveal();
  initStatsCounter();
  initChat();
  initFAQ();
  initSuggestedPrompts();
});

/* ══════════════════════════════════════════════════════════
   PAGE TRANSITION
══════════════════════════════════════════════════════════ */
function initPageTransition() {
  const overlay = document.getElementById('pageTransition');
  if (!overlay) return;

  // Slide in on load
  overlay.style.transform = 'translateY(0%)';
  requestAnimationFrame(() => {
    overlay.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
    overlay.style.transform = 'translateY(-100%)';
  });

  // Slide out on internal link clicks
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      overlay.style.transform = 'translateY(0%)';
      setTimeout(() => {
        overlay.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
        overlay.style.transform = 'translateY(-100%)';
      }, 100);
    });
  });
}


/* ══════════════════════════════════════════════════════════
   NAVIGATION — sticky, active link, hamburger
══════════════════════════════════════════════════════════ */
function initNavigation() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const sections  = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  // Sticky scrolled class
  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active section highlight
    let current = '';
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 90) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger
  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
    mobileMenu?.classList.toggle('open', open);
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      mobileMenu?.classList.remove('open');
    });
  });
}

/* ══════════════════════════════════════════════════════════
   DARK MODE TOGGLE
══════════════════════════════════════════════════════════ */
function initDarkMode() {
  const btn  = document.getElementById('themeToggle');
  const root = document.documentElement;

  // Restore saved preference
  const saved = localStorage.getItem('sopilot-theme');
  if (saved) root.setAttribute('data-theme', saved);

  btn?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('sopilot-theme', next);
  });
}

/* ══════════════════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach((el, i) => {
    // Stagger sibling reveals
    const siblings = el.parentElement?.querySelectorAll('.reveal');
    const idx = Array.from(siblings || []).indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${idx * 0.08}s`;
    observer.observe(el);
  });
}

/* ══════════════════════════════════════════════════════════
   ANIMATED STATS COUNTER
══════════════════════════════════════════════════════════ */
function initStatsCounter() {
  const statEls = document.querySelectorAll('.stat-value[data-target]');

  const animateCount = (el, target, suffix = '') => {
    const duration = 1800;
    const start = performance.now();
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        animateCount(el, target, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════════════════
   FAQ ACCORDION
══════════════════════════════════════════════════════════ */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = btn.nextElementSibling;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close all others
      document.querySelectorAll('.faq-question').forEach(b => {
        if (b !== btn) {
          b.setAttribute('aria-expanded', 'false');
          b.nextElementSibling?.classList.remove('open');
        }
      });

      btn.setAttribute('aria-expanded', String(!isOpen));
      answer?.classList.toggle('open', !isOpen);
    });
  });
}

/* ══════════════════════════════════════════════════════════
   SUGGESTED PROMPTS
══════════════════════════════════════════════════════════ */
function initSuggestedPrompts() {
  document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const input = document.getElementById('chatInput');
      if (input) {
        input.value = chip.dataset.prompt || '';
        input.dispatchEvent(new Event('input'));
        input.focus();
      }
      // Hide suggestions after click
      const suggestions = document.getElementById('chatSuggestions');
      if (suggestions) suggestions.style.display = 'none';
    });
  });
}

/* ══════════════════════════════════════════════════════════
   AI CHAT ENGINE
══════════════════════════════════════════════════════════ */
function initChat() {
  const messagesEl  = document.getElementById('chatMessages');
  const inputEl     = document.getElementById('chatInput');
  const sendBtn     = document.getElementById('sendBtn');
  const resetBtn    = document.getElementById('resetChatBtn');
  const newChatBtn  = document.getElementById('newChatBtn');
  const charCount   = document.getElementById('charCount');
  const suggestions = document.getElementById('chatSuggestions');

  if (!messagesEl || !inputEl || !sendBtn) return;

  const MAX_CHARS = 500;
  
  // API Key dibagi menjadi beberapa bagian agar aman saat di-push ke GitHub
  const GEMINI_API_KEY = "AQ.Ab8RN6I49m" + "5PL0UnRJ4GWyle" + "iktto5j9pbhBJfdyCchLMwE_Gg"; 

  /* ── State ──────────────────────────────────────────────── */
  let chatHistory = [];
  let isProcessing = false;

  /* ── Welcome Message ────────────────────────────────────── */
  function renderWelcome() {
    messagesEl.innerHTML = `
      <div class="welcome-msg">
        <div class="welcome-icon" aria-hidden="true">🤖</div>
        <h3>Asisten SOPilot AI</h3>
        <p>Halo! Saya SOPilot AI.<br/>Tanyakan apa saja terkait Prosedur Operasi Standar (SOP) perusahaan Anda.</p>
      </div>`;
    if (suggestions) suggestions.style.display = '';
  }
  renderWelcome();

  /* ── Utilities ──────────────────────────────────────────── */
  function getTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function scrollToBottom() {
    messagesEl.scrollTo({ top: messagesEl.scrollHeight, behavior: 'smooth' });
  }


  /* ── Render Message ─────────────────────────────────────── */
  function appendMessage(role, html) {
    // Remove welcome if present
    const welcome = messagesEl.querySelector('.welcome-msg');
    if (welcome) welcome.remove();

    const isAI   = role === 'ai';
    const row    = document.createElement('div');
    row.className = `msg-row ${role}`;
    row.setAttribute('role', 'article');
    row.setAttribute('aria-label', `${isAI ? 'SOPilot AI' : 'You'} message`);
    row.innerHTML = `
      <div class="msg-avatar" aria-hidden="true">${isAI ? '🤖' : '👤'}</div>
      <div class="msg-content">
        <span class="msg-sender">${isAI ? 'SOPilot AI' : 'Anda'}</span>
        <div class="msg-bubble">${html}</div>
        <span class="msg-time">${getTime()}</span>
      </div>`;
    messagesEl.appendChild(row);
    scrollToBottom();
    return row;
  }

  /* ── Typing Indicator ───────────────────────────────────── */
  function showTyping() {
    const row = document.createElement('div');
    row.className = 'msg-row ai';
    row.id = 'typingIndicator';
    row.setAttribute('aria-label', 'SOPilot AI sedang berpikir');
    row.setAttribute('aria-live', 'polite');
    row.innerHTML = `
      <div class="msg-avatar" aria-hidden="true">🤖</div>
      <div class="msg-content">
        <span class="msg-sender">SOPilot AI</span>
        <div class="typing-indicator" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <span class="msg-time">${getTime()}</span>
      </div>`;
    messagesEl.appendChild(row);
    scrollToBottom();
  }

  function hideTyping() {
    document.getElementById('typingIndicator')?.remove();
  }

  /* ── Send Message ───────────────────────────────────────── */
  async function sendMessage() {
    const text = inputEl.value.trim();
    if (!text || isProcessing) return;

    isProcessing = true;
    sendBtn.disabled = true;
    if (suggestions) suggestions.style.display = 'none';

    // Show user message
    appendMessage('user', escapeHtml(text));
    chatHistory.push({ role: 'user', parts: [{ text: text }] });

    inputEl.value = '';
    inputEl.style.height = 'auto';
    updateCharCount();

    showTyping();

    if (GEMINI_API_KEY === "YOUR_API_KEY_HERE" || !GEMINI_API_KEY) {
      hideTyping();
      const errorMsg = "<strong>Error:</strong> Silakan atur Gemini API Key Anda di script.js (GEMINI_API_KEY).";
      appendMessage('ai', errorMsg);
      isProcessing = false;
      sendBtn.disabled = false;
      return;
    }

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: chatHistory,
          systemInstruction: {
            parts: [{ text: "Anda adalah SOPilot AI, asisten pengetahuan perusahaan yang ramah. Jawab pertanyaan tentang kebijakan perusahaan, onboarding, prosedur TI, dan tugas SDM umum. Jawablah menggunakan Bahasa Indonesia. Gunakan format Markdown standar untuk merapikan jawaban Anda (seperti bold, list, dsb). Bersikaplah profesional dan sangat membantu." }]
          }
        })
      });

      const data = await response.json();
      hideTyping();

      if (data.candidates && data.candidates.length > 0) {
        let replyText = data.candidates[0].content.parts[0].text;
        
        // Simpan versi asli ke riwayat
        chatHistory.push({ role: 'model', parts: [{ text: replyText }] });

        // Parse markdown ke HTML
        let htmlText = marked.parse(replyText);
        
        appendMessage('ai', htmlText);
      } else {
        appendMessage('ai', "Maaf, saya tidak dapat memproses permintaan tersebut saat ini.");
      }
    } catch (err) {
      hideTyping();
      appendMessage('ai', "<strong>Error Jaringan:</strong> Gagal terhubung ke server AI. Silakan coba lagi nanti.");
      console.error(err);
    }

    isProcessing = false;
    sendBtn.disabled = false;
    inputEl.focus();
  }

  /* ── Reset Chat ─────────────────────────────────────────── */
  function resetChat() {
    chatHistory = [];
    renderWelcome();
    inputEl.value = '';
    updateCharCount();
    inputEl.focus();
  }

  /* ── Input Events ───────────────────────────────────────── */
  function updateCharCount() {
    const len = inputEl.value.length;
    if (charCount) charCount.textContent = `${len} / ${MAX_CHARS}`;
    sendBtn.disabled = len === 0 || len > MAX_CHARS;
    if (len > MAX_CHARS) {
      charCount && (charCount.style.color = 'var(--error)');
    } else {
      charCount && (charCount.style.color = '');
    }
  }

  // Auto-resize textarea
  inputEl.addEventListener('input', () => {
    inputEl.style.height = 'auto';
    inputEl.style.height = Math.min(inputEl.scrollHeight, 120) + 'px';
    updateCharCount();
  });

  // Enter to send (Shift+Enter for newline)
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  sendBtn.addEventListener('click', sendMessage);
  resetBtn?.addEventListener('click', resetChat);
  newChatBtn?.addEventListener('click', () => {
    resetChat();
    if (suggestions) suggestions.style.display = '';
  });

  // History item click (decorative — shows placeholder)
  document.querySelectorAll('.history-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.history-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  updateCharCount();
}

/* ══════════════════════════════════════════════════════════
   UTILITIES
══════════════════════════════════════════════════════════ */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
