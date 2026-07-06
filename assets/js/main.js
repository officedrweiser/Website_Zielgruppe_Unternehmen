(function () {
  "use strict";

  // Sticky header
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  var navToggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  var navClose = document.querySelector(".mobile-nav-close");
  var openNav = function () {
    mobileNav.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };
  var closeNav = function () {
    mobileNav.classList.remove("is-open");
    document.body.style.overflow = "";
  };
  if (navToggle) navToggle.addEventListener("click", openNav);
  if (navClose) navClose.addEventListener("click", closeNav);
  document.querySelectorAll(".mobile-nav a").forEach(function (a) {
    a.addEventListener("click", closeNav);
  });

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact form -> mailto (no backend available)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#cf-name").value.trim();
      var company = form.querySelector("#cf-company").value.trim();
      var email = form.querySelector("#cf-email").value.trim();
      var phone = form.querySelector("#cf-phone").value.trim();
      var topic = form.querySelector("#cf-topic").value;
      var message = form.querySelector("#cf-message").value.trim();
      var status = form.querySelector(".form-status");

      if (!name || !email || !message) {
        status.textContent = "Bitte füllen Sie Name, E-Mail und Nachricht aus.";
        status.classList.add("is-visible");
        return;
      }

      var subject = "Anfrage über die Website" + (topic ? " – " + topic : "");
      var bodyLines = [
        "Name: " + name,
        company ? "Unternehmen: " + company : "",
        "E-Mail: " + email,
        phone ? "Telefon: " + phone : "",
        "",
        message
      ].filter(Boolean);

      var mailto =
        "mailto:office@drweiser.at?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      window.location.href = mailto;
      status.textContent = "Ihr E-Mail-Programm wird geöffnet – bitte senden Sie die vorbereitete Nachricht ab.";
      status.classList.add("is-visible");
    });
  }
})();
