/**
 * Getasew Shumie — Developer Portfolio Scripts
 * Upgraded with Modern Visual System, Theme Switcher, Category Filters,
 * Toast Notifications, and Formspree Integration.
 */

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');
const loadingScreen = document.getElementById('loadingScreen');
const typingText = document.getElementById('typingText');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Contact Form Elements
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');

/* ==========================================================================
   1. Theme Switcher (Obsidian Dark default with LocalStorage persistence)
   ========================================================================== */
function applyTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  if (themeToggle) {
    themeToggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }
}

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
// Default to dark mode for sleek developer aesthetic unless light is explicitly set
applyTheme(savedTheme || (prefersDark ? 'dark' : 'dark'));

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

/* ==========================================================================
   2. Mobile Navigation Toggle & Outside Click
   ========================================================================== */
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (
      navLinks.classList.contains('active') &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   3. Dynamic Typing Text Animation in Hero
   ========================================================================== */
if (typingText) {
  const typingStrings = [
    ' a full-stack engineer.',
    ' a creative web developer.',
    ' a problem solver.'
  ];
  let typingIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentText = typingStrings[typingIndex];

    if (!isDeleting) {
      typingText.textContent = currentText.slice(0, charIndex + 1);
      charIndex += 1;

      if (charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      typingText.textContent = currentText.slice(0, charIndex - 1);
      charIndex -= 1;

      if (charIndex === 0) {
        isDeleting = false;
        typingIndex = (typingIndex + 1) % typingStrings.length;
      }
    }

    setTimeout(typeLoop, isDeleting ? 65 : 100);
  }

  typeLoop();
}

/* ==========================================================================
   4. Copy Email & Toast Notification
   ========================================================================== */
let toastTimeout = null;

function showToast(message = 'Email copied to clipboard!') {
  if (!toast) return;
  if (toastMessage) toastMessage.textContent = message;

  toast.classList.add('show');
  toast.setAttribute('aria-hidden', 'false');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
    toast.setAttribute('aria-hidden', 'true');
  }, 3200);
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const emailToCopy = 'getasewshumie@gmail.com';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailToCopy);
      } else {
        // Fallback for non-https or unsupported environments
        const textArea = document.createElement('textarea');
        textArea.value = emailToCopy;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      showToast('getasewshumie@gmail.com copied to clipboard!');
    } catch (err) {
      showToast('Failed to copy. Please email getasewshumie@gmail.com');
    }
  });
}

/* ==========================================================================
   5. Interactive Project Filtering
   ========================================================================== */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    // Update active button state
    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    // Filter cards
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const isMatch =
        filter === 'all' ||
        category === filter ||
        (filter === 'fullstack' && category === 'apps') ||
        (filter === 'apps' && category === 'fullstack');
      if (isMatch) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

/* ==========================================================================
   6. Scroll Reveal Animation & Active Nav Highlighting
   ========================================================================== */
// Reveal elements on scroll
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  // Fallback for older browsers
  revealItems.forEach((item) => item.classList.add('visible'));
}

// Active navigation link highlighting based on scroll position
const sections = document.querySelectorAll('section[id], main[id]');

function updateActiveNavLink() {
  const scrollPosition = window.scrollY + 160;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinkItems.forEach((link) => {
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink, { passive: true });
updateActiveNavLink();

/* ==========================================================================
   7. Loading Screen Dismissal
   ========================================================================== */
window.addEventListener('load', () => {
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 450);
  }
});

/* ==========================================================================
   8. Resume Download Link Graceful Fallback
   ========================================================================== */
const resumeLink = document.getElementById('resumeDownloadBtn');
if (resumeLink) {
  resumeLink.addEventListener('click', async (event) => {
    if (window.location.protocol.startsWith('http')) {
      try {
        const response = await fetch(resumeLink.href, { method: 'HEAD' });
        if (response.status === 404) {
          event.preventDefault();
          alert(
            'Resume file is temporarily unavailable. Please reach out to getasewshumie@gmail.com to request a copy directly.'
          );
        }
      } catch (err) {
        // Fall back to standard browser download behavior
      }
    }
  });
}

/* ==========================================================================
   9. Formspree Contact Form Validation & Asynchronous Submission
   ========================================================================== */
