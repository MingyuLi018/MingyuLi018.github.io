(() => {
  const menu = document.querySelector(".menu-trigger");
  const links = document.getElementById("menu-links");
  if (menu && links) {
    const setMenu = (open) => {
      menu.setAttribute("aria-expanded", String(open));
      links.classList.toggle("is-open", open);
    };
    menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && links.classList.contains("is-open")) {
        setMenu(false);
        menu.focus();
      }
    });
  }

  const tabs = document.querySelectorAll("#projectsTabs [role=tab]");
  if (tabs.length) {
    function selectTab(id) {
      tabs.forEach((tab) => {
        const selected = tab.hash === id;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        panel.classList.toggle("active", selected);
        panel.classList.toggle("show", selected);
      });
    }
    function followHash() {
      selectTab(location.hash === "#competitions" ? "#competitions" : "#research");
      if (!location.hash.startsWith("#project--")) return;
      const project = document.getElementById(location.hash.slice(1));
      if (!project) return;
      const details = project.querySelector("details");
      if (details) details.open = true;
      project.scrollIntoView({ block: "start" });
    }
    tabs.forEach((tab) => {
      tab.addEventListener("click", (event) => {
        event.preventDefault();
        selectTab(tab.hash);
        history.replaceState(null, "", tab.hash);
      });
    });
    followHash();
    window.addEventListener("hashchange", followHash);
  }

  const langSwitch = document.querySelector(".switch-lang");
  if (langSwitch) {
    const destination = langSwitch.pathname;
    const matchSection = () => {
      langSwitch.setAttribute("href", destination + location.hash);
    };
    matchSection();
    window.addEventListener("hashchange", matchSection);
    tabs.forEach((tab) => tab.addEventListener("click", matchSection));
  }

  const study = document.querySelector(".hand-study");
  if (study) {
    const views = study.querySelectorAll(".hand-view");
    let index = 0;
    function changeView(step) {
      views[index].hidden = true;
      index = (index + step + views.length) % views.length;
      views[index].hidden = false;
      study.querySelector(".figure-no").textContent = "Fig. " + String(index + 1).padStart(2, "0");
      study.querySelector(".figure-name").textContent = views[index].dataset.caption;
    }
    study.querySelectorAll("[data-step]").forEach((button) => {
      button.addEventListener("click", () => changeView(Number(button.dataset.step)));
    });
    study.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") changeView(-1);
      if (event.key === "ArrowRight") changeView(1);
    });
    let origin;
    study.addEventListener(
      "touchstart",
      (event) => {
        origin = event.touches[0];
      },
      { passive: true }
    );
    study.addEventListener("touchend", (event) => {
      if (!origin) return;
      const dx = event.changedTouches[0].clientX - origin.clientX;
      const dy = event.changedTouches[0].clientY - origin.clientY;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2)) changeView(dx < 0 ? 1 : -1);
      origin = null;
    });
  }
})();
