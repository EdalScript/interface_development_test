// Rendered width of the enlarged image. Keep in step with .lightbox in styles.css.
const LIGHTBOX_SIZES =
  "(max-width: 640px) 100vw, calc(min(90vw, 860px) - 2rem)";

/**
 * Gallery Block: opens a larger version of the clicked image in a <dialog>.
 *
 * The browser handles the focus trap, Escape, and returning focus to the
 * trigger. The close button is a <form method="dialog">, so it needs no script.
 */
export function initLightbox() {
  const dialog = document.querySelector("[data-lightbox]");
  const media = dialog?.querySelector("[data-lightbox-media]");
  const caption = dialog?.querySelector("[data-lightbox-caption]");
  if (!dialog || !media || !caption) return;

  document.addEventListener("click", (event) => {
    const thumbnail = event.target
      .closest("[data-lightbox-trigger]")
      ?.querySelector("img");
    if (!thumbnail) return;

    // Cloning reuses the thumbnail's files, so editors only manage one image.
    // The wider `sizes` is what makes the browser choose a larger file.
    const image = (thumbnail.closest("picture") ?? thumbnail).cloneNode(true);
    media.replaceChildren(image);
    for (const element of media.querySelectorAll("source, img")) {
      element.sizes = LIGHTBOX_SIZES;
    }
    media.querySelector("img").alt = ""; // The caption has the same text; avoids announcing it twice.

    // Lets the CSS work out the width that fits the window height.
    media.style.setProperty(
      "--image-ratio",
      thumbnail.naturalWidth / thumbnail.naturalHeight,
    );

    caption.textContent = thumbnail.alt;
    dialog.showModal();
  });

  // The inner wrapper covers the whole dialog, so a click that lands on the
  // dialog element itself is a click on the backdrop.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
