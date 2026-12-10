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

  document.addEventListener("click", logCardLink);

  // Middle-click (open in new tab) fires "auxclick", not "click". Right-click does
  // too, but doesn't follow the link, so it is ignored.
  document.addEventListener("auxclick", (event) => {
    if (event.button === 1) logCardLink(event);
  });
}
