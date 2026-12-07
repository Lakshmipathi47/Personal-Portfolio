/* =========================================================
   PERSONAL PORTFOLIO - VANILLA JAVASCRIPT
   Features:
   1. Mobile Hamburger Navigation Menu
   2. Smooth Scrolling with Fixed Navbar Offset
   3. Active Navigation Highlight & Sticky Header Shadow
   4. Back-to-Top Button Visibility & Scroll Action
   5. Client-Side Contact Form Validation (No Backend)
   6. Dynamic Copyright Year
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Select key DOM elements
  const header = document.getElementById("header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const backToTopBtn = document.getElementById("back-to-top");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const currentYearEl = document.getElementById("current-year");

  /* -------------------------------------------------------
     1. DYNAMIC COPYRIGHT YEAR
     ------------------------------------------------------- */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------------------------------------------
     2. MOBILE HAMBURGER MENU TOGGLE
     ------------------------------------------------------- */
  function closeMobileMenu() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when clicking outside the header/navbar
    document.addEventListener("click", (event) => {
      if (navMenu.classList.contains("open") && !header.contains(event.target)) {
        closeMobileMenu();
      }
    });

    // Close menu when pressing the Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        closeMobileMenu();
        navToggle.focus();
      }
    });
  }

  /* -------------------------------------------------------
     3. SMOOTH SCROLLING FOR IN-PAGE LINKS
     ------------------------------------------------------- */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();

      // Calculate target position minus fixed navbar height
      const navHeight = header ? header.offsetHeight : 0;
      const targetPosition =
        targetSection.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });

      // Close mobile menu after navigating on smaller screens
      if (navMenu && navMenu.classList.contains("open")) {
        closeMobileMenu();
      }
    });
  });

  /* -------------------------------------------------------
     4. SCROLL HANDLER: STICKY HEADER, ACTIVE LINK & BACK-TO-TOP
     ------------------------------------------------------- */
  function handleScroll() {
    const scrollY = window.scrollY;

    // Add shadow/border to header once page is scrolled
    if (header) {
      header.classList.toggle("scrolled", scrollY > 20);
    }

    // Show back-to-top button after scrolling down 350px
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 350);
    }

    // Highlight the navigation link for the section currently in view
    const navHeight = header ? header.offsetHeight : 0;
    let activeSectionId = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - navHeight - 80;
      const sectionBottom = sectionTop + section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        activeSectionId = section.getAttribute("id");
      }
    });

    // Ensure the last section highlights when scrolled to the bottom of the page
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 10) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) {
        activeSectionId = lastSection.getAttribute("id");
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${activeSectionId}`);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* -------------------------------------------------------
     5. BACK-TO-TOP BUTTON CLICK ACTION
     ------------------------------------------------------- */
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* -------------------------------------------------------
     6. CONTACT FORM VALIDATION (CLIENT-SIDE ONLY)
     ------------------------------------------------------- */
  if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    // Simple, reliable email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Show or clear an error message for a specific input field
    function setFieldError(inputEl, message) {
      const errorEl = document.getElementById(`${inputEl.id}-error`);
      if (message) {
        inputEl.classList.add("input-error");
        inputEl.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = message;
        return false;
      }

      inputEl.classList.remove("input-error");
      inputEl.setAttribute("aria-invalid", "false");
      if (errorEl) errorEl.textContent = "";
      return true;
    }

    // Individual field validator
    function validateField(inputEl) {
      const value = inputEl.value.trim();

      switch (inputEl.id) {
        case "name":
          if (!value) return setFieldError(inputEl, "Please enter your full name.");
          if (value.length < 2) {
            return setFieldError(inputEl, "Name must be at least 2 characters.");
          }
          return setFieldError(inputEl, "");

        case "email":
          if (!value) return setFieldError(inputEl, "Please enter your email address.");
          if (!emailPattern.test(value)) {
            return setFieldError(inputEl, "Please enter a valid email address.");
          }
          return setFieldError(inputEl, "");

        case "subject":
          if (!value) return setFieldError(inputEl, "Please enter a subject.");
          if (value.length < 3) {
            return setFieldError(inputEl, "Subject must be at least 3 characters.");
          }
          return setFieldError(inputEl, "");

        case "message":
          if (!value) return setFieldError(inputEl, "Please write your message.");
          if (value.length < 10) {
            return setFieldError(inputEl, "Message must be at least 10 characters.");
          }
          return setFieldError(inputEl, "");

        default:
          return true;
      }
    }

    const fields = [nameInput, emailInput, subjectInput, messageInput];

    // Live feedback on blur and while typing after an error appears
    fields.forEach((field) => {
      if (!field) return;

      field.addEventListener("blur", () => {
        validateField(field);
      });

      field.addEventListener("input", () => {
        if (field.classList.contains("input-error")) {
          validateField(field);
        }
        if (formStatus && formStatus.classList.contains("error")) {
          formStatus.className = "form-status";
          formStatus.textContent = "";
        }
      });
    });

    // Validate all fields on form submit
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const results = fields.map((field) => (field ? validateField(field) : true));
      const isFormValid = results.every(Boolean);

      if (!isFormValid) {
        if (formStatus) {
          formStatus.className = "form-status error";
          formStatus.textContent = "Please fix the highlighted errors before sending.";
        }
        const firstInvalid = fields.find((field) => field && field.classList.contains("input-error"));
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // No backend: display a friendly confirmation message locally
      const senderName = nameInput.value.trim();
      if (formStatus) {
        formStatus.className = "form-status success";
        formStatus.textContent = `Thank you, ${senderName}! Your message has been validated and recorded locally (static demo without a backend server).`;
      }

      contactForm.reset();
      fields.forEach((field) => {
        if (field) field.setAttribute("aria-invalid", "false");
      });
    });
  }
});
