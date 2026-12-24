// Set this to your registration form URL before accepting registrations.
const registrationUrl = '';

document.querySelector('#floating-booking').addEventListener('click', () => {
  if (registrationUrl) {
    window.location.assign(registrationUrl);
  } else {
    window.alert('Ссылка на форму записи скоро появится.');
  }
});
