const contactTrigger = document.querySelector('#contact-trigger');
const contactModal = document.querySelector('#contact-modal');
const contactForm = contactModal.querySelector('form');
const contactStatus = contactModal.querySelector('.contact-status');
const contactSend = contactModal.querySelector('.contact-send');

if (typeof contactModal.showModal === 'function') {
  contactTrigger.setAttribute('aria-haspopup', 'dialog');
  contactTrigger.setAttribute('aria-controls', contactModal.id);
  contactTrigger.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    contactModal.showModal();
  });
  contactModal.querySelector('.contact-close').addEventListener('click', () => contactModal.close());
}

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (contactSend.getAttribute('aria-disabled') === 'true') return;

  const payload = new URLSearchParams(new FormData(contactForm));
  payload.set('form-name', contactForm.getAttribute('name'));
  contactSend.setAttribute('aria-disabled', 'true');
  contactStatus.removeAttribute('data-error');
  contactStatus.textContent = 'Sending your inquiry…';

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload.toString()
    });
    if (!response.ok) throw new Error('Submission failed');
    contactForm.reset();
    contactStatus.textContent = 'Thank you! Your inquiry was sent.';
  } catch {
    contactStatus.setAttribute('data-error', '');
    contactStatus.textContent = 'Couldn’t send your inquiry. Please try again or email me directly.';
  } finally {
    contactSend.removeAttribute('aria-disabled');
  }
});
