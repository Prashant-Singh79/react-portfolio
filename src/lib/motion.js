export const ease = [0.2, 0.7, 0.2, 1];

export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.8, ease },
};

export function scrollToHash(e, href) {
  const el = document.querySelector(href);
  if (!el) return;
  e?.preventDefault();
  el.scrollIntoView({ behavior: "smooth" });
}
