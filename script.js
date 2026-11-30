// Emmanuel Fulfilled: small bits of behaviour for the site
(function () {
  "use strict";

  var root = document.documentElement;

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  // ---------- Light / dark theme toggle ----------
  // The saved choice is applied by a tiny script in <head> before the page paints.
  var themeToggle = document.getElementById("theme-toggle");
  var darkQuery = null;
  try {
    darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  } catch (e) {}

  function currentTheme() {
    var chosen = root.getAttribute("data-theme");
    if (chosen === "light" || chosen === "dark") return chosen;
    return darkQuery && darkQuery.matches ? "dark" : "light";
  }

  function syncThemeToggle() {
    if (themeToggle) themeToggle.setAttribute("aria-pressed", currentTheme() === "dark" ? "true" : "false");
  }

  if (themeToggle) {
    themeToggle.hidden = false;
    syncThemeToggle();
    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncThemeToggle();
    });
    // If no choice was saved, keep the button in step with the device setting
    if (darkQuery) {
      if (darkQuery.addEventListener) darkQuery.addEventListener("change", syncThemeToggle);
      else if (darkQuery.addListener) darkQuery.addListener(syncThemeToggle);
    }
  }

  // ---------- Local time in Dublin ----------
  var clockEls = document.querySelectorAll("[data-clock]");
  var timeFormat = null;
  try {
    timeFormat = new Intl.DateTimeFormat("en-IE", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "Europe/Dublin"
    });
  } catch (e) {}

  function updateClock() {
    if (!timeFormat || !clockEls.length) return;
    var time = timeFormat.format(new Date());
    clockEls.forEach(function (el) {
      el.textContent = " · " + time + " local time";
    });
  }
  updateClock();
  if (clockEls.length) setInterval(updateClock, 20000);

  // ---------- Smooth scrolling for in-page links, keeping the address bar in sync ----------
  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;

    var id = link.getAttribute("href").slice(1);
    var behavior = reduceMotion ? "auto" : "smooth";

    if (id === "top") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: behavior });
      try { history.pushState(null, "", location.pathname + location.search); } catch (e) {}
      return;
    }

    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: behavior, block: "start" });

    if (link.classList.contains("skip")) {
      target.setAttribute("tabindex", "-1");
      try { target.focus({ preventScroll: true }); } catch (e) {}
    } else {
      try { history.pushState(null, "", "#" + id); } catch (e) {}
    }
  });

  // ---------- Highlight the section you're reading in the nav ----------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  if ("IntersectionObserver" in window && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (a) {
      linkFor[a.getAttribute("href").slice(1)] = a;
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
        var active = linkFor[entry.target.id];
        if (active) active.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    ["top", "about", "projects", "cv", "contact"].forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  // ---------- Project filters ----------
  var filterGroup = document.querySelector("[data-filters]");
  var filterButtons = filterGroup ? Array.prototype.slice.call(filterGroup.querySelectorAll("[data-filter]")) : [];
  var filterables = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
  var earlierGroup = document.querySelector("[data-earlier]");
  var filterStatus = document.getElementById("filter-status");

  function applyFilter(category) {
    var shown = 0;
    filterables.forEach(function (card) {
      var categories = (card.getAttribute("data-category") || "").split(/\s+/);
      var match = category === "all" || categories.indexOf(category) !== -1;
      card.hidden = !match;
      if (match) shown++;
    });
    // Hide the "Earlier projects" heading when none of its cards match
    if (earlierGroup) {
      earlierGroup.hidden = !earlierGroup.querySelector("[data-category]:not([hidden])");
    }
    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-filter") === category ? "true" : "false");
    });
    if (filterStatus) {
      filterStatus.textContent = "Showing " + shown + (shown === 1 ? " project" : " projects");
    }
  }

  if (filterGroup && filterButtons.length && filterables.length) {
    filterGroup.hidden = false;
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyFilter(button.getAttribute("data-filter") || "all");
      });
    });
  }

  // ---------- Project detail pop-ups ----------
  // Uses the native <dialog>, which traps focus and closes on Escape.
  // The close buttons sit in <form method="dialog">, so they work without this script.
  Array.prototype.slice.call(document.querySelectorAll("[data-dialog-open]")).forEach(function (button) {
    var dialog = document.getElementById(button.getAttribute("data-dialog-open"));
    if (!dialog) return;

    if (typeof dialog.showModal !== "function") {
      // Very old browser: no pop-up support, so show the details inline instead
      button.hidden = true;
      dialog.setAttribute("open", "");
      return;
    }

    button.addEventListener("click", function () {
      if (dialog.open) return;
      try {
        dialog.showModal();
      } catch (e) {
        dialog.setAttribute("open", "");
      }
    });

    // Put focus back on the button that opened it
    dialog.addEventListener("close", function () {
      try { button.focus({ preventScroll: true }); } catch (e) {}
    });

    // Clicking the dimmed area outside the pop-up closes it
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  });

  // ---------- "Download my CV": always download, never open a preview tab ----------
  function saveBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Give the browser time to start the download before freeing the file
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  var canFetchFile =
    location.protocol !== "file:" &&
    typeof window.fetch === "function" &&
    typeof window.Blob === "function" &&
    !!window.URL && typeof URL.createObjectURL === "function";

  Array.prototype.slice.call(document.querySelectorAll("[data-download-cv]")).forEach(function (link) {
    link.addEventListener("click", function (event) {
      // Opened from file://, an old browser, or a modified click (new tab, save as):
      // let the browser follow the link normally.
      if (!canFetchFile) return;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      if (link.getAttribute("aria-busy") === "true") return;   // already downloading

      var href = link.href;
      var filename = link.getAttribute("download") || "Emmanuel_Fulfilled_CV.pdf";
      link.setAttribute("aria-busy", "true");

      fetch(href, { credentials: "same-origin" })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          return response.blob();
        })
        .then(function (blob) {
          saveBlob(blob, filename);
        })
        .catch(function () {
          // Couldn't fetch it: fall back to plain navigation to the PDF
          window.location.href = href;
        })
        .then(function () {
          link.removeAttribute("aria-busy");
        });
    });
  });

  // ---------- Copy email address button ----------
  var copyBtn = document.getElementById("copy-email");
  var emailEl = document.getElementById("email");
  var statusEl = document.getElementById("copy-status");
  var resetTimer = null;

  function flash(label, message) {
    copyBtn.textContent = label;
    statusEl.textContent = message;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(function () {
      copyBtn.textContent = "Copy";
      statusEl.textContent = "";
    }, 2200);
  }

  function selectEmail() {
    try {
      var range = document.createRange();
      range.selectNodeContents(emailEl);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    } catch (e) {}
    flash("Selected", "Email address selected, ready to copy");
  }

  if (copyBtn && emailEl && statusEl) {
    copyBtn.addEventListener("click", function () {
      var address = emailEl.textContent.trim();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(address).then(function () {
            flash("Copied", "Email address copied");
          }, selectEmail);
        } else {
          selectEmail();
        }
      } catch (e) {
        selectEmail();
      }
    });
  }
})();
