document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("quickSearch").addEventListener("submit", e => {
  e.preventDefault();

  const params = new URLSearchParams();

  ["subject", "level", "area"].forEach(id => {
    const value = document.getElementById(id).value;

    if (value) {
      params.set(id, value);
    }
  });

  location.href = "tutors.html?" + params.toString();
});
