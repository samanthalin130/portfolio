// Behaviour for Principles.astro.
//
// The flip is now decoration only: every card states its title and its
// description on the front, so nothing a reader needs is behind an
// interaction. Flipping reveals the card's image.
//
// Operable three ways: hover on pointer devices, tap on touch, and
// Enter/Space from the keyboard. Focus flips too, so a keyboard user sees
// the same thing a mouse user does. 0.6s cubic-bezier(0.22,1,0.36,1).
const canHover = window.matchMedia("(hover: hover)");

document.querySelectorAll<HTMLElement>("[data-pcard]").forEach((card) => {
  const set = (on: boolean) => card.classList.toggle("is-flipped", on);
  const toggle = () => set(!card.classList.contains("is-flipped"));

  card.addEventListener("mouseenter", () => canHover.matches && set(true));
  card.addEventListener("mouseleave", () => canHover.matches && set(false));
  card.addEventListener("focus", () => set(true));
  card.addEventListener("blur", () => set(false));
  card.addEventListener("click", () => !canHover.matches && toggle());
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") { e.preventDefault(); toggle(); }
  });
});

export {};
