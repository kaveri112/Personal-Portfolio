
const sections = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  const triggerPoint = window.innerHeight - 100;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerPoint) {
      section.classList.add('show');
    }
  });
});
