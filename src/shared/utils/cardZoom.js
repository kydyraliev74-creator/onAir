export function setCardZoomOrigin(card) {
  const rail = card.parentElement;
  if (!rail) return;

  const cardRect = card.getBoundingClientRect();
  const railRect = rail.getBoundingClientRect();
  const zoomSpace = card.offsetWidth * 0.09;

  if (cardRect.left - railRect.left < zoomSpace) {
    card.dataset.zoomOrigin = "left";
  } else if (railRect.right - cardRect.right < zoomSpace) {
    card.dataset.zoomOrigin = "right";
  } else {
    card.dataset.zoomOrigin = "center";
  }
}

export function clearCardZoomOrigin(card) {
  delete card.dataset.zoomOrigin;
}
