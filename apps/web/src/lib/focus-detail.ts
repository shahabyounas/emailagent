/** A stacked preview follows the whole list. Move focus to the chosen record. */
export function focusDetailOnNarrowScreen(detail: HTMLElement | null) {
  if (detail && window.matchMedia("(width < 80em)").matches) {
    detail.focus({ preventScroll: true })
    detail.scrollIntoView({ block: "start" })
  }
}
