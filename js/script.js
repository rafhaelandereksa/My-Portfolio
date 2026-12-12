document.addEventListener("DOMContentLoaded", () => {
    /* =========================================================
       1. MOBILE NAVIGATION
    ========================================================= */
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        const icon = menuToggle.querySelector("i");

        const setMenu = (open) => {
            navMenu.classList.toggle("active", open);
            if (icon) {
                icon.classList.toggle("fa-bars", !open);
                icon.classList.toggle("fa-times", open);
            }
        };

        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            setMenu(!navMenu.classList.contains("active"));
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => setMenu(false));
        });

        document.addEventListener("click", (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                setMenu(false);
            }
        });
    }

    /* =========================================================
       2. NAVBAR GLASS, SCROLL PROGRESS & ACTIVE LINK
    ========================================================= */
    const navbar = document.getElementById("navbar");
    const scrollProgress = document.getElementById("scroll-progress");
    const sections = document.querySelectorAll("section[id]");

    function onScroll() {
        const scrollY = window.scrollY;

        if (navbar) {
            navbar.classList.toggle("scrolled", scrollY > 35);
        }

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const percent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
            scrollProgress.style.width = `${percent}%`;
        }

        let currentId = "";
        sections.forEach((sec) => {
            const top = sec.offsetTop - 170;
            const height = sec.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                currentId = sec.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            const match = currentId && link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", Boolean(match));
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* =========================================================
       3. CINEMATIC CURSOR SPOTLIGHT
    ========================================================= */
    const spotlight = document.getElementById("cursor-spotlight");
    if (spotlight && window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", (e) => {
            spotlight.style.left = `${e.clientX}px`;
            spotlight.style.top = `${e.clientY}px`;
        }, { passive: true });
    } else if (spotlight) {
        spotlight.style.display = "none";
    }

    /* =========================================================
       4. 3D CARD TILT INTERACTION
    ========================================================= */
    const tiltElements = document.querySelectorAll("[data-tilt]");
    if (window.matchMedia("(pointer: fine)").matches) {
        tiltElements.forEach((el) => {
            el.addEventListener("mousemove", (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -6;
                const rotateY = ((x - centerX) / centerX) * 6;

                el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
            });

            el.addEventListener("mouseleave", () => {
                el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
            });
        });
    }

    /* =========================================================
       5. TYPING SUBTITLE EFFECT
    ========================================================= */
    const typingEl = document.getElementById("typing-text");
    const roles = [
        "Mahasiswa Teknik Informatika",
        "Web & Mobile App Developer",
        "Laravel & Android Engineer"
    ];

    if (typingEl) {
        let rIdx = 0;
        let cIdx = 0;
        let deleting = false;

        function typeLoop() {
            const current = roles[rIdx];
            if (deleting) {
                cIdx = Math.max(0, cIdx - 1);
                typingEl.textContent = current.substring(0, cIdx);
            } else {
                cIdx = Math.min(current.length, cIdx + 1);
                typingEl.textContent = current.substring(0, cIdx);
            }

            let delay = deleting ? 42 : 80;
            if (!deleting && cIdx === current.length) {
                delay = 2100;
                deleting = true;
            } else if (deleting && cIdx === 0) {
                deleting = false;
                rIdx = (rIdx + 1) % roles.length;
                delay = 350;
            }
            setTimeout(typeLoop, delay);
        }

        setTimeout(typeLoop, 900);
    }

    /* =========================================================
       6. LIVING PARTICLE STARFIELD CANVAS
    ========================================================= */
    const canvas = document.getElementById("cinema-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);
        const mouse = { x: null, y: null };

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener("mousemove", (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        }, { passive: true });

        const particleCount = Math.min(65, Math.floor((width * height) / 22000));
        const particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            size: Math.random() * 1.8 + 0.6,
            color: Math.random() > 0.35 ? "rgba(56, 189, 248, 0.55)" : "rgba(245, 158, 11, 0.45)"
        }));

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 130)})`;
                        ctx.lineWidth = 0.6;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }

                if (mouse.x !== null && mouse.y !== null) {
                    const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                    if (mDist < 160) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(245, 158, 11, ${0.22 * (1 - mDist / 160)})`;
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }

    /* =========================================================
       7. SAFE SCROLL REVEAL (ANTI-BLANK)
    ========================================================= */
    const reveals = document.querySelectorAll(".reveal");

    function showVisible() {
        const trigger = window.innerHeight * 0.95;
        reveals.forEach((el) => {
            if (el.getBoundingClientRect().top < trigger) {
                el.classList.add("active");
                el.classList.remove("reveal-hidden");
            }
        });
    }

    if ("IntersectionObserver" in window) {
        reveals.forEach((el) => {
            if (el.getBoundingClientRect().top >= window.innerHeight * 0.92) {
                el.classList.add("reveal-hidden");
            } else {
                el.classList.add("active");
            }
        });

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        entry.target.classList.remove("reveal-hidden");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05 }
        );

        reveals.forEach((el) => observer.observe(el));
        window.addEventListener("scroll", showVisible, { passive: true });
        window.addEventListener("hashchange", () => {
            reveals.forEach((el) => {
                el.classList.add("active");
                el.classList.remove("reveal-hidden");
            });
        });

        setTimeout(() => {
            reveals.forEach((el) => {
                el.classList.add("active");
                el.classList.remove("reveal-hidden");
            });
        }, 1200);
    } else {
        reveals.forEach((el) => el.classList.add("active"));
    }
});