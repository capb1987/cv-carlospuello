const revealElements = Array.from(
  document.querySelectorAll<HTMLElement>("[data-reveal]"),
);

if (revealElements.length > 0) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const applyReveal = (el: HTMLElement) => {
    const effect = el.dataset.reveal || "fadeInUp";
    const delay = Number(el.dataset.revealDelay ?? 0);

    if (delay > 0) {
      el.style.animationDelay = `${delay}ms`;
    }

    el.classList.add("animate__animated", `animate__${effect}`);
  };

  if (!reduceMotion) {
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach(applyReveal);
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            const el = entry.target as HTMLElement;
            applyReveal(el);
            obs.unobserve(el);
          }
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
      );

      revealElements.forEach((el) => observer.observe(el));
    }
  }
}
