// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const brand = document.getElementById("logo");
const brandText = "MyPortfolio";
let i = 0;

function typeWriter() {
  if (i < brandText.length) {
    brand.innerHTML += brandText.charAt(i);
    i++;
    setTimeout(typeWriter, 150);
  }
}
typeWriter();

// Add animation on scroll
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
            section.style.opacity = 1;
            section.style.transform = 'translateY(0)';
        }
    });
});

// Add this to script.js
const form = document.getElementById('contact-form');
const messageElement = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default submission

    // Get form data
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;

    // Display message
    messageElement.textContent = `Thanks, ${name}! Your message has been sent.`;
    messageElement.style.color = 'green';

    // Reset form
    form.reset();

    // Optional: Send data to server (e.g., via EmailJS or backend API)
    // Example using EmailJS:
    // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    //     name, email, message
    // });
});

document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelectorAll('.main');

  const animatemain = () => {
    main.forEach((main, index) => {
      const mainTop = main.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (mainTop < windowHeight - 100) {
        main.classList.add('animate');
        const textElements = main.querySelectorAll('h3, p');
        textElements.forEach((element) => {
          const text = element.textContent;
          element.textContent = '';
          let i = 0;
          const typingInterval = setInterval(() => {
            element.textContent += text[i];
            i++;
            if (i === text.length) {
              clearInterval(typingInterval);
              element.style.borderRight = 'none';
            }
          }, 50);
        });
      } else {
        main.classList.remove('animate');
        const textElements = main.querySelectorAll('h3, p');
        textElements.forEach((element) => {
          const text = element.dataset.originalText;
          if (text) {
            element.textContent = text;
          }
        });
      }
    });
  };

  main.forEach((main) => {
    const textElements = main.querySelectorAll('h3, p');
    textElements.forEach((element) => {
      element.dataset.originalText = element.textContent = element.textContent;
      element.style.borderRight = '2px solid #000';
    });
  });

  window.addEventListener('scroll', animatemain);
  animatemain();
});

document.addEventListener('DOMContentLoaded', () => {
  const footer = document.getElementById('footer');
  footer.addEventListener('mouseover', () => {
    footer.style.transform = 'scale(1.02)';
  });
  footer.addEventListener('mouseout', () => {
    footer.style.transform = 'scale(1)';
  });
});

