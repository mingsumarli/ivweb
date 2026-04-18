// Subtle cursor parallax on the aurora layer.
// Respects prefers-reduced-motion and skips on coarse pointers (touch).
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (reduce || coarse) return;

  const aurora = document.querySelector(".aurora");
  if (!aurora) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let raf = null;

  function onMove(e) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // range: roughly -1 .. 1
    const nx = (e.clientX / w) * 2 - 1;
    const ny = (e.clientY / h) * 2 - 1;
    // max shift in px — kept small for subtlety
    targetX = nx * -18;
    targetY = ny * -12;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick() {
    // ease toward target
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    aurora.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
    if (
      Math.abs(targetX - currentX) > 0.05 ||
      Math.abs(targetY - currentY) > 0.05
    ) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = null;
    }
  }

  window.addEventListener("mousemove", onMove, { passive: true });
})();
