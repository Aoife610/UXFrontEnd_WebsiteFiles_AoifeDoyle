// navbar shrink on scroll

const navbar = document.getElementById("navbar");
const progressBar = document.querySelector('.progress-bar');

window.addEventListener('load', () => {
});
window.addEventListener('scroll', () => {
  scrollFunction();

  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

  const scrollPercent = (scrollTop / scrollHeight) * 100;

  progressBar.style.width = scrollPercent + "%";
});

function scrollFunction() {
  if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
    document.getElementById("navbar").style.padding = "15px 10px";
    document.getElementById("logo").style.fontSize = "20px";
  } else {
    document.getElementById("navbar").style.padding = "40px 10px";
    document.getElementById("logo").style.fontSize = "28px";
  }
}

//carousel
const slider = document.querySelector('.slider');

function activate(e) {
  const items = document.querySelectorAll('.item');
  if (e.target.closest('.carousel-next')) {
    slider.append(items[0]);
  }
  if (e.target.closest('.carousel-prev')) {
    slider.prepend(items[items.length - 1]);
  }
}

const navButtons = document.querySelector('.nav');

navButtons?.addEventListener('click', activate);

//custom cursor
const cursor = document.querySelector('.cursor');

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  // smooth follow (adjust 0.1 for more/less lag)
  cursorX += (mouseX - cursorX) * 0.15;
  cursorY += (mouseY - cursorY) * 0.15;

  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';

  requestAnimationFrame(animate);
}

animate();

//cursor: active
const hoverElements = document.querySelectorAll('a, button');

hoverElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
  });
});


//testimonials section
if (document.getElementsByClassName("mySlides").length > 0) {
let slideIndex = 1;
showSlides(slideIndex);

function showSlides(n) {
  const slides = document.getElementsByClassName("mySlides");

  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;

  for (let slide of slides) {
    slide.style.display = "none";
  }

  slides[slideIndex - 1].style.display = "block";
}

document.querySelector('.testimonial-prev')?.addEventListener('click', () => {
  showSlides(--slideIndex);
});

document.querySelector('.testimonial-next')?.addEventListener('click', () => {
  showSlides(++slideIndex);
});
}

// LIGHTBOX
let lightboxIndex = 1;

function openModal() {
  document.getElementById("lightboxModal").style.display = "block";
  document.body.classList.add("modal-open"); // 👈 disable background scroll
  backToTopBtn.classList.remove("show"); // 👈 hide button
}

function closeModal() {
  document.getElementById("lightboxModal").style.display = "none";
  document.body.classList.remove("modal-open"); // 👈 re-enable scroll

  // 👇 re-check scroll to decide if it should show again
  if (document.documentElement.scrollTop > 300) {
    backToTopBtn.classList.add("show");
  }
}

function plusSlides(n) {
  showLightboxSlides(lightboxIndex += n);
}

function currentSlide(n) {
  showLightboxSlides(lightboxIndex = n);
}

function showLightboxSlides(n) {
  const slides = document.getElementsByClassName("lightbox-slide");

  if (n > slides.length) lightboxIndex = 1;
  if (n < 1) lightboxIndex = slides.length;

  for (let slide of slides) {
    slide.style.display = "none";
  }

  slides[lightboxIndex - 1].style.display = "block";
}

document.querySelector('.close')?.addEventListener('click', closeModal);


// back to top button
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {

  window.addEventListener("scroll", () => {
    if (document.documentElement.scrollTop > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

}

// Hamburger menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navbarRight = document.getElementById("navbar-right");

if (menuToggle && navbarRight) {
  menuToggle.addEventListener("click", () => {
    navbarRight.classList.toggle("active");
  });
}

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // clear previous message
    formMessage.textContent = "";

    // run built-in HTML validation first
    if (!contactForm.checkValidity()) {
      formMessage.textContent = "Please fill in all fields correctly.";
      formMessage.style.color = "red";
      contactForm.reportValidity(); // shows browser tooltips
      return;
    }

    // email extra validation (optional but nice)
    const email = contactForm.email.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "red";
      return;
    }

    // success
    formMessage.textContent = "Message sent successfully!";
    formMessage.style.color = "#e66d00";

    contactForm.reset();
  });

}