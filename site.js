const callbackDialog = document.querySelector('.callback');
const callbackForm = document.querySelector('#callback-form');
const phoneField = document.querySelector('#phone');
const formStatus = document.querySelector('#form-status');

document.querySelectorAll('[data-callback]').forEach((button) => {
  button.addEventListener('click', () => callbackDialog.showModal());
});

callbackForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const digits = phoneField.value.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    formStatus.textContent = 'Проверьте номер телефона.';
    phoneField.focus();
    return;
  }
  formStatus.textContent = 'Форма проверена. В этом черновике заявка не отправляется.';
});

callbackDialog.addEventListener('close', () => {
  callbackForm.reset();
  formStatus.textContent = '';
});

if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .15 });

  document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));
}
