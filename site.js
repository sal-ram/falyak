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
