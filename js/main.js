(function () {
  const advertisements = [];
  const root = document.documentElement;
  const siteRoot = new URL("../", document.currentScript.src);
  const storedTheme = localStorage.getItem("saul-services-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)")
    .matches
    ? "light"
    : "dark";
  root.dataset.theme = storedTheme || preferredTheme;

  const routeMap = {
    "/index.html": "/",
    "/servicios.html": "/servicios/",
    "/nosotros.html": "/nosotros/",
    "/historia.html": "/historia/",
    "/clientes.html": "/clientes/",
    "/ubicacion.html": "/ubicacion/",
    "/proximamente.html": "/proximamente/",
    "/privacidad.html": "/privacidad/",
  };

  const rewriteHtmlRoute = () => {
    const pathname = window.location.pathname;
    const sitePath = pathname.startsWith(siteRoot.pathname)
      ? `/${pathname.slice(siteRoot.pathname.length)}`
      : pathname;
    const mapped = routeMap[sitePath];
    if (sitePath === "/" || sitePath === "/index.html") {
      if (sitePath !== "/")
        history.replaceState(
          null,
          "",
          `${siteRoot.pathname}${window.location.search}${window.location.hash}`,
        );
      return;
    }
    if (mapped && sitePath !== mapped) {
      window.location.replace(
        new URL(
          `${mapped.slice(1)}${window.location.search}${window.location.hash}`,
          siteRoot,
        ).href,
      );
    }
  };

  const updateBrandLogos = () => {
    document.querySelectorAll(".brand img").forEach((image) => {
      const logo =
        root.dataset.theme === "dark" ? "logo-oscuro.jpeg" : "logo-claro.jpeg";
      image.src = new URL(`img/${logo}`, siteRoot).href;
    });
  };

  const initAdSlots = () => {
    if (
      !document.querySelector("main") ||
      !document.querySelector(".site-footer")
    )
      return;
    const contactUrl = `https://wa.me/18492642744?text=${encodeURIComponent("Hola, SAUL'S SERVICES. Me interesa anunciar mi negocio en su sitio web.")}`;
    const tray = document.createElement("aside");
    tray.className = "ad-tray";
    tray.setAttribute("aria-label", "Anuncios");

    const toggle = document.createElement("button");
    toggle.className = "ad-tray-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "ad-tray-panel");
    toggle.innerHTML =
      '<i class="fa-solid fa-rectangle-ad" aria-hidden="true"></i><span>Publicidad</span><i class="fa-solid fa-chevron-up ad-tray-chevron" aria-hidden="true"></i>';

    const panel = document.createElement("section");
    panel.className = "ad-tray-panel";
    panel.id = "ad-tray-panel";
    panel.hidden = true;
    panel.setAttribute("aria-label", "Anuncios disponibles");

    const panelHead = document.createElement("div");
    panelHead.className = "ad-tray-head";
    const heading = document.createElement("div");
    heading.innerHTML =
      '<span class="ad-label">Espacios patrocinados</span><h2>Marcas que quieren conectar contigo.</h2>';

    const close = document.createElement("button");
    close.className = "ad-tray-close";
    close.type = "button";
    close.setAttribute("aria-label", "Ocultar anuncios");
    close.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
    panelHead.append(heading, close);

    const list = document.createElement("div");
    list.className = "ad-tray-list";
    if (advertisements.length) {
      advertisements.forEach((advertisement) => {
        const card = document.createElement("a");
        card.className = "ad-card";
        card.href = advertisement.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        if (advertisement.image) {
          const image = document.createElement("img");
          image.src = advertisement.image;
          image.alt = "";
          image.loading = "lazy";
          card.append(image);
        }
        const copy = document.createElement("span");
        copy.className = "ad-card-copy";
        const title = document.createElement("strong");
        title.textContent = advertisement.title;
        const description = document.createElement("span");
        description.textContent = advertisement.description;
        copy.append(title, description);
        card.append(copy);
        list.append(card);
      });
    } else {
      const invitation = document.createElement("div");
      invitation.className = "ad-card ad-card-invitation";
      invitation.innerHTML =
        '<i class="fa-solid fa-store" aria-hidden="true"></i><span class="ad-card-copy"><strong>Tu marca aquí</strong><span>Conecta con nuevos clientes anunciándote en nuestro sitio web.</span></span>';
      const contact = document.createElement("a");
      contact.className = "ad-contact-link";
      contact.href = contactUrl;
      contact.target = "_blank";
      contact.rel = "noopener noreferrer";
      contact.innerHTML =
        'Anúnciate por WhatsApp <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>';
      list.append(invitation, contact);
    }
    panel.append(panelHead, list);
    tray.append(toggle, panel);
    document.body.append(tray);

    const setOpen = (isOpen) => {
      panel.hidden = !isOpen;
      tray.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    };

    toggle.addEventListener("click", () =>
      setOpen(toggle.getAttribute("aria-expanded") !== "true"),
    );
    close.addEventListener("click", () => {
      setOpen(false);
      toggle.focus();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  };

  const initServiceAccordions = () => {
    const mediaQuery = window.matchMedia("(max-width: 980px)");
    const categories = document.querySelectorAll(".service-category");

    const setOpenState = (category, isOpen) => {
      const list = category.querySelector(".service-list");
      const button = category.querySelector(".service-toggle");
      if (!list || !button) return;
      list.setAttribute("data-open", String(isOpen));
      category.classList.toggle("is-open", isOpen);
      if (isOpen) {
        list.style.maxHeight = "none";
        const expandedHeight = list.scrollHeight;
        list.style.maxHeight = "0px";
        requestAnimationFrame(() => {
          if (list.dataset.open === "true")
            list.style.maxHeight = `${expandedHeight}px`;
        });
      } else {
        list.style.maxHeight = "0px";
      }
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute(
        "aria-label",
        isOpen ? "Cerrar servicios" : "Mostrar más servicios",
      );
      button.querySelector("i").style.transform = isOpen
        ? "rotate(180deg)"
        : "rotate(0deg)";
    };

    const updateAccordions = () => {
      categories.forEach((category) => {
        const shouldOpen = mediaQuery.matches
          ? category.classList.contains("is-open")
          : true;
        setOpenState(category, shouldOpen);
      });
    };

    categories.forEach((category) => {
      category.classList.remove("is-open");
      const button = category.querySelector(".service-toggle");
      button?.addEventListener("click", () => {
        const willOpen = !category.classList.contains("is-open");
        categories.forEach((item) => item.classList.remove("is-open"));
        categories.forEach((item) =>
          setOpenState(item, item === category && willOpen),
        );
      });
    });

    mediaQuery.addEventListener("change", updateAccordions);
    updateAccordions();
  };

  updateBrandLogos();
  rewriteHtmlRoute();
  initAdSlots();
  initServiceAccordions();
  requestAnimationFrame(() => root.classList.add("theme-ready"));

  const pagePath = window.location.pathname.replace(/\/$/, "") || "/";
  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    const linkPath =
      new URL(link.getAttribute("href"), document.baseURI).pathname.replace(
        /\/$/,
        "",
      ) || "/";
    if (linkPath === pagePath) link.setAttribute("aria-current", "page");
  });

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuButton && navigation) {
    navigation.id ||= "main-nav";
    menuButton.setAttribute("aria-controls", navigation.id);
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú",
      );
      menuButton.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menú");
        menuButton.innerHTML =
          '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      }
    });
  }

  const themeButton = document.querySelector(".theme-toggle");
  const updateThemeButton = () => {
    if (!themeButton) return;
    const light = root.dataset.theme === "light";
    themeButton.setAttribute(
      "aria-label",
      light ? "Activar modo oscuro" : "Activar modo claro",
    );
    themeButton.title = light ? "Activar modo oscuro" : "Activar modo claro";
    themeButton.innerHTML = light
      ? '<i class="fa-solid fa-moon" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
  };
  updateThemeButton();
  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("saul-services-theme", root.dataset.theme);
    updateBrandLogos();
    updateThemeButton();
  });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
})();
