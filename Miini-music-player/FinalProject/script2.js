// Theme Toggle
const toggleBtn = document.querySelector(".toggle");

toggleBtn.addEventListener("click", () => {
document.body.classList.toggle("dark");
});

// Fade-in animation
const cards = document.querySelectorAll(".card");

window.addEventListener("load", () => {
cards.forEach((card, index) => {
setTimeout(() => {
card.classList.add("show");
}, index * 300);
});
});