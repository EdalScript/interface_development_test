/**
 * Cards Block: logs the anchor element whenever a link inside it is clicked.
 *
 * The listener is on the document so it covers any number of Cards Blocks,
 * including links an editor adds inside the card text. Navigation is not blocked.
 */
export function initCardLinkLogging() {
  const logCardLink = (event) => {
    const anchor = event.target.closest('[data-block="cards"] a[href]');
    if (anchor) console.log(anchor);
  };

  // "click" covers mouse, touch and keyboard.
  document.addEventListener("click", logCardLink);

  // Middle-click (open in new tab) only fires "auxclick". So does right-click,
  // which opens a menu rather than following the link, so it is ignored.
  document.addEventListener("auxclick", (event) => {
    if (event.button === 1) logCardLink(event);
  });
}
