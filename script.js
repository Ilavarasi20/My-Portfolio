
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
        roleSpan.setAttribute("aria-label", "My areas of interest");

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

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navigationLinks = document.querySelectorAll(
        ".nav-links a"
    );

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

                            link.classList.toggle("active-link", isActive);

                            if (isActive) {
                                link.setAttribute("aria-current", "location");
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
    // 6. CERTIFICATE IMAGE VIEWER
    // ==================================

    const modal = document.createElement("div");

    modal.className = "certificate-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Certificate preview");
    modal.setAttribute("aria-hidden", "true");

    const modalImage = document.createElement("img");
    modalImage.alt = "Certificate preview";

    const closeButton = document.createElement("button");
    closeButton.className = "modal-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close certificate");

    modal.append(closeButton, modalImage);
    document.body.appendChild(modal);

    let previousFocus = null;

    function openImage(imagePath) {
        previousFocus = document.activeElement;

        modalImage.src = imagePath;
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");

        closeButton.focus();
    }

    function closeImage() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");

        modalImage.removeAttribute("src");

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    window.openImage = openImage;

    closeButton.addEventListener("click", closeImage);

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeImage();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" &&
            modal.classList.contains("active")) {
            closeImage();
        }
    });

    // ==================================
    // 7. BACK TO TOP BUTTON
    // ==================================

    const topButton = document.createElement("button");

    topButton.className = "back-to-top";
    topButton.innerHTML = "↑";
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
