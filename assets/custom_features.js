/* ══ SOUTH EAST TRADING CUSTOM FEATURES JS ══ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize general page elements
  initScrollProgress();
  initBackToTop();
  updateBusinessHours();
  initCopyEmail();
  initActiveVisitors();
  initFloatingWhatsapp();

  // Initialize specific page calculators / components
  initProductCards();
  initLotCalculator();
  initGradeComparison();
  initRestockAlert();
  
  // Periodic check for business hours (every 1 minute)
  setInterval(updateBusinessHours, 60000);
});

/* ── Helper: Random 4-digit Inquiry ID (FEATURE 8) ── */
function getInquiryId() {
  return Math.floor(1000 + Math.random() * 9000);
}

/* ── Scroll Progress Bar (FEATURE 12) ── */
function initScrollProgress() {
  const container = document.createElement('div');
  container.className = 'scroll-progress-container';
  container.innerHTML = '<div class="scroll-progress-bar"></div>';
  document.body.prepend(container);

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    const bar = document.querySelector('.scroll-progress-bar');
    if (bar) {
      bar.style.width = scrolled + '%';
    }
  });
}

/* ── Back to Top Button (FEATURE 11) ── */
function initBackToTop() {
  const btn = document.createElement('div');
  btn.className = 'back-to-top';
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Business Hours Indicator (FEATURE 5) ── */
function updateBusinessHours() {
  const container = document.getElementById('nav-status-container');
  if (!container) return;

  // Pakistan Time is UTC+5
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const pktTime = new Date(utc + (3600000 * 5));
  const pktHour = pktTime.getHours();

  if (pktHour >= 9 && pktHour < 21) {
    container.innerHTML = `
      <div class="nav-status-indicator">
        <span class="status-dot online"></span>
        <span class="status-text">We're Online</span>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="nav-status-indicator">
        <span class="status-dot offline"></span>
        <span class="status-text">We reply within 24 hours</span>
      </div>
    `;
  }
}

/* ── Copy Email Clipboard Button (FEATURE 13) ── */
function initCopyEmail() {
  document.querySelectorAll('.copy-email-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = btn.getAttribute('data-email');
      navigator.clipboard.writeText(email).then(() => {
        const tooltip = btn.querySelector('.tooltip-text');
        if (tooltip) {
          tooltip.textContent = 'Copied!';
          btn.classList.add('copied');
          setTimeout(() => {
            tooltip.textContent = 'Copy';
            btn.classList.remove('copied');
          }, 2000);
        }
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    });
  });
}

/* ── Active Visitors Count (FEATURE 17) ── */
function initActiveVisitors() {
  const els = document.querySelectorAll('.visitors-count-val');
  if (!els.length) return;

  const updateVal = () => {
    const count = Math.floor(Math.random() * (24 - 8 + 1)) + 8;
    els.forEach(el => {
      el.textContent = count;
    });
  };

  updateVal();
  setInterval(updateVal, 30000);
}

/* ── Floating WhatsApp Button Click Handler (FEATURE 10) ── */
function initFloatingWhatsapp() {
  const el = document.querySelector('.floating-whatsapp');
  if (!el) return;

  el.addEventListener('click', (e) => {
    e.preventDefault();
    const inquiryId = getInquiryId();
    const message = `Hi South East Trading, I want wholesale iPhone pricing. Please send information. Inquiry #${inquiryId}`;
    const waUrl = `https://wa.me/923193030009?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  });
}

/* ── Product Card WhatsApp Quote and Share Listeners (FEATURE 1, FEATURE 7, FEATURE 16) ── */
function initProductCards() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    const titleEl = card.querySelector('.product-title');
    const gradeEl = card.querySelector('.grade-badge');
    if (!titleEl || !gradeEl) return;

    const model = titleEl.textContent.trim();
    const grade = gradeEl.textContent.trim();

    const requestBtn = card.querySelector('.btn-request-price');
    const waBtn = card.querySelector('.btn-whatsapp-card');
    const shareBtn = card.querySelector('.btn-share-card');

    const getQuoteUrl = () => {
      const inquiryId = getInquiryId();
      const message = `Hi South East Trading,\nInquiry #${inquiryId}\nModel: ${model}\nGrade: ${grade}\nQuantity:\nCompany:\nPlease send pricing.`;
      return `https://wa.me/923193030009?text=${encodeURIComponent(message)}`;
    };

    if (requestBtn) {
      // Direct open in WhatsApp, bypass modal
      requestBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.open(getQuoteUrl(), '_blank');
      });
    }

    if (waBtn) {
      waBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.open(getQuoteUrl(), '_blank');
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const shareText = `Check out this wholesale iPhone lot:\n${model} — ${grade}\n🇺🇸 US Carrier Sourced\nContact: wa.me/923193030009`;
        const sendUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
        window.open(sendUrl, '_blank');
      });
    }
  });
}

/* ── Lot Size Calculator (FEATURE 3) ── */
function initLotCalculator() {
  const modelSelect = document.getElementById('calc-model');
  const gradeSelect = document.getElementById('calc-grade');
  const unitsInput = document.getElementById('calc-units');
  const lotsVal = document.getElementById('calc-lots-val');
  const btn = document.getElementById('calc-inquiry-btn');

  if (!unitsInput || !lotsVal || !btn) return;

  const calculate = () => {
    const units = parseInt(unitsInput.value) || 0;
    if (units <= 0) {
      lotsVal.textContent = '0 lots';
      return;
    }
    const lots = (units / 50).toFixed(1);
    lotsVal.textContent = `${lots} lots`;
  };

  unitsInput.addEventListener('input', calculate);
  if (modelSelect) modelSelect.addEventListener('change', calculate);
  if (gradeSelect) gradeSelect.addEventListener('change', calculate);

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const units = parseInt(unitsInput.value) || 0;
    const model = modelSelect ? modelSelect.value : 'iPhone';
    const grade = gradeSelect ? gradeSelect.value : 'Grade A';

    if (units <= 0) {
      alert('Please enter a valid number of units.');
      return;
    }

    const inquiryId = getInquiryId();
    const message = `Hi, I want ${units} units of ${model} Grade ${grade}. Send pricing. Inquiry #${inquiryId}`;
    const waUrl = `https://wa.me/923193030009?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  });

  calculate();
}

/* ── Grade Comparison Tool (FEATURE 9) ── */
function initGradeComparison() {
  const buttons = document.querySelectorAll('.grade-comp-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const grade = btn.getAttribute('data-grade');
      const inquiryId = getInquiryId();
      const message = `Hi, interested in Grade ${grade} iPhones. Inquiry #${inquiryId}`;
      const waUrl = `https://wa.me/923193030009?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');
    });
  });
}

/* ── Restock Alert Email (FEATURE 4) ── */
function initRestockAlert() {
  const emailInput = document.getElementById('restock-email');
  const btn = document.getElementById('restock-btn');

  if (!emailInput || !btn) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    const subject = 'Restock Alert Request';
    const body = `Please notify me. My email: ${email}`;
    const mailtoUrl = `mailto:ubaidmolani92@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  });
}
