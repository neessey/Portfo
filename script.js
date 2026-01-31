// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("visible");
                io.unobserve(e.target);
            }
        });
    },
    { threshold: 0.12 }
);

reveals.forEach((el) => io.observe(el));

// Counters
const counters = document.querySelectorAll("[data-count]");
const animateCount = (el) => {
    const target = Number(el.getAttribute("data-count") || "0");
    let cur = 0;
    const steps = 30;
    const inc = Math.max(1, Math.round(target / steps));
    const t = setInterval(() => {
        cur += inc;
        if (cur >= target) {
            el.textContent = String(target);
            clearInterval(t);
            return;
        }
        el.textContent = String(cur);
    }, 24);
};

const counterIO = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                animateCount(e.target);
                counterIO.unobserve(e.target);
            }
        });
    },
    { threshold: 0.6 }
);

counters.forEach((el) => counterIO.observe(el));

// Project image swap (main/hover)
document.querySelectorAll(".project").forEach((card) => {
    const img = card.querySelector(".project-img img");
    if (!img) return;

    const main = card.getAttribute("data-img-main");
    const hover = card.getAttribute("data-img-hover");
    if (!main || !hover) return;

    card.addEventListener("mouseenter", () => (img.src = hover));
    card.addEventListener("mouseleave", () => (img.src = main));
});