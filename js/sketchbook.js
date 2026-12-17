/* Sketchbook page: renders the Skicirka and Klasika carousels from js/sketches.js.
   Buttons, arrow keys and the counter are handled in main.js (shared with project pages). */
{
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fill = (id, items) => {
    const car = document.getElementById(id);
    if (!car || !items || !items.length) return;
    car.innerHTML = `<div class="track">${items.map((c, i) => `<img src="${esc(c.src)}" alt="${esc(c.alt || "")}" loading="${i < 3 ? "eager" : "lazy"}" draggable="false">`).join("")}</div>
      <div class="car-ctl"><button type="button" data-dir="-1" aria-label="←">←</button><span class="car-count">1 / ${items.length}</span><button type="button" data-dir="1" aria-label="→">→</button></div>`;
  };
  fill("sketches", SKETCHES);
  fill("classics", CLASSICS);
}
