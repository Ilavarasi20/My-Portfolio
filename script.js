
document.addEventListener("DOMContentLoaded", () => {

    // ==================================
    // 1. MOBILE NAVIGATION
    // ==================================

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {
        navLinks?.classList.remove("active");
        menuBtn?.setAttribute("aria-expanded", "false");
    }

    if (menuBtn && navLinks) {
        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });
    }


    // ==================================
    // 2. AUTOMATIC COPYRIGHT YEAR
    // ==================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ==================================
    // 3. TYPING ANIMATION
    // ==================================

    const homeContent = document.querySelector(".home-content");
    const existingRole = homeContent?.querySelector("h2");

    if (homeContent && existingRole) {

        const roleText = document.createElement("p");
        roleText.className = "typing-text";

        const roleSpan = document.createElement("span");
        roleSpan.setAttribute(
            "aria-label",
            "My areas of interest"
        );

        roleText.appendChild(roleSpan);
        existingRole.insertAdjacentElement("afterend", roleText);

        const roles = [
            "Aspiring Software Developer",
            "Python Enthusiast",
            "Data Analyst",
            "Web Development Learner"
        ];

        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            roleSpan.textContent = roles[0];
        } else {

            function typeEffect() {

                const currentRole = roles[roleIndex];

                if (!deleting) {

                    roleSpan.textContent =
                        currentRole.substring(0, characterIndex + 1);

                    characterIndex++;

                    if (characterIndex === currentRole.length) {
                        deleting = true;
                        setTimeout(typeEffect, 1300);
                        return;
                    }

                } else {

                    roleSpan.textContent =
                        currentRole.substring(0, characterIndex - 1);

                    characterIndex--;

                    if (characterIndex === 0) {
                        deleting = false;
                        roleIndex = (roleIndex + 1) % roles.length;
                    }
                }

                setTimeout(typeEffect, deleting ? 45 : 85);
            }

            typeEffect();
        }
    }


    // ==================================
    // 4. SCROLL REVEAL ANIMATION
    // ==================================

    const revealElements = document.querySelectorAll(
        ".about-text, .detail-card, .skill-card, " +
        ".project-card, .achievement-card, " +
        ".achievement-box, .experience-card, .contact-card"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                    }

                });

            },
            { threshold: 0.12 }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }


    // ==================================
    // 5. ACTIVE NAVIGATION LINK
    // ==================================

    const sections = document.querySelectorAll("section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navigationLinks.forEach(link => {

                            const isActive =
                                link.getAttribute("href") ===
                                `#${currentId}`;

                            link.classList.toggle(
                                "active-link",
                                isActive
                            );

                            if (isActive) {
                                link.setAttribute(
                                    "aria-current",
                                    "location"
                                );
                            } else {
                                link.removeAttribute("aria-current");
                            }

                        });
                    }

                });

            },
            {
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // ==================================
    // 6. CERTIFICATES
    // ==================================
    // Certificate images are displayed directly
    // through HTML. No popup or onclick required.


    // ==================================
    // 7. BACK TO TOP BUTTON
    // ==================================

    const topButton = document.createElement("button");

    topButton.className = "back-to-top";
    topButton.textContent = "↑";
    topButton.setAttribute("aria-label", "Back to top");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {

        topButton.classList.toggle(
            "visible",
            window.scrollY > 400
        );

    }, { passive: true });

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth"
        });

    });

});
