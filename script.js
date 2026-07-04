// Live timecode display (HH:MM:SS:FF style, film-editor feel)
function updateTimecode() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  const ff = String(Math.floor(now.getMilliseconds() / 40)).padStart(2, "0"); // ~25fps frame count

  const el = document.getElementById("timecode");
  if (el) {
    el.innerHTML = `<span class="rec-dot"></span>${hh}:${mm}:${ss}:${ff}`;
  }
}
setInterval(updateTimecode, 40);
updateTimecode();

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
