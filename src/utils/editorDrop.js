function isEmptyTextBlock(element) {
  return (
    element.matches("p, h1, h2, li, blockquote") &&
    element.textContent.trim().length === 0 &&
    !element.querySelector("img, [data-resize-container]")
  );
}

function getWrittenContentBottom(root) {
  const contentElements = Array.from(
    root.querySelectorAll("p, h1, h2, li, blockquote, img, [data-resize-container]")
  ).filter((element) => !isEmptyTextBlock(element));

  if (contentElements.length === 0) {
    return null;
  }

  return Math.max(...contentElements.map((element) => element.getBoundingClientRect().bottom));
}

export function getDropPositionInContent(view, event) {
  const target = event.target instanceof Element ? event.target : null;

  if (target && !view.dom.contains(target)) {
    return null;
  }

  const textBlock = target?.closest("p, h1, h2, li, blockquote");
  if (textBlock && view.dom.contains(textBlock) && isEmptyTextBlock(textBlock)) {
    return null;
  }

  const writtenContentBottom = getWrittenContentBottom(view.dom);
  if (writtenContentBottom == null || event.clientY > writtenContentBottom + 8) {
    return null;
  }

  return (
    view.posAtCoords({
      left: event.clientX,
      top: event.clientY
    })?.pos ?? null
  );
}
