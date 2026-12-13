/* ------------------------------------------------------------------
   Site settings. Fill in your own links here; empty entries are hidden.
   No e-mail address is stored anywhere on this site. The contact form
   sends messages through a form service (see contact.html / README).
------------------------------------------------------------------- */
window.SITE = {
  links: {
    linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name/"
    instagram: "https://www.instagram.com/felixwin2710/",
    github: "https://github.com/Felix-BasementCNC"
  },
  // Formspree endpoint, e.g. "https://formspree.io/f/abcdwxyz".
  // Leave empty to hide the form.
  formEndpoint: ""
};

(function () {
  document.documentElement.classList.remove("no-js");

  /* ---- contact page: links + form ---- */
  var linkBox = document.getElementById("social-links");
  if (linkBox) {
    var names = { linkedin: "LinkedIn", instagram: "Instagram", github: "GitHub" };
    Object.keys(names).forEach(function (k) {
      var url = window.SITE.links[k];
      if (!url) return;
      var a = document.createElement("a");
      a.href = url;
      a.textContent = names[k];
      a.target = "_blank";
      a.rel = "noopener noreferrer me";
      linkBox.appendChild(a);
    });
  }

  var form = document.getElementById("contact-form");
  var formSection = document.getElementById("form-section");
  if (form && formSection) {
    if (!window.SITE.formEndpoint) {
      formSection.hidden = true;
    } else {
      var status = document.getElementById("form-status");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        status.textContent = I18N.t("co.sending");
        fetch(window.SITE.formEndpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        }).then(function (r) {
          if (r.ok) { form.reset(); status.textContent = I18N.t("co.ok"); }
          else { status.textContent = I18N.t("co.err"); }
        }).catch(function () {
          status.textContent = I18N.t("co.err");
        });
      });
    }
  }

  /* ---- projects page: filter by label ---- */
  var cards = document.querySelector(".cards");
  var chipBox = document.getElementById("filters");
  if (cards && chipBox) {
    var items = cards.querySelectorAll(".card");
    var seen = [];
    for (var i = 0; i < items.length; i++) {
      var l = items[i].getAttribute("data-label");
      if (seen.indexOf(l) < 0) seen.push(l);
    }
    var make = function (key, i18n) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("data-f", key); b.setAttribute("data-i18n", i18n);
      b.setAttribute("aria-pressed", key === "all" ? "true" : "false");
      b.addEventListener("click", function () {
        var f = this.getAttribute("data-f");
        var all = chipBox.querySelectorAll("button");
        for (var a = 0; a < all.length; a++) all[a].setAttribute("aria-pressed", all[a] === this ? "true" : "false");
        for (var c = 0; c < items.length; c++) items[c].hidden = !(f === "all" || items[c].getAttribute("data-label") === f);
      });
      chipBox.appendChild(b);
    };
    if (seen.length > 1) { make("all", "pr.all"); seen.forEach(function (k) { make(k, "label." + k); }); }
  }
})();
