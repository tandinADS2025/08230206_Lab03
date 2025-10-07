document.addEventListener("DOMContentLoaded", () => {

/* ===== Dynamic Greeting Message ===== */
const hero = document.querySelector(".hero");
const greeting = document.createElement("h3");
greeting.classList.add("greeting");

const hour = new Date().getHours();
let message = "";

if (hour < 12) message = "Good Morning 🌞";
else if (hour < 18) message = "Good Afternoon ☀️";
else message = "Good Evening 🌙";

greeting.textContent = message;
hero.prepend(greeting);

/* ===== Smooth Scroll for Navigation ===== */
document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", e => {
e.preventDefault();
document.querySelector(link.getAttribute("href")).scrollIntoView({
behavior: "smooth"
});
});
});

/* ===== Back to Top Button ===== */
const topBtn = document.createElement("button");
topBtn.textContent = "↑ Top";
topBtn.classList.add("top-btn");
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
if (window.scrollY > 300) {
topBtn.style.display = "block";
} else {
topBtn.style.display = "none";
}
});

topBtn.addEventListener("click", () => {
window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===== Navbar Hover Effect ===== */
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach(link => {
link.addEventListener("mouseover", () => {
link.style.color = "#ff4b5c";
});
link.addEventListener("mouseout", () => {
link.style.color = "white";
});
});

/* ===== Hero Fade-in Animation ===== */
const heroContainer = document.querySelector(".hero-container");
heroContainer.style.opacity = 0;
setTimeout(() => {
heroContainer.style.transition = "opacity 2s ease";
heroContainer.style.opacity = 1;
}, 400);

/* ===== Contact Buttons Alert (Simulation of Form) ===== */
const contactLinks = document.querySelectorAll("#contact a");
contactLinks.forEach(link => {
link.addEventListener("click", e => {
e.preventDefault();
alert(`Opening ${link.textContent.trim()}...`);
window.open(link.href, "_blank");
});
});

/* ===== Responsive Hamburger Menu ===== */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
hamburger.classList.toggle("active");
navMenu.classList.toggle("active");
});
});
