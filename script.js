const themeToggle = document.querySelector(".theme-toggle");
const toggleLabel = document.querySelector(".toggle-label");

themeToggle.addEventListener("click", () => {
  const isEvening = document.body.classList.toggle("evening");

  themeToggle.setAttribute("aria-pressed", String(isEvening));
  toggleLabel.textContent = isEvening
    ? "Switch to daytime"
    : "Switch to evening";
});