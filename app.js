(function () {
  // 1. Theme persistence (default: dark)
  const root = document.documentElement;
  const saved = localStorage.getItem("fes_theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  } else {
    root.setAttribute("data-theme", "dark");
  }

  function updateToggleLabel(btn) {
    const isLight = root.getAttribute("data-theme") === "light";
    btn.textContent = isLight ? "dark" : "light";
    btn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      updateToggleLabel(btn);
      btn.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        localStorage.setItem("fes_theme", next);
        updateToggleLabel(btn);
      });
    }

    // 2. Category filter on homepage
    const pills = document.querySelectorAll(".filter-pill");
    const cards = document.querySelectorAll(".note-card");
    if (pills.length && cards.length) {
      pills.forEach(function (pill) {
        pill.addEventListener("click", function () {
          pills.forEach(function (p) { p.classList.remove("active"); });
          pill.classList.add("active");
          const cat = pill.getAttribute("data-filter");
          cards.forEach(function (card) {
            const c = card.getAttribute("data-category");
            card.style.display = (cat === "all" || c === cat) ? "flex" : "none";
          });
        });
      });
    }

    // 3. Full-resolution Lightbox for all technical figures
    const imgs = document.querySelectorAll("figure.tech-fig img");
    if (imgs.length) {
      const box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = '<img alt="" /><div class="lightbox-caption"></div>';
      document.body.appendChild(box);
      const lbImg = box.querySelector("img");
      const lbCap = box.querySelector(".lightbox-caption");

      function closeBox() { box.classList.remove("open"); }
      box.addEventListener("click", closeBox);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeBox();
      });

      imgs.forEach(function (img) {
        img.addEventListener("click", function () {
          lbImg.src = img.src;
          lbImg.alt = img.alt || "";
          const capEl = img.closest("figure").querySelector("figcaption span:first-child");
          lbCap.textContent = capEl ? capEl.textContent : (img.alt || "Click anywhere or press ESC to close");
          box.classList.add("open");
        });
      });
    }
  });
})();
