export function revealOnScroll(node: HTMLElement) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  function reveal() {
    node.removeAttribute("data-reveal-pending");
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry) return;

    if (entry.isIntersecting || node.matches(":focus-within")) {
      reveal();
    } else if (entry.boundingClientRect.top >= window.innerHeight) {
      node.setAttribute("data-reveal-pending", "");
    }
  });

  if (node.getBoundingClientRect().top >= window.innerHeight) {
    node.setAttribute("data-reveal-pending", "");
  }

  node.addEventListener("focusin", reveal);
  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
      node.removeEventListener("focusin", reveal);
      reveal();
    },
  };
}
