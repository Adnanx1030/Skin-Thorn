// ============================================
// SKIN & THORN — JAVASCRIPT
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const navbar = document.getElementById("navbar");
  const preloader = document.querySelector(".preloader");

  // ---------- PRELOADER ----------
  const hidePreloader = () => {
    if (!preloader) return;
    preloader.classList.add("hidden");
    window.setTimeout(() => {
      preloader.style.display = "none";
    }, 900);
  };

  window.addEventListener("load", () => {
    window.setTimeout(hidePreloader, 1800);
  });

  // Fallback in case load is delayed or blocked
  window.setTimeout(() => {
    if (preloader && !preloader.classList.contains("hidden")) {
      hidePreloader();
    }
  }, 5000);

  // ---------- NAVBAR SCROLL STATE ----------
  const updateNavbar = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };

  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  // ---------- REVEAL ON SCROLL ----------
  const revealTargets = [
    ".section-header",
    ".product-card",
    ".manifesto-content",
    ".final-content",
    ".footer-grid",
    ".footer-bottom",
    ".mid-content",
    ".hero-content > *"
  ];

  const revealElements = document.querySelectorAll(revealTargets.join(","));

  revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity 0.9s ease, transform 0.9s ease";
    el.style.willChange = "opacity, transform";
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = entry.target;
        target.style.opacity = "1";
        target.style.transform = "translateY(0)";
        observer.unobserve(target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -80px 0px" }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Stagger product cards
  document.querySelectorAll(".grid-3").forEach((grid) => {
    const cards = grid.querySelectorAll(".product-card");
    cards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 90}ms`;
    });
  });

  // ---------- PARALLAX HOVER / POINTER MOTION ----------
  const parallaxCards = document.querySelectorAll("[data-parallax]");

  parallaxCards.forEach((card) => {
    let rafId = null;

    const reset = () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = "translate3d(0,0,0) scale(1)";
      card.style.transition = "transform 350ms ease";
    };

    const move = (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        card.style.transition = "transform 80ms linear";
        card.style.transform = `perspective(1000px) translate3d(0, -4px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
      });
    };

    card.addEventListener("mousemove", move);
    card.addEventListener("mouseleave", reset);
    card.addEventListener("mouseenter", () => {
      card.style.willChange = "transform";
    });
  });

  // ---------- HERO TEXT MICRO-ANIMATION ----------
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const words = heroTitle.querySelectorAll(".word");
    words.forEach((word, index) => {
      word.style.transitionDelay = `${1.75 + index * 0.18}s`;
    });
  }

  // ---------- SMOOTH ANCHOR SCROLL ----------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // ---------- NEWSLETTER FORM ----------
  const newsletterForm = document.querySelector(".newsletter-form");
  const newsletterInput = newsletterForm?.querySelector("input[type='email']");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const email = newsletterInput?.value.trim();
      if (!email) {
        newsletterInput?.focus();
        return;
      }

      newsletterForm.reset();
      const button = newsletterForm.querySelector("button");
      const originalText = button?.textContent || "→";

      if (button) {
        button.textContent = "✓";
        button.setAttribute("aria-label", "Subscribed");

        window.setTimeout(() => {
          button.textContent = originalText;
          button.removeAttribute("aria-label");
        }, 1400);
      }
    });
  }

  // ---------- REDUCE MOTION SAFETY ----------
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    revealElements.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.transition = "none";
    });

    parallaxCards.forEach((card) => {
      card.style.transform = "none";
    });
  }

  updateNavbar();
});