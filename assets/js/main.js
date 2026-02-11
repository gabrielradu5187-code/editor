// Main JS: nav toggle, dark mode, scroll reveal, form validation

(function () {
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const storedTheme = window.localStorage.getItem("theme");
  const body = document.body;

  if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
    body.classList.add("dark-theme");
  }

  // Header nav toggle (mobile)
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Theme toggle
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = body.classList.toggle("dark-theme");
      window.localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  // Scroll reveal using IntersectionObserver
  const revealEls = document.querySelectorAll(".reveal-on-scroll");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback if IO not supported
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Simple contact form validation
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  function setFieldError(fieldName, message) {
    const errorEl = document.querySelector(
      `.field-error[data-error-for="${fieldName}"]`
    );
    if (!errorEl) return;
    errorEl.textContent = message || "";
  }

  function validateEmail(value) {
    // Simple email pattern; fine for client-side UX
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value.trim());
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      statusEl.textContent = "";

      const name = form.elements["name"].value.trim();
      const email = form.elements["email"].value.trim();
      const message = form.elements["message"].value.trim();

      let hasError = false;

      if (!name) {
        setFieldError("name", "Please enter your name.");
        hasError = true;
      } else {
        setFieldError("name", "");
      }

      if (!email) {
        setFieldError("email", "Please enter your email.");
        hasError = true;
      } else if (!validateEmail(email)) {
        setFieldError("email", "Please enter a valid email.");
        hasError = true;
      } else {
        setFieldError("email", "");
      }

      if (!message || message.length < 10) {
        setFieldError("message", "Please add a bit more detail (10+ characters).");
        hasError = true;
      } else {
        setFieldError("message", "");
      }

      if (hasError) {
        statusEl.textContent = "Please correct the highlighted fields.";
        statusEl.style.color = "#dc2626";
        return;
      }

      // Placeholder success (no backend wired up)
      statusEl.textContent =
        "Thanks for reaching out! This demo form doesn't send yet — connect it to your preferred service.";
      statusEl.style.color = "inherit";
      form.reset();
    });
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
})();