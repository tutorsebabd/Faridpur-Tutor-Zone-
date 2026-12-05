import {mountFilter} from "./catalog.js";
document.getElementById("year").textContent = new Date().getFullYear();
const picker = mountFilter(document.getElementById("pickRoot"));
document.getElementById("quickSearch").addEventListener("submit", e => {
  e.preventDefault();
  const p = new URLSearchParams(), v = picker.getValue();
  ["cls","group","subject"].forEach(k => { if (v[k]) p.set(k, v[k]); });
  const area = document.getElementById("area").value; if (area) p.set("area", area);
  location.href = "tutors.html?" + p.toString();
});
