document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navigation = document.getElementById("site-navigation");
  const currentYear = document.getElementById("current-year");
  const toTopButton = document.getElementById("to-top-button");
  const footer = document.querySelector("footer");
  const desktopQuery = window.matchMedia("(min-width: 1024px)");
  let footerVisible = false;

  const setScrollLock = function (locked) {
    document.documentElement.classList.toggle("overflow-hidden", locked);
    document.body.classList.toggle("overflow-hidden", locked);
  };

  const closeMobileMenu = function () {
    if (!hamburger) {
      return;
    }

    hamburger.checked = false;
    setScrollLock(false);
  };

  const updateToTopButton = function () {
    if (!toTopButton) {
      return;
    }

    const scrollTop =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    const shouldShow = !footerVisible && scrollTop > 200;

    toTopButton.classList.toggle("hidden", !shouldShow);
  };

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  if (hamburger) {
    hamburger.addEventListener("change", function () {
      setScrollLock(hamburger.checked && !desktopQuery.matches);
    });
  }

  if (navigation && hamburger) {
    navigation.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  desktopQuery.addEventListener("change", function (event) {
    if (event.matches) {
      closeMobileMenu();
    }
  });

  if (toTopButton) {
    toTopButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (footer && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      function (entries) {
        footerVisible = entries.some(function (entry) {
          return entry.isIntersecting;
        });
        updateToTopButton();
      },
      { rootMargin: "0px 0px -1px 0px" }
    );

    footerObserver.observe(footer);
  }

  window.addEventListener("scroll", updateToTopButton);
  updateToTopButton();
});
