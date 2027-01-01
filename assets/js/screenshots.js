(() => {
  'use strict';

  const dialog = document.querySelector('[data-screenshot-lightbox]');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));

  if (!dialog || !triggers.length || typeof dialog.showModal !== 'function') {
    return;
  }

  const imgEl = dialog.querySelector('[data-lightbox-img]');
  const captionEl = dialog.querySelector('[data-lightbox-caption]');
  const counterEl = dialog.querySelector('[data-lightbox-counter]');
  const closeBtn = dialog.querySelector('[data-lightbox-close]');
  const prevBtn = dialog.querySelector('[data-lightbox-prev]');
  const nextBtn = dialog.querySelector('[data-lightbox-next]');

  let currentIndex = 0;
  let lastTrigger = null;

  const show = (index) => {
    currentIndex = (index + triggers.length) % triggers.length;
    const trigger = triggers[currentIndex];
    const src = trigger.getAttribute('href') || '';
    const alt = trigger.getAttribute('data-lightbox-alt') || '';
    const caption = trigger.getAttribute('data-lightbox-caption') || '';

    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = alt;
    }

    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${triggers.length}`;
    }

    if (captionEl) {
      captionEl.textContent = caption;
      captionEl.hidden = !caption;
    }
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      lastTrigger = trigger;
      show(index);
      dialog.showModal();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => show(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => show(currentIndex + 1));
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(currentIndex + 1);
    }
  });

  dialog.addEventListener('close', () => {
    if (lastTrigger && lastTrigger.isConnected && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });
})();
