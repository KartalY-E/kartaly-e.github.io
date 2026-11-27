(() => {
    "use strict";

    const btnScrollToTop = document.querySelector("#btnScrollToTop");
    const siteNav = document.querySelector(".site-nav");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateScrollState = () => {
        const offset = window.pageYOffset;
        if (btnScrollToTop) btnScrollToTop.classList.toggle("btn-active", offset > 100);
        if (siteNav) siteNav.classList.toggle("is-scrolled", offset > 24);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    if (btnScrollToTop) {
        btnScrollToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: reducedMotion ? "auto" : "smooth",
            });
        });
    }

    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    const revealItems = document.querySelectorAll("[data-reveal]");
    if (reducedMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
        );
        revealItems.forEach((item) => observer.observe(item));
    }

    const copyButton = document.getElementById("copy-email");
    const feedback = document.getElementById("copy-feedback");

    if (copyButton && feedback) {
        const showFeedback = (message) => {
            feedback.textContent = message;
            window.clearTimeout(showFeedback.timer);
            showFeedback.timer = window.setTimeout(() => {
                feedback.textContent = "";
            }, 2600);
        };

        const fallbackCopy = (text) => {
            const field = document.createElement("textarea");
            field.value = text;
            field.setAttribute("readonly", "");
            field.style.position = "fixed";
            field.style.opacity = "0";
            document.body.appendChild(field);
            field.select();
            const copied = document.execCommand("copy");
            field.remove();
            return copied;
        };

        copyButton.addEventListener("click", async () => {
            const email = copyButton.dataset.email || "";
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(email);
                } else if (!fallbackCopy(email)) {
                    throw new Error("Copy unavailable");
                }
                showFeedback("✓ Email copied to clipboard");
            } catch {
                showFeedback("Copy failed — just use the email link above.");
            }
        });
    }
})();
