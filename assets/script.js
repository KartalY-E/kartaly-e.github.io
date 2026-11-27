(() => {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector(".site-header");
    const revealItems = document.querySelectorAll("[data-reveal]");

    const updateHeader = () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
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

    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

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
