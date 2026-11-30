document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("quickSearch").addEventListener("submit", e => {
  e.preventDefault();
  const p = new URLSearchParams();
  ["subject","level","area"].forEach(id => { const v=document.getElementById(id).value; if(v) p.set(id,v); });
  location.href = "tutors.html?" + p.toString();
});