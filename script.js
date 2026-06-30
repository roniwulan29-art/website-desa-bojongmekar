// ===============================
// WEBSITE DESA BOJONGMEKAR
// script.js
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // Smooth Scroll
    // ==========================
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {

            if (this.getAttribute("href").startsWith("#")) {

                e.preventDefault();

                const target = document.querySelector(this.getAttribute("href"));

                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }

            }

        });
    });

    // ==========================
    // Fade In Animation
    // ==========================

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.15
    });

    document.querySelectorAll("section, .card").forEach(el => {

        el.classList.add("fade");

        observer.observe(el);

    });


    // ==========================
    // Active Menu
    // ==========================

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;

            if (window.scrollY >= top) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") == "#" + current) {

                link.classList.add("active");

            }

        });

    });


    // ==========================
    // Back To Top
    // ==========================

    const btn = document.createElement("button");

    btn.id = "backToTop";

    btn.innerHTML = "↑";

    document.body.appendChild(btn);

    btn.style.display = "none";

    btn.onclick = function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            btn.style.display = "block";

        } else {

            btn.style.display = "none";

        }

    });


    // ==========================
    // Navbar Shadow
    // ==========================

    const navbar = document.querySelector("nav");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,.25)";

        } else {

            navbar.style.boxShadow = "none";

        }

    });


    // ==========================
    // Hover Card
    // ==========================

    document.querySelectorAll(".card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";

            card.style.transition = ".3s";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0px)";

        });

    });


    // ==========================
    // Efek Gambar
    // ==========================

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("mouseenter", () => {

            img.style.transform = "scale(1.03)";

            img.style.transition = ".3s";

        });

        img.addEventListener("mouseleave", () => {

            img.style.transform = "scale(1)";

        });

    });

});