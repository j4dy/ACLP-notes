(() => {
  // 1. Central list of ACLP Notes pages — add new notes here to update the menu everywhere.
  const NOTES_PAGES = [
    { href: "index.html", label: "All Notes" },
    { href: "andragogy.html", label: "Andragogy vs. Illeris" },
    { href: "blooms-taxonomy.html", label: "Bloom’s 3 Domains" },
    { href: "instructional-design-model.html", label: "ID Models & L.E.A.D." },
    { href: "active-learning.html", label: "Silberman Active Learning" },
    { href: "diiie.html", label: "D.I.I.I.E. Approaches" },
    { href: "additional-theories.html", label: "Other Cited Theories" },
    { href: "classroom-design-exercise.html", label: "Classroom Exercise" }
  ];

  // 2. Google Analytics 4 — paste your G-XXXXXXXXXX Measurement ID here once created.
  const GA_MEASUREMENT_ID = "";

  if (GA_MEASUREMENT_ID) {
    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);
  }

  // 3. Render common navigation menu at the top of <body>.
  function renderNav() {
    if (document.querySelector(".aclp-nav")) return;

    const currentFile = window.location.pathname.split("/").pop() || "index.html";

    const nav = document.createElement("nav");
    nav.className = "aclp-nav";
    nav.setAttribute("aria-label", "ACLP Study Notes");

    const brand = document.createElement("a");
    brand.className = "aclp-nav__brand";
    brand.href = "index.html";
    brand.textContent = "ACLP 3.0 Notes";
    nav.appendChild(brand);

    const list = document.createElement("ul");
    list.className = "aclp-nav__links";

    NOTES_PAGES.forEach(({ href, label }) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      if (currentFile === href || (currentFile === "" && href === "index.html")) {
        link.setAttribute("aria-current", "page");
      }
      li.appendChild(link);
      list.appendChild(li);
    });

    nav.appendChild(list);
    document.body.prepend(nav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderNav);
  } else {
    renderNav();
  }
})();
