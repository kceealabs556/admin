/* =========================================
   ADMIN BEAUTY
   Cinematic Scroll Experience
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     MOBILE NAVIGATION
  ====================================== */

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }


  /* =====================================
     CINEMATIC SCROLL ZOOM
     Animation 11
  ====================================== */

  const scrollTrack = document.querySelector(".hero-scroll-track");
  const heroProduct = document.querySelector("#hero-product");
  const heroGlow = document.querySelector(".hero-glow");
  const heroContent = document.querySelector(".hero-content");
  const heroCaption = document.querySelector(".hero-visual-caption");
  const heroBottom = document.querySelector(".hero-bottom");

  const clamp = (value, min, max) => {
    return Math.min(Math.max(value, min), max);
  };

  let ticking = false;

  const updateCinematicZoom = () => {
    if (!scrollTrack) return;

    const trackRect = scrollTrack.getBoundingClientRect();
    const scrollDistance = scrollTrack.offsetHeight - window.innerHeight;

    const progress = scrollDistance > 0
      ? clamp(-trackRect.top / scrollDistance, 0, 1)
      : 0;

    /*
      CAMERA ZOOM
      The product grows as the visitor scrolls.
    */

    const zoom = 1 + progress * 2.1;
    const verticalMove = progress * -45;
    const rotation = progress * -5;

    if (heroProduct) {
      heroProduct.style.transform = `
        translate3d(0, ${verticalMove}px, 0)
        scale(${zoom})
        rotate(${rotation}deg)
      `;

      heroProduct.style.transformOrigin = "center center";
    }

    /*
      EXPANDING LIGHT
    */

    if (heroGlow) {
      const glowScale = 1 + progress * 1.8;

      heroGlow.style.transform = `scale(${glowScale})`;
      heroGlow.style.opacity = String(0.75 - progress * 0.35);
    }

    /*
      HEADLINE FADES AS CAMERA APPROACHES
    */

    if (heroContent) {
      const textOpacity = 1 - clamp(progress / 0.48, 0, 1);

      heroContent.style.opacity = String(textOpacity);

      heroContent.style.transform = `
        translate3d(0, ${progress * -75}px, 0)
      `;
    }

    /*
      PRODUCT CAPTION FADES
    */

    if (heroCaption) {
      heroCaption.style.opacity = String(
        1 - clamp(progress / 0.85, 0, 1)
      );
    }

    /*
      SCROLL INDICATOR FADES
    */

    if (heroBottom) {
      heroBottom.style.opacity = String(
        1 - clamp(progress / 0.2, 0, 1)
      );
    }

    ticking = false;
  };

  const requestCinematicUpdate = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateCinematicZoom);
      ticking = true;
    }
  };

  if (scrollTrack) {
    window.addEventListener("scroll", requestCinematicUpdate, {
      passive: true
    });

    window.addEventListener("resize", requestCinematicUpdate);

    updateCinematicZoom();
  }


  /* =====================================
     NEWSLETTER DEMO INTERACTION
  ====================================== */

  const newsletterForm = document.querySelector(".newsletter-form");
  const newsletterEmail = document.querySelector("#newsletter-email");

  if (newsletterForm && newsletterEmail) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!newsletterEmail.checkValidity()) {
        newsletterEmail.reportValidity();
        return;
      }

      alert("Thank you for your interest in ADMIN BEAUTY!");

      newsletterForm.reset();
    });
  }


  /* =====================================
     CURRENT YEAR
  ====================================== */

  const yearElement = document.querySelector("[data-year]");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});