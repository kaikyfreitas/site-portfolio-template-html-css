document.addEventListener('DOMContentLoaded', () => {

    // --- MENU HAMBÚRGUER ---
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        toggleMenu();
    });

    document.querySelectorAll(".nav-links li a").forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                toggleMenu();
            }
        });
    });

    function toggleMenu() {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    }

    // --- HEADER QUE MUDA COM SCROLL ---
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // --- BOTÃO VOLTAR AO TOPO ---
    const scrollToTopBtn = document.querySelector(".scroll-to-top");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add("visible");
        } else {
            scrollToTopBtn.classList.remove("visible");
        }
    });

    // --- ANIMAÇÃO DE SCROLL REVEAL ---
    // API de Intersection Observer para animar elementos ao entrarem na tela
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Opcional: para de observar o elemento uma vez que ele já foi animado
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.15 // Ativa quando 15% do elemento está visível
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
});