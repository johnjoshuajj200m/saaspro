// ===== INTERSECTION OBSERVER: Scroll-based reveal animations =====
// Reveals elements as they scroll into view with fade and translate effect

const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add show class to trigger animation
      entry.target.classList.add('show');
      // Unobserve to prevent repeated animations
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all feature elements for scroll animations
document.querySelectorAll('.feature').forEach(el => {
  observer.observe(el);
});


// ===== 3D PARALLAX TILT EFFECT: Revenue card mouse tracking =====
// Creates subtle 3D perspective based on mouse position
// Disabled on mobile devices (touch-only)

const revenueCard = document.querySelector('.hero-card .glass');

// Only apply tilt on devices with hover capability (desktop)
if (revenueCard && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  revenueCard.addEventListener('mousemove', e => {
    // Get card position and dimensions
    const rect = revenueCard.getBoundingClientRect();
    const cardCenterX = rect.width / 2;
    const cardCenterY = rect.height / 2;

    // Calculate mouse position relative to card center
    const mouseX = e.clientX - rect.left - cardCenterX;
    const mouseY = e.clientY - rect.top - cardCenterY;

    // Calculate tilt angle (max 8 degrees)
    const tiltX = (mouseY / cardCenterY) * 8;
    const tiltY = (mouseX / cardCenterX) * -8;

    // Apply 3D transform
    revenueCard.style.transform = `
      perspective(1200px)
      rotateX(${tiltX}deg)
      rotateY(${tiltY}deg)
      translateZ(20px)
    `;
  });

  // Reset tilt when mouse leaves card
  revenueCard.addEventListener('mouseleave', () => {
    revenueCard.style.transform = `
      perspective(1200px)
      rotateX(0deg)
      rotateY(0deg)
      translateZ(0px)
    `;
  });

  // Smooth transition when resetting
  revenueCard.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
}


// ===== FAQ TOGGLE: Smooth accordion interaction =====
// Toggle FAQ items with smooth transitions

document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const faqItem = btn.parentElement;
    faqItem.classList.toggle('open');
  });
});


// ===== HERO ENTRANCE: Fade-in animations on page load =====
// Ensures hero elements fade in when page loads

window.addEventListener('load', () => {
  // Hero animations are triggered by CSS automatically
  // This ensures animations run after DOM is fully loaded
  document.querySelector('.hero-grid')?.style.visibility = 'visible';
});
