import { useCallback, useEffect, useRef } from "react";

function useHorizontalDragScroll() {
  const dragState = useRef(null);
  const suppressClick = useRef(false);

  const onPointerDown = useCallback((event) => {
    if (event.pointerType === "touch" || event.button !== 0) return;

    const element = event.currentTarget;
    dragState.current = {
      element,
      startX: event.clientX,
      startScrollLeft: element.scrollLeft,
      isDragging: false,
    };
  }, []);

  const onClickCapture = useCallback((event) => {
    if (!suppressClick.current) return;

    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  }, []);

  useEffect(() => {
    const handlePointerMove = (event) => {
      const state = dragState.current;
      if (!state) return;

      const distance = event.clientX - state.startX;
      if (!state.isDragging && Math.abs(distance) > 5) {
        state.isDragging = true;
        state.element.dataset.dragging = "true";
      }

      if (state.isDragging) {
        state.element.scrollLeft = state.startScrollLeft - distance;
        event.preventDefault();
      }
    };

    const stopDragging = () => {
      const state = dragState.current;
      if (!state) return;

      if (state.isDragging) {
        state.element.removeAttribute("data-dragging");
        suppressClick.current = true;
        window.setTimeout(() => {
          suppressClick.current = false;
        }, 0);
      }

      dragState.current = null;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, []);

  return { onPointerDown, onClickCapture };
}

export default useHorizontalDragScroll;
