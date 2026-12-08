document.querySelectorAll(".site-header").forEach(header => {
  const title = header.querySelector("h1");
  const desktopMenu = header.querySelector(".desktop-menu");
  const drawerToggle = header.querySelector(".mobile-menu-toggle");
  const drawer = header.querySelector(".drawer");

  function updateMenu() {
    desktopMenu.classList.remove("is-hidden");
    drawerToggle.classList.remove("is-visible");

    const titleRect = title.getBoundingClientRect();
    const menuRect = desktopMenu.getBoundingClientRect();
    const menuWrapped = menuRect.top > titleRect.top + titleRect.height / 2;

    desktopMenu.classList.toggle("is-hidden", menuWrapped);
    drawerToggle.classList.toggle("is-visible", menuWrapped);

    if (!menuWrapped && drawer.open) {
      drawer.close();
    }
  }

  updateMenu();
  window.addEventListener("resize", updateMenu);
  window.addEventListener("load", updateMenu, { once: true });
});
