(function () {
  "use strict";

  // Footer year
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Light/dark theme toggle
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.dataset.theme || (darkQuery.matches ? "dark" : "light");
  }

  function syncToggle() {
    if (!toggle) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");
    toggle.setAttribute("title", "Switch to " + next + " theme");
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    var color = getComputedStyle(root).getPropertyValue("--bg").trim();
    for (var i = 0; i < meta.length; i++) meta[i].setAttribute("content", color);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncToggle();
    });
    // Follow OS changes only until the visitor picks a theme themselves
    var onOsChange = function () {
      var saved = null;
      try { saved = localStorage.getItem("theme"); } catch (e) {}
      if (!saved) { delete root.dataset.theme; syncToggle(); }
    };
    if (darkQuery.addEventListener) darkQuery.addEventListener("change", onOsChange);
    else if (darkQuery.addListener) darkQuery.addListener(onOsChange);
    syncToggle();
  }

  // Cursor spotlight: only for fine pointers and when motion is OK
  var spotlight = document.querySelector(".spotlight");
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (spotlight && canHover && !reduceMotion) {
    var frame = null;
    var lastX = 0;
    var lastY = 0;

    window.addEventListener("pointermove", function (e) {
      lastX = e.clientX;
      lastY = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(function () {
        root.style.setProperty("--x", lastX + "px");
        root.style.setProperty("--y", lastY + "px");
        frame = null;
      });
      spotlight.classList.add("is-on");
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      spotlight.classList.remove("is-on");
    });
  }

  // Active nav item follows the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("data-nav")] = a; });

  function setActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute("data-nav") === id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  var sections = links
    .map(function (a) { return document.getElementById(a.getAttribute("data-nav")); })
    .filter(Boolean);

  var visible = {};
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      visible[entry.target.id] = entry.isIntersecting;
    });
    // Near the bottom of the page, the last section wins
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      setActive(sections[sections.length - 1].id);
      return;
    }
    for (var i = 0; i < sections.length; i++) {
      if (visible[sections[i].id]) { setActive(sections[i].id); return; }
    }
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach(function (s) { observer.observe(s); });
  setActive(sections[0].id);

  window.addEventListener("scroll", function () {
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      setActive(sections[sections.length - 1].id);
    }
  }, { passive: true });
})();
