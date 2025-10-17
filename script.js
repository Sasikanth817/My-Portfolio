
// Smooth scroll for navbar links
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
    document.querySelector('.nav-links').classList.remove('active');
  });
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');

    if ((event.button = 0)) {
        Input.mouse.left = true;
    }
     if ((event.button = 1)) {
        Input.mouse.middle = true;
    }
     if ((event.button = 2)) {
        Input.mouse.right = true;
    }
});