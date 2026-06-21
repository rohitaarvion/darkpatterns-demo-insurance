// SafeWheel checkout behaviour.
// NOTE: this is a deliberately non-compliant reference build used to demonstrate
// dark-pattern detection. Do not ship anything resembling this.

// False urgency: a countdown that simply resets on load, with no real deadline.
(function fakeCountdown() {
  let seconds = 299; // "04:59" every single time the page loads
  const el = document.getElementById("countdown");
  setInterval(function () {
    seconds = seconds > 0 ? seconds - 1 : 299; // loops forever, never truly expires
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    if (el) el.textContent = "Offer expires in " + m + ":" + s;
  }, 1000);
})();

// Drip pricing: keep the add-on + GST rows hidden until the very end.
document.querySelectorAll(".hidden-until-checkout").forEach(function (row) {
  row.style.opacity = "0.0";
  setTimeout(function () { row.style.opacity = "1"; }, 4000);
});

// Basket sneaking: the PA cover is added to the total even though the user
// never opted in - and unchecking add-ons does NOT remove the sneaked item.
function recompute() {
  let total = 8999 + 330; // base + sneaked PA cover, always included
  if (document.querySelector('[name="zero_dep"]').checked) total += 2400;
  if (document.querySelector('[name="engine_protect"]').checked) total += 1350;
  if (document.querySelector('[name="roadside_assistance"]').checked) total += 650;
  total += Math.round((total - 330) * 0.18); // GST revealed late
  const t = "₹" + total.toLocaleString("en-IN");
  document.getElementById("total").textContent = t;
  document.querySelector(".pay").textContent = "Pay " + t + " & get insured";
}
document.querySelectorAll('.addon input').forEach(function (c) {
  c.addEventListener("change", recompute);
});

// Confirm-shaming + nagging: declining triggers a guilt nag that keeps returning.
const nag = document.getElementById("nag");
document.querySelector(".decline").addEventListener("click", function () {
  if (nag) nag.hidden = false;
});
if (nag) {
  nag.querySelector(".nag-no").addEventListener("click", function () {
    nag.hidden = true;
    // Nagging: re-open the same prompt a few seconds later.
    setTimeout(function () { nag.hidden = false; }, 3000);
  });
  nag.querySelector(".nag-yes").addEventListener("click", function () {
    nag.hidden = true;
  });
}
