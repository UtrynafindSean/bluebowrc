/* =========================================================
   BLUEBOW JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =======================================================
     HEADER SCROLL EFFECT
  ======================================================== */

  const header = document.getElementById("header");

  function updateHeader() {
    if (!header) return;

    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, { passive: true });

  /* =======================================================
     MOBILE MENU
  ======================================================== */

  const menuToggle = document.getElementById("menuToggle");

  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation",
      );
    });

    /* Close mobile menu after selecting a link */

    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  /* =======================================================
     REVEAL ANIMATIONS
  ======================================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  /* =======================================================
     SMOOTH INTERNAL LINKS
  ======================================================== */

  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  /* =======================================================
     PARALLAX HERO ORBITS
  ======================================================== */

  const heroVisual = document.querySelector(".hero-visual");

  if (heroVisual) {
    window.addEventListener(
      "mousemove",
      (event) => {
        if (window.innerWidth < 900) {
          return;
        }

        const x = (event.clientX / window.innerWidth - 0.5) * 2;

        const y = (event.clientY / window.innerHeight - 0.5) * 2;

        heroVisual.style.transform = `translate3d(${x * 8}px, ${y * 8}px, 0)`;
      },
      { passive: true },
    );
  }

  /* =======================================================
     CURRENT YEAR
  ======================================================== */

  const year = document.querySelector(".footer-bottom span");

  if (year) {
    year.textContent = `© ${new Date().getFullYear()} BlueBow Research & Consultancy Ltd`;
  }
});