function clearErrors() {
  [nameError, emailError, subjectError, messageError].forEach((el) => {
    if (el) el.textContent = '';
  });
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    if (input) input.removeAttribute('aria-invalid');
  });
}

function setFieldError(input, errorEl, message) {
  if (input) input.setAttribute('aria-invalid', 'true');
  if (errorEl) errorEl.textContent = message;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm() {
  clearErrors();
  let isValid = true;
  let firstInvalidInput = null;

  const name = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const subject = subjectInput ? subjectInput.value.trim() : '';
  const message = messageInput ? messageInput.value.trim() : '';

  if (!name || name.length < 2) {
    setFieldError(nameInput, nameError, 'Please enter your full name (at least 2 characters).');
    isValid = false;
    firstInvalidInput = firstInvalidInput || nameInput;
  }

  if (!email) {
    setFieldError(emailInput, emailError, 'Please enter your email address.');
    isValid = false;
    firstInvalidInput = firstInvalidInput || emailInput;
  } else if (!validateEmail(email)) {
    setFieldError(
      emailInput,
      emailError,
      'Please enter a valid email address (e.g. name@example.com).'
    );
    isValid = false;
    firstInvalidInput = firstInvalidInput || emailInput;
  }

  if (!subject || subject.length < 3) {
    setFieldError(subjectInput, subjectError, 'Please provide a subject (at least 3 characters).');
    isValid = false;
    firstInvalidInput = firstInvalidInput || subjectInput;
  }

  if (!message || message.length < 10) {
    setFieldError(messageInput, messageError, 'Please enter a message (at least 10 characters).');
    isValid = false;
    firstInvalidInput = firstInvalidInput || messageInput;
  }

  if (firstInvalidInput) {
    firstInvalidInput.focus();
  }

  return isValid;
}

// Real-time error clearance on typing
[nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
  if (!input) return;
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') {
      input.removeAttribute('aria-invalid');
      const errEl = document.getElementById(`${input.id}Error`);
      if (errEl) errEl.textContent = '';
      if (formStatus && formStatus.classList.contains('error')) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }
    }
  });
});

function setStatus(message, type = 'info', isHtml = false) {
  if (!formStatus) return;
  if (isHtml) {
    formStatus.innerHTML = message;
  } else {
    formStatus.textContent = message;
  }
  formStatus.className = `form-status ${type}`;
}

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      setStatus('Please correct the highlighted fields before submitting.', 'error');
      return;
    }

    const endpoint = contactForm.getAttribute('action');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      if (btnText) btnText.textContent = 'Sending...';
    }
    setStatus('Sending your message, please wait...', 'info');

    const formData = new FormData(contactForm);

    try {
      if (!endpoint || endpoint.includes('YOUR_FORM_ID') || endpoint.includes('your_form_id')) {
        await new Promise((r) => setTimeout(r, 600));
        const senderName = nameInput.value.trim();
        setStatus(
          `Thank you, ${senderName}! Form handler is ready. You can also reach out directly via <a href="mailto:getasewshumie@gmail.com">getasewshumie@gmail.com</a>.`,
          'success',
          true
        );
        contactForm.reset();
        clearErrors();
        return;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        const senderName = nameInput.value.trim();
        setStatus(
          `Thank you, ${senderName}! Your message has been sent successfully. I'll get back to you soon.`,
          'success'
        );
        contactForm.reset();
        clearErrors();
        showToast('Message sent successfully!');
      } else {
        let errorMsg = 'Oops! There was a problem submitting your form.';
        try {
          const result = await response.json();
          if (result && result.errors && Array.isArray(result.errors)) {
            errorMsg = result.errors.map((e) => e.message).join(', ');
          } else if (result && result.message) {
            errorMsg = result.message;
          }
        } catch (parseErr) {
          // Ignore JSON parsing errors
        }
        setStatus(
          `${errorMsg} Please reach out directly at <a href="mailto:getasewshumie@gmail.com">getasewshumie@gmail.com</a>.`,
          'error',
          true
        );
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus(
        `Unable to reach the email service. Please check your connection or email directly at <a href="mailto:getasewshumie@gmail.com">getasewshumie@gmail.com</a>.`,
        'error',
        true
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        if (btnText) btnText.textContent = 'Send Message';
      }
    }
  });
}
