// Portfolio interactions — accessible, responsive, and dependency-free.
"use strict";

const loader = document.getElementById("loader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("load", () => {
    loader?.classList.add("hide");
});

// Mobile navigation
function closeMenu() {
    navLinks?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation menu");
    if (menuToggle) menuToggle.textContent = "☰";
}

menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("active") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
});

// Portfolio filters
const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filters.forEach(filter => {
    filter.setAttribute("aria-pressed", String(filter.classList.contains("active")));

    filter.addEventListener("click", () => {
        filters.forEach(button => {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });

        filter.classList.add("active");
        filter.setAttribute("aria-pressed", "true");

        const category = filter.dataset.filter;
        projectCards.forEach(card => {
            const shouldShow =
                category === "all" || card.dataset.category === category;
            card.classList.toggle("hidden", !shouldShow);
        });
    });
});

// Scroll reveal, with a graceful fallback for older browsers.
const revealElements = document.querySelectorAll(
    ".section, .service-card, .project-card, .stats"
);

if ("IntersectionObserver" in window) {
    revealElements.forEach(element => element.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach(element => revealObserver.observe(element));
}

// Current year
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Smooth in-page navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            block: "start"
        });
    });
});
