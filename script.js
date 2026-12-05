(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#site-nav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      navigation.classList.toggle('is-open', !open);
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navigation.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector('#contact-form');
  const formNote = document.querySelector('#form-note');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const recipient = (form.dataset.recipient || '').trim();
      if (!recipient || !recipient.includes('@')) {
        if (formNote) formNote.textContent = 'The contact email is not configured yet. Please use the email address shown on the page.';
        return;
      }

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply email: ${email}`);
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      if (formNote) formNote.textContent = 'Your email app should open with the message prepared. Review it and send it from there.';
    });
  }
})();
