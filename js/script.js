// ===============================
// Pastry Business Website Script
// ===============================

// Mobile Navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Sticky Header
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("sticky", window.scrollY > 50);
    }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });

            navLinks?.classList.remove("active");
        }
    });
});

// Menu Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        menuItems.forEach(item => {

            if (
                filter === "all" ||
                item.dataset.category === filter
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });
});

// Shopping Cart
let cart = [];

const addButtons = document.querySelectorAll(".add-cart");
const cartCount = document.querySelector("#cart-count");

function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product = {
            id: button.dataset.id,
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        cart.push(product);

        updateCartCount();

        alert(`${product.name} added to cart!`);
    });

});

// Newsletter Form
const newsletter = document.querySelector("#newsletter-form");

if (newsletter) {

    newsletter.addEventListener("submit", e => {

        e.preventDefault();

        const email = newsletter.querySelector("input").value;

        if (!email) {
            alert("Please enter your email.");
            return;
        }

        alert(`Thank you for subscribing, ${email}!`);

        newsletter.reset();

    });

}

// Contact Form
const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", e => {

        e.preventDefault();

        alert("Thank you! Your message has been sent.");

        contactForm.reset();

    });

}

// Fade-in Animation
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

// Current Year
const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}