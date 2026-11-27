const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
}
const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) link.classList.add("active");
});
const areaSearch = document.getElementById("areaSearch");
if (areaSearch) {
  const filter = document.getElementById("areaFilter");
  const cards = [...document.querySelectorAll(".area-card")];
  const status = document.getElementById("areaStatus");
  function filterAreas() {
    const term = areaSearch.value.toLowerCase();
    const category = filter.value;
    let visible = 0;
    cards.forEach(card => {
      const match = card.textContent.toLowerCase().includes(term) &&
        (category === "all" || card.dataset.category === category);
      card.hidden = !match;
      if (match) visible++;
    });
    status.textContent = `${visible} research area(s) shown.`;
  }
  areaSearch.addEventListener("input", filterAreas);
  filter.addEventListener("change", filterAreas);
}
document.querySelectorAll(".detail-btn").forEach(button => {
  button.addEventListener("click", () => alert(button.dataset.detail));
});
