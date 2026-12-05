document.addEventListener('DOMContentLoaded', () => {
  // 1. Email Validation (Matches active-states.jpg)
  const ctaForm = document.querySelector('.cta-form');
  const emailInput = ctaForm.querySelector('input[type="email"]');
  const errorMsg = ctaForm.querySelector('.error-msg');

  // Regex for standard email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateEmail() {
    const emailValue = emailInput.value.trim();

    if (emailValue === '' || !emailRegex.test(emailValue)) {
      errorMsg.style.display = 'block';
      emailInput.style.outline = '2px solid hsl(0, 100%, 63%)';
      return false;
    } else {
      errorMsg.style.display = 'none';
      emailInput.style.outline = 'none';
      return true;
    }
  }

  // Real-time validation as user types
  emailInput.addEventListener('input', () => {
    if (errorMsg.style.display === 'block') {
      validateEmail();
    }
  });

  // Form submit handler
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateEmail()) {
      const submittedEmail = emailInput.value.trim();
      showToast(`Thank you! Early access invite sent to ${submittedEmail}`);
      ctaForm.reset();
    }
  });

  // 2. Smooth Scrolling for Navigation & CTA Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#signin') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });

  // 3. Toast Notification Helper (Feedback when form succeeds)
  function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;

    // Inline styling for the notification banner
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      backgroundColor: 'hsl(176, 68%, 64%)',
      color: 'hsl(218, 28%, 13%)',
      padding: '14px 22px',
      borderRadius: '8px',
      fontWeight: '700',
      fontSize: '0.9rem',
      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
      zIndex: '1000',
      transition: 'opacity 0.3s ease',
    });

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
});