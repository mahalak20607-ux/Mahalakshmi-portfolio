
document.addEventListener("DOMContentLoaded", () => {

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        const icon = menuToggle.querySelector("i");

        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    // Close mobile navigation after clicking a link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");

            const icon = menuToggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
        });
    });


    // Dark and light theme
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle.querySelector("i");

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    function updateThemeIcon() {
        themeIcon.className = document.body.classList.contains("dark-theme")
            ? "fas fa-sun"
            : "fas fa-moon";
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        const theme = document.body.classList.contains("dark-theme")
            ? "dark"
            : "light";

        localStorage.setItem("portfolio-theme", theme);
        updateThemeIcon();
    });


    // Typing animation
    const typingText = document.getElementById("typingText");

    const roles = [
        "Web Development",
        "UI/UX Design",
        "Python Development",
        "Technology"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (!deleting) {
            typingText.textContent = currentRole.substring(0, characterIndex + 1);
            characterIndex++;

            if (characterIndex === currentRole.length) {
                deleting = true;
                setTimeout(typeEffect, 1300);
                return;
            }
        } else {
            typingText.textContent = currentRole.substring(0, characterIndex - 1);
            characterIndex--;

            if (characterIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeEffect, deleting ? 45 : 85);
    }

    typeEffect();


    // Project filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {

            const filter = button.dataset.filter;

            filterButtons.forEach(item => item.classList.remove("active"));
            button.classList.add("active");

            projectCards.forEach(card => {

                const category = card.dataset.category;

                const showCard = filter === "all" || category === filter;

                card.classList.toggle("hidden", !showCard);
            });

        });
    });


    // Scroll reveal animation
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => observer.observe(element));

    } else {
        revealElements.forEach(element => element.classList.add("visible"));
    }


    // Scroll progress and back-to-top
    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    function handleScroll() {

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        scrollProgress.style.width = progress + "%";

        backToTop.classList.toggle("show", window.scrollY > 400);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // Highlight active navigation section
    const sections = document.querySelectorAll("main section[id]");
    const navigationItems = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationItems.forEach(link => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });

                }

            });

        }, {
            rootMargin: "-30% 0px -60% 0px"
        });

        sections.forEach(section => sectionObserver.observe(section));
    }


    // Contact form - opens the visitor's email application
    const contactForm = document.getElementById("contactForm");
    const formNote = document.getElementById("formNote");

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const message = document.getElementById("visitorMessage").value.trim();

        if (!name || !email || !message) {
            formNote.textContent = "Please fill in all fields.";
            return;
        }

        const subject = encodeURIComponent("Portfolio Contact - " + name);

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailtoLink =
            "mailto:mahalak20607@gmail.com?subject=" +
            subject + "&body=" + body;

        formNote.textContent = "Opening your email application...";

        window.location.href = mailtoLink;
    });


    // Current year
    document.getElementById("year").textContent =
        new Date().getFullYear();

});
