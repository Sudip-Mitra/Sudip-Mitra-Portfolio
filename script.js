// Smooth scrolling
document.querySelectorAll('nav a').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
         e.preventDefault();
document.querySelector(this.getAttribute('href')).scrollIntoView({
         behavior: 'smooth'
       });
    });
});

//Typed.js Initialization
var typed = new Typed('#element', {
  strings: ['Web Development 💻', 'Stock Market 📈', 'Learning MERN Stack ⚡','Problem Solving 🧩'],
  typeSpeed: 60, 
  backSpeed: 40, 
  loop: true
  });



// Scroll-to-Top Button
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) scrollBtn.style.display = 'block';
  else scrollBtn.style.display = 'none';
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});