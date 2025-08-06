// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Form submission feedback
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you! Your information has been submitted successfully.');
      form.reset();
    });
  });

  // Highlight current nav link
  const currentPage = document.body.getAttribute('data-page');
  if (currentPage) {
    const navLink = document.querySelector(`nav a[href="${currentPage}.html"]`);
    if (navLink) {
      navLink.classList.add('active');
    }
  }
});
