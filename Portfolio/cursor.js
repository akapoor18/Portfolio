const mouse = { x: 0, y: 0 };
const dot = { x: 0, y: 0 };
const border = { x: 0, y: 0 };

const DOT_SMOOTHNESS = 0.2;
const BORDER_SMOOTHNESS = 0.1;

const dotEl = document.getElementById("cursor-dot");
const borderEl = document.getElementById("cursor-border");

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

const lerp = (start, end, factor) =>
  start + (end - start) * factor;

function animate() {
  dot.x = lerp(dot.x, mouse.x, DOT_SMOOTHNESS);
  dot.y = lerp(dot.y, mouse.y, DOT_SMOOTHNESS);

  border.x = lerp(border.x, mouse.x, BORDER_SMOOTHNESS);
  border.y = lerp(border.y, mouse.y, BORDER_SMOOTHNESS);

  dotEl.style.left = dot.x + "px";
  dotEl.style.top = dot.y + "px";

  borderEl.style.left = border.x + "px";
  borderEl.style.top = border.y + "px";

  requestAnimationFrame(animate);
}

animate();

const hoverElements = document.querySelectorAll(
  "a, button, img, input, textarea, select"
);

hoverElements.forEach(el => {
  el.addEventListener("mouseenter", () => {
    borderEl.style.width = "44px";
    borderEl.style.height = "44px";
  });

  el.addEventListener("mouseleave", () => {
    borderEl.style.width = "28px";
    borderEl.style.height = "28px";
  });
});
