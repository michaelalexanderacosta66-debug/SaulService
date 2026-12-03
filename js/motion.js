(() => {
  const elements = [...document.querySelectorAll(".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale")];
  const showContent = () => elements.forEach((element) => element.classList.add("is-visible"));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showContent();
    return;
  }

  import("https://cdn.jsdelivr.net/npm/motion@latest/+esm")
    .then(({ animate, inView, scroll }) => {
      const animatedElements = new WeakSet();

      elements.forEach((element, index) => {
        inView(element, () => {
          if (animatedElements.has(element)) return;
          animatedElements.add(element);
          const keyframes = { opacity: [0, 1] };
          if (element.classList.contains("reveal-left")) keyframes.x = [-26, 0];
          else if (element.classList.contains("reveal-right")) keyframes.x = [26, 0];
          else if (element.classList.contains("reveal-scale")) keyframes.scale = [0.97, 1];
          else keyframes.y = [24, 0];
          animate(element, keyframes, {
            duration: 0.65,
            delay: (index % 4) * 0.06,
            ease: [0.22, 0.68, 0, 1]
          });
        }, { margin: "0px 0px -48px 0px" });
      });

      const progress = document.createElement("div");
      progress.className = "scroll-progress";
      progress.setAttribute("aria-hidden", "true");
      document.body.append(progress);
      scroll(animate(progress, { scaleX: [0, 1] }, { ease: "linear" }));
    })
    .catch((error) => {
      console.error("No se pudo cargar Motion.dev; el contenido se mostrará sin animaciones.", error);
      showContent();
    });
})();
