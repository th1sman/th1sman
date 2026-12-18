type ScrollOptions = {
  duration?: number;
};

let cancelActiveScroll: (() => void) | undefined;

export function smoothScroll(
  link: HTMLAnchorElement,
  { duration = 950 }: ScrollOptions = {},
) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame: number | undefined;

  function cancel() {
    if (frame !== undefined) {
      cancelAnimationFrame(frame);
      frame = undefined;
    }

    if (cancelActiveScroll === cancel) {
      cancelActiveScroll = undefined;
    }
  }

  function handleClick(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;

    const href = link.getAttribute("href");
    if (!href?.startsWith("#")) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    cancelActiveScroll?.();
    if (reducedMotion.matches || duration <= 0) return;

    event.preventDefault();

    const from = window.scrollY;
    const scrollPadding = getComputedStyle(
      document.documentElement,
    ).scrollPaddingTop;
    const offset = Number.parseFloat(scrollPadding) || 0;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const targetTop = from + target.getBoundingClientRect().top - offset;
    const to = Math.max(0, Math.min(targetTop, maxScroll));
    const start = performance.now();

    function animate(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased =
        progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;

      window.scrollTo({
        top: from + (to - from) * eased,
        behavior: "instant",
      });

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        cancel();
      }
    }

    cancelActiveScroll = cancel;
    frame = requestAnimationFrame(animate);
  }

  link.addEventListener("click", handleClick);
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });

  return {
    destroy() {
      cancel();
      link.removeEventListener("click", handleClick);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    },
  };
}
