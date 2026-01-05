import './style.css';
import { inject } from '@vercel/analytics';

// Inject Vercel Web Analytics
inject();

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Logic
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });

  // Close menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  });

  // Booking Modal Logic
  const bookBtn = document.getElementById('book-now-btn');
  const modal = document.getElementById('booking-modal');
  const closeModal = document.querySelector('.close-modal');

  if (bookBtn && modal) {
    bookBtn.addEventListener('click', () => {
      openModal();
    });
  }

  if (closeModal) {
    closeModal.addEventListener('click', () => {
      closeModalFunc();
    });
  }

  // Close modal on click outside
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModalFunc();
    }
  });

  function openModal() {
    modal.classList.remove('hidden');
    // slight delay to allow display:flex to apply before opacity transition
    requestAnimationFrame(() => {
      modal.classList.add('visible');
    });
  }

  function closeModalFunc() {
    modal.classList.remove('visible');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300); // match transition duration
  }

  // Booking Form Submission
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = bookingForm.querySelector('button');
      const originalText = btn.innerText;

      btn.innerText = 'Booking...';
      btn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        alert('Booking Confirmed! A rider will contact you shortly.');
        bookingForm.reset();
        closeModalFunc();
        btn.innerText = originalText;
        btn.disabled = false;
      }, 1500);
    });
  }

  // Smooth Scroll Helper
  window.scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Attach safe scroll to buttons
  const downloadBtnHero = document.getElementById('download-btn-hero');
  if (downloadBtnHero) {
    downloadBtnHero.addEventListener('click', () => {
      const el = document.getElementById('download');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Animation on Scroll (Intersection Observer)
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all feature items and cards
  document.querySelectorAll('.step-card, .service-card, .menu-item, .feature-item, .pricing-card').forEach(el => {
    el.style.opacity = '0'; // Start hidden
    observer.observe(el);
  });
});
