(function() {
  const btn = document.querySelector('.menu-btn');
  const links = document.getElementById('links');
  const developerTrigger = document.querySelector('.developer-trigger');
  const developerCard = document.getElementById('developer-card');
  const developerClose = developerCard && developerCard.querySelector('.developer-close');

  function closeDeveloperCard() {
    if (!developerCard || developerCard.hidden) return;
    developerCard.hidden = true;
    developerTrigger.setAttribute('aria-expanded', 'false');
    developerTrigger.focus();
  }

  if (developerTrigger && developerCard && developerClose) {
    developerTrigger.addEventListener('click', () => {
      developerCard.hidden = false;
      developerTrigger.setAttribute('aria-expanded', 'true');
      developerClose.focus();
    });

    developerClose.addEventListener('click', closeDeveloperCard);
    developerCard.addEventListener('click', (event) => {
      if (event.target === developerCard) closeDeveloperCard();
    });

    document.addEventListener('keydown', (event) => {
      if (developerCard.hidden) return;
      if (event.key === 'Escape') {
        event.stopImmediatePropagation();
        closeDeveloperCard();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        developerClose.focus();
      }
    });
  }

  if (btn && links) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen);
      btn.classList.toggle('active', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (links.classList.contains('open') && !links.contains(e.target) && !btn.contains(e.target)) {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
      }
    });

    links.querySelectorAll('a, button').forEach(item => {
      item.addEventListener('click', () => {
        if (item === developerTrigger) return;
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
      }
    });
  }

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll(
      'body:not(.home) main > section, body:not(.home) main article, body:not(.home) main .faq-card, body:not(.home) main .stat-pill, body:not(.home) main .sec-head'
    );
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    revealTargets.forEach((element) => {
      const siblingIndex = element.parentElement
        ? Array.prototype.indexOf.call(element.parentElement.children, element)
        : 0;
      element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 4) * 80}ms`);
      element.classList.add('scroll-reveal');
      revealObserver.observe(element);
    });
  }

  // Flash toasts auto-fade
  setTimeout(() => {
    document.querySelectorAll('.toast').forEach(t => {
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 400);
    });
  }, 5000);
})();
