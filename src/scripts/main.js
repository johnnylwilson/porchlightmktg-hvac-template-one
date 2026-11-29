/* Local-service template — minimal progressive enhancement.
   Every feature is optional: pages remain readable and navigable without JS
   (FAQ panels and the nav start open/visible until JS runs). */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Scroll fade-in ---------------------------------------------------------- */
  window.__revealReady = true;
  const revealTargets = document.querySelectorAll("main > section, main > .cta-band");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* Mobile navigation ---------------------------------------------------- */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.getElementById("primary-nav");
  if (navToggle && nav) {
    const setNav = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.querySelector("[data-nav-label]").textContent = open ? "Close" : "Menu";
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };
    navToggle.addEventListener("click", () => setNav(navToggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navToggle.focus();
      }
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setNav(false); });
  }

  /* Services dropdown (disclosure pattern) ------------------------------- */
  document.querySelectorAll("[data-dropdown]").forEach((wrap) => {
    const btn = wrap.querySelector("button");
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const set = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
    };
    const hoverMQ = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    btn.addEventListener("click", () => {
      // With a mouse the panel is already open on hover; a click keeps it open rather than closing it.
      if (hoverMQ.matches && wrap.matches(":hover")) return set(true);
      set(btn.getAttribute("aria-expanded") !== "true");
    });
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        e.stopPropagation();
        set(false);
        btn.focus();
      }
    });
    wrap.addEventListener("mouseenter", () => { if (hoverMQ.matches) set(true); });
    wrap.addEventListener("mouseleave", () => { if (hoverMQ.matches) set(false); });
    wrap.addEventListener("focusout", (e) => { if (!wrap.contains(e.relatedTarget)) set(false); });
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) set(false); });
  });

  /* FAQ accordion -------------------------------------------------------- */
  document.querySelectorAll("[data-accordion] .accordion__trigger").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    // Collapse on load (content is visible without JS).
    if (btn.getAttribute("aria-expanded") !== "true") panel.hidden = true;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  /* Blog category filters — visual-only in the prototype ----------------- */
  document.querySelectorAll("[data-filter-bar] button").forEach((btn, _, all) => {
    btn.addEventListener("click", () => all.forEach((b) => b.setAttribute("aria-pressed", String(b === btn))));
  });

  /* Demo forms (hero schedule forms + contact form) — local-only validation */
  const params = new URLSearchParams(window.location.search);
  const rules = {
    name: (v) => v.trim().length >= 2 || "Please enter your name.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter an email like name@example.com.",
    phone: (v) => v.replace(/\D/g, "").length >= 10 || "Enter a 10-digit phone number, including area code.",
    zip: (v) => /^\d{5}$/.test(v.trim()) || "Enter a 5-digit ZIP code.",
    service: (v) => v !== "" || "Choose the service you need.",
    consent: (_, el) => el.checked || "Please confirm you agree to be contacted.",
  };

  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    const select = form.querySelector('select[name="service"]');
    if (select && params.get("service")) {
      const match = [...select.options].find((o) => o.value === params.get("service"));
      if (match) select.value = match.value;
    }
    const status = form.querySelector("[data-form-status]");

    const validate = (el) => {
      const result = rules[el.name](el.value, el);
      const field = el.closest(".field, .consent");
      const msg = field.querySelector(".field__error");
      const ok = result === true;
      field.classList.toggle("has-error", !ok);
      el.setAttribute("aria-invalid", String(!ok));
      if (msg) {
        if (!msg.id) msg.id = el.id + "-error";
        const described = (el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
        if (!described.includes(msg.id)) el.setAttribute("aria-describedby", described.concat(msg.id).join(" "));
        msg.textContent = ok ? "" : result;
      }
      return ok;
    };

    const fields = [...form.elements].filter((el) => rules[el.name]);
    fields.forEach((el) => {
      // Re-validate while typing (not on blur) so clearing an error never shifts layout mid-click.
      const recheck = () => { if (el.getAttribute("aria-invalid")) validate(el); };
      el.addEventListener("input", recheck);
      el.addEventListener("change", recheck);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Prototype: never submits anywhere.
      const invalid = fields.filter((el) => !validate(el));
      status.hidden = false;
      if (invalid.length) {
        status.className = "form-status form-status--error";
        status.textContent = `Please fix ${invalid.length} ${invalid.length === 1 ? "field" : "fields"} highlighted below.`;
        invalid[0].focus();
        return;
      }
      status.className = "form-status form-status--success";
      status.textContent = "Prototype only — nothing was sent. In production this confirms the request and explains when to expect a call back.";
      status.focus();
      form.reset();
      fields.forEach((el) => el.removeAttribute("aria-invalid"));
    });
  });
})();
