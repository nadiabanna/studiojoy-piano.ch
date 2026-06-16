/* Studio Joy — mobile nav toggle + Formspree contact form (progressive enhancement). */
(function () {
  "use strict";

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var body = document.body;
  var backdrop = document.querySelector(".nav-backdrop");

  function closeNav() {
    body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeNav);
  document.querySelectorAll(".nav-list a").forEach(function (a) {
    a.addEventListener("click", closeNav);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---- Contact form via Formspree (AJAX, no page reload) ---- */
  var form = document.querySelector(".contact-form");
  if (form) {
    var success = document.querySelector(".form-success");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var data = new FormData(form);
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "…"; }
      fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            form.hidden = true;
            if (success) { success.classList.add("show"); success.focus(); }
          } else {
            res.json().then(function (d) {
              alert(d && d.errors ? d.errors.map(function (x) { return x.message; }).join("\n") : "Oops — something went wrong. Please try again or call us.");
            }).catch(function () { alert("Oops — something went wrong. Please try again or call us."); });
          }
        })
        .catch(function () { alert("Network error. Please try again or call us."); })
        .finally(function () {
          if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Send"; }
        });
    });
  }
})();
