const registrationUrl = 'https://forms.yandex.ru/u/6b30c6b04a052db7f77515c2';

document.querySelectorAll('.booking-trigger').forEach((button) => {
  button.addEventListener('click', () => {
    if (registrationUrl) {
      window.open(registrationUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.alert('Ссылка на форму записи скоро появится.');
    }
  });
});

// Show the floating button whenever neither inline booking button is visible.
const floatingBooking = document.querySelector('#floating-booking');
const inlineBooking = [...document.querySelectorAll('.booking-trigger:not(.floating-booking)')];
if ('IntersectionObserver' in window) {
  const visibleButtons = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleButtons.add(entry.target);
      else visibleButtons.delete(entry.target);
    });
    floatingBooking.classList.toggle('is-redundant', visibleButtons.size > 0);
  });
  inlineBooking.forEach((button) => observer.observe(button));
}
