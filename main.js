// Theme toggle
(function () {
  var root = document.documentElement;
  var button = document.querySelector(".theme-toggle");
  button.addEventListener("click", function () {
    var current = root.dataset.theme;
    if (!current) {
      current = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    var next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();

// Publication filter tabs
(function () {
  var buttons = document.querySelectorAll(".segmented button");
  var items = document.querySelectorAll(".pubs li");

  function apply(filter) {
    buttons.forEach(function (b) {
      b.setAttribute("aria-selected", b.dataset.filter === filter ? "true" : "false");
    });
    items.forEach(function (li) {
      li.hidden = !(filter === "all" || li.dataset.group === filter);
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.filter); });
  });
  apply("selected");
})();

// Highlight the nav tab of the section in view
(function () {
  var links = document.querySelectorAll(".tabs a");
  var sections = [];
  links.forEach(function (a) {
    var section = document.querySelector(a.getAttribute("href"));
    if (section) sections.push({ link: a, section: section });
  });

  function update() {
    var marker = window.scrollY + 120;
    var current = sections[0];
    sections.forEach(function (s) {
      if (s.section.offsetTop <= marker) current = s;
    });
    var atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1];
    links.forEach(function (a) { a.classList.toggle("active", a === current.link); });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
