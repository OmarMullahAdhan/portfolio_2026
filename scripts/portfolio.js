/* ==========================================================================
   Omar Adhan — Portfolio
   Progressive enhancement: theme, i18n (EN/KO), navigation and interactions.
   Content lives in index.html, so the page is fully readable without JS.
   ========================================================================== */
(function () {
    "use strict";

    /* Safe storage: sandboxed webviews / private browsing can throw on access. */
    function storageGet(key) {
        try { return window.localStorage.getItem(key); } catch (e) { return null; }
    }
    function storageSet(key, value) {
        try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
    }

    /* ---------------------------------------------------------------- i18n */
    var I18N = {
        en: {
            "a11y.skip": "Skip to content",
            "brand.name": "Omar Adhan",
            "nav.about": "About",
            "nav.experience": "Experience",
            "nav.education": "Education",
            "nav.skills": "Skills",
            "nav.work": "Work",
            "nav.contact": "Contact",
            "nav.resume": "Resume",
            "hero.eyebrow": "Business & Data Analyst · Visual Designer",
            "hero.name": "Omar Adhan",
            "hero.tagline": "Turning data into decisions, and ideas into polished design.",
            "hero.intro": "Business Administration graduate from Kyungdong University, based in Gangwon-do, South Korea. I help teams make clearer decisions and communicate better — in English and Korean.",
            "hero.resume": "Download Resume",
            "hero.contact": "Get in touch",
            "stats.topikLabel": "Korean proficiency",
            "stats.kiipLabel": "Social integration",
            "stats.years": "years experience",
            "about.eyebrow": "About me",
            "about.title": "A bilingual analyst with a designer's eye.",
            "about.p1": "I'm Omar Adhan, a business and data analyst originally from Kenya, now building my career in South Korea. I studied Business Administration at Kyungdong University, and I've spent years working with customers, teams and numbers — from restaurant operations in Gangwon-do to print production and marketing in Kenya.",
            "about.p2": "I'm comfortable in both English and Korean (TOPIK 4급 / KIIP 4급), and I use that to bridge teams. My toolkit spans data (Tableau, Python, SQL, Excel), collaboration (Jira, MS Office) and design (Adobe Creative Cloud, Figma) — so I can take a problem from raw data all the way to a clear, presentable solution.",
            "about.h1.title": "Bilingual EN / KR",
            "about.h1.text": "Fluent English, working-level Korean — ready for Korean workplaces.",
            "about.h2.title": "Data-driven",
            "about.h2.text": "Tableau, Python, Excel and SQL for analysis that supports decisions.",
            "about.h3.title": "Design eye",
            "about.h3.text": "Adobe Creative Cloud and Figma for clear, polished visuals.",
            "exp.eyebrow": "Experience",
            "exp.title": "Where I've worked.",
            "exp1.role": "Operations Staff",
            "exp1.org": "Restaurant — Gangwon-do, South Korea",
            "exp1.period": "2024.02 – Present",
            "exp1.p1": "Customer service and guest relations",
            "exp1.p2": "Reservation and seating management",
            "exp1.p3": "Team task assignment",
            "exp1.p4": "Inventory management",
            "exp1.p5": "Event planning and coordination",
            "exp2.role": "Design & Print Intern",
            "exp2.org": "Omar Graphix — Kenya",
            "exp2.period": "2020.11 – 2022.08",
            "exp2.p1": "Sublimation and large-format printing",
            "exp2.p2": "Product marketing",
            "exp2.p3": "Screen printing",
            "exp2.p4": "Large-format printer maintenance",
            "edu.eyebrow": "Education",
            "edu.title": "Academic background.",
            "edu.school": "Kyungdong University",
            "edu.major": "Business Administration",
            "edu.meta": "2022.03 – 2026.08",
            "edu.badge": "Graduated",
            "skills.eyebrow": "Skills",
            "skills.title": "Tools I work with.",
            "skills.g1.name": "Data & Analysis",
            "skills.g2.name": "Collaboration",
            "skills.g3.name": "Graphic & UI/UX",
            "skills.g4.name": "Web",
            "work.eyebrow": "Design work",
            "work.title": "Selected designs.",
            "work.sub": "Posters and layouts made with Adobe Creative Cloud — click any image to view it full size.",
            "work1.title": "Community Clean-Up",
            "work1.caption": "Awareness campaign poster",
            "work2.title": "Editorial Food Design",
            "work2.caption": "Magazine layout",
            "work3.title": "Wildlife Feature",
            "work3.caption": "Nature poster",
            "lang.eyebrow": "Languages",
            "lang.title": "Communication.",
            "lang1.detail": "IELTS · Fluent",
            "lang2.detail": "TOPIK 4급 · KIIP 4급",
            "lang3.detail": "Native",
            "lang4.detail": "Beginner",
            "contact.eyebrow": "Contact",
            "contact.title": "Let's work together.",
            "contact.sub": "Open to full-time roles, internships and freelance projects in South Korea.",
            "contact.email": "Email",
            "contact.phone": "Phone",
            "contact.location": "Location",
            "contact.github": "GitHub",
            "contact.copy": "Copy to clipboard",
            "contact.resumeTitle": "Want my resume?",
            "contact.resumeText": "Download it in English or Korean — ready to forward.",
            "contact.resumeEn": "English Resume (PDF)",
            "contact.resumeKr": "Korean Resume (PDF)",
            "footer.copyright": "Omar Adhan · All rights reserved."
        },
        ko: {
            "a11y.skip": "본문으로 건너뛰기",
            "brand.name": "오마르 아드한",
            "nav.about": "소개",
            "nav.experience": "경력",
            "nav.education": "학력",
            "nav.skills": "기술",
            "nav.work": "포트폴리오",
            "nav.contact": "연락처",
            "nav.resume": "이력서",
            "hero.eyebrow": "비즈니스·데이터 분석가 · 비주얼 디자이너",
            "hero.name": "오마르 아드한",
            "hero.tagline": "데이터를 인사이트로, 아이디어를 완성도 높은 디자인으로.",
            "hero.intro": "경동대학교 경영학과 졸업. 대한민국 강원도에서 활동하며 영어와 한국어로 팀의 의사결정과 커뮤니케이션을 돕습니다.",
            "hero.resume": "이력서 다운로드",
            "hero.contact": "연락하기",
            "stats.topikLabel": "한국어 능력",
            "stats.kiipLabel": "사회통합프로그램",
            "stats.years": "년 경력",
            "about.eyebrow": "소개",
            "about.title": "디자이너의 시각을 가진 이중 언어 분석가.",
            "about.p1": "저는 케냐 출신의 비즈니스·데이터 분석가 오마르 아드한입니다. 경동대학교에서 경영학을 전공했고, 강원도의 레스토랑 운영부터 케냐의 인쇄·마케팅까지 고객, 팀, 그리고 숫자를 다루며 경험을 쌓아왔습니다.",
            "about.p2": "영어와 한국어(TOPIK 4급 / KIIP 4급) 모두 능숙하게 사용하며 팀 사이를 연결합니다. 데이터(Tableau, Python, SQL, Excel), 협업(Jira, MS Office), 디자인(Adobe Creative Cloud, Figma) 도구를 두루 다뤄 문제를 원자료에서부터 명확한 결과물로 만들어 냅니다.",
            "about.h1.title": "이중 언어 (EN / KR)",
            "about.h1.text": "유창한 영어와 업무 가능한 한국어로 한국 직장에 바로 적응할 수 있습니다.",
            "about.h2.title": "데이터 기반",
            "about.h2.text": "Tableau, Python, Excel, SQL로 의사결정을 뒷받침하는 분석을 합니다.",
            "about.h3.title": "디자인 감각",
            "about.h3.text": "Adobe Creative Cloud와 Figma로 명확하고 완성도 높은 시각 자료를 만듭니다.",
            "exp.eyebrow": "경력",
            "exp.title": "경력 사항.",
            "exp1.role": "운영 스태프",
            "exp1.org": "레스토랑 — 대한민국 강원도",
            "exp1.period": "2024.02 – 현재",
            "exp1.p1": "고객 응대 및 관계 관리",
            "exp1.p2": "좌석 예약 관리",
            "exp1.p3": "팀 업무 배정",
            "exp1.p4": "재고 관리",
            "exp1.p5": "행사 기획 및 진행",
            "exp2.role": "디자인·인쇄 인턴",
            "exp2.org": "Omar Graphix — 케냐",
            "exp2.period": "2020.11 – 2022.08",
            "exp2.p1": "서블리메이션·대형 인쇄",
            "exp2.p2": "제품 마케팅",
            "exp2.p3": "스크린 인쇄",
            "exp2.p4": "대형 프린터 유지보수",
            "edu.eyebrow": "학력",
            "edu.title": "학력 사항.",
            "edu.school": "경동대학교",
            "edu.major": "경영학과",
            "edu.meta": "2022.03 – 2026.08",
            "edu.badge": "졸업",
            "skills.eyebrow": "기술 및 역량",
            "skills.title": "사용하는 도구.",
            "skills.g1.name": "데이터 & 분석",
            "skills.g2.name": "협업 도구",
            "skills.g3.name": "그래픽 & UI/UX",
            "skills.g4.name": "웹",
            "work.eyebrow": "디자인 포트폴리오",
            "work.title": "대표 디자인.",
            "work.sub": "Adobe Creative Cloud로 제작한 포스터와 레이아웃입니다 — 이미지를 클릭하면 크게 볼 수 있습니다.",
            "work1.title": "Community Clean-Up",
            "work1.caption": "환경 캠페인 포스터",
            "work2.title": "Editorial Food Design",
            "work2.caption": "매거진 레이아웃",
            "work3.title": "Wildlife Feature",
            "work3.caption": "자연 포스터",
            "lang.eyebrow": "어학",
            "lang.title": "언어 능력.",
            "lang1.detail": "IELTS · 유창함",
            "lang2.detail": "TOPIK 4급 · KIIP 4급",
            "lang3.detail": "원어민",
            "lang4.detail": "초급",
            "contact.eyebrow": "연락처",
            "contact.title": "함께 일해요.",
            "contact.sub": "대한민국에서의 정규직, 인턴십, 프리랜스 프로젝트에 열려 있습니다.",
            "contact.email": "이메일",
            "contact.phone": "전화",
            "contact.location": "위치",
            "contact.github": "깃허브",
            "contact.copy": "클립보드에 복사",
            "contact.resumeTitle": "이력서가 필요하신가요?",
            "contact.resumeText": "영문 또는 국문으로 다운로드해 바로 전달할 수 있습니다.",
            "contact.resumeEn": "영문 이력서 (PDF)",
            "contact.resumeKr": "국문 이력서 (PDF)",
            "footer.copyright": "오마르 아드한 · 모든 권리 보유."
        }
    };

    var RESUME = {
        en: { href: "assets/Omar_Adhan_Resume_EN.pdf", filename: "Omar_Adhan_Resume_EN.pdf" },
        ko: { href: "assets/Omar_Adhan_Resume_KR.pdf", filename: "Omar_Adhan_Resume_KR.pdf" }
    };

    /* ------------------------------------------------------------- helpers */
    function byId(id) { return document.getElementById(id); }

    function translate(lang, key) {
        var value = I18N[lang][key];
        return value == null ? key : value;
    }

    /* ----------------------------------------------------------- language */
    var currentLang = storageGet("lang") === "ko" ? "ko" : "en";

    function applyLanguage(lang) {
        currentLang = lang;
        storageSet("lang", lang);
        document.documentElement.lang = lang === "ko" ? "ko" : "en";

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            el.textContent = translate(lang, el.getAttribute("data-i18n"));
        });

        document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
            el.setAttribute("aria-label", translate(lang, el.getAttribute("data-i18n-aria")));
        });

        byId("lang-toggle").textContent = lang === "ko" ? "English" : "한국어";

        var resume = RESUME[lang];
        ["hero-resume", "nav-resume"].forEach(function (id) {
            var el = byId(id);
            if (el) {
                el.setAttribute("href", resume.href);
                el.setAttribute("download", resume.filename);
            }
        });
    }

    /* -------------------------------------------------------------- theme */
    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        storageSet("theme", theme);
    }

    function initTheme() {
        var saved = storageGet("theme");
        var prefersDark = false;
        try { prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) {}
        applyTheme(saved || (prefersDark ? "dark" : "light"));

        byId("theme-toggle").addEventListener("click", function () {
            var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
        });
    }

    /* --------------------------------------------------------------- menu */
    function initMenu() {
        var toggle = byId("menu-toggle");
        var links = byId("nav-links");

        toggle.addEventListener("click", function () {
            var open = links.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });

        links.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                links.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    /* ---------------------------------------------------------- scrollspy */
    function initScrollSpy() {
        if (!("IntersectionObserver" in window)) return;

        var links = document.querySelectorAll('.nav-links a[href^="#"]');
        var sections = [];
        links.forEach(function (link) {
            var target = byId(link.getAttribute("href").slice(1));
            if (target) sections.push({ link: link, target: target });
        });

        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    sections.forEach(function (item) {
                        item.link.classList.toggle("active", item.target === entry.target);
                    });
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

        sections.forEach(function (item) { spy.observe(item.target); });
    }

    /* ------------------------------------------------------- scroll reveal */
    function initReveal() {
        if (!("IntersectionObserver" in window)) return;
        try {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        } catch (e) { /* continue */ }

        var targets = Array.prototype.slice.call(document.querySelectorAll(
            ".hero-copy, .hero-stats, .section-eyebrow, .section-title, .section-sub, " +
            ".about-card, .timeline-item, .edu-card, .skill-group, .work-card, " +
            ".lang-card, .contact-card, .contact-cta"
        ));

        function cleanup(el) {
            el.style.transitionDelay = "";
            el.classList.remove("reveal", "is-visible");
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var el = entry.target;
                el.classList.add("is-visible");
                observer.unobserve(el);

                el.addEventListener("transitionend", function onEnd(e) {
                    if (e.target !== el || e.propertyName !== "opacity") return;
                    el.removeEventListener("transitionend", onEnd);
                    cleanup(el);
                });
                /* Fallback if transitionend never fires (interrupted / tab hidden). */
                setTimeout(function () { cleanup(el); }, 1400);
            });
        }, { threshold: 0, rootMargin: "0px 0px -60px 0px" });

        targets.forEach(function (el) {
            el.classList.add("reveal");
            var siblings = targets.filter(function (t) { return t.parentElement === el.parentElement; });
            if (siblings.length > 1) {
                el.style.transitionDelay = Math.min(siblings.indexOf(el) * 90, 450) + "ms";
            }
            observer.observe(el);
        });
    }

    /* --------------------------------------- progress, back-to-top, year */
    function initChrome() {
        var progress = byId("reading-progress");
        var toTop = byId("to-top");
        var ticking = false;

        function onScroll() {
            if (progress) {
                var doc = document.documentElement;
                var scrollable = doc.scrollHeight - doc.clientHeight;
                progress.style.width = (scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0) + "%";
            }
            if (toTop) toTop.classList.toggle("show", window.scrollY > 600);
        }

        window.addEventListener("scroll", function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(function () { onScroll(); ticking = false; });
            }
        }, { passive: true });
        onScroll();

        if (toTop) {
            toTop.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        var yearEl = byId("year");
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    /* ------------------------------------------------------------ lightbox */
    function initLightbox() {
        var lightbox = byId("lightbox");
        var image = byId("lightbox-image");
        var caption = byId("lightbox-caption");
        var close = byId("lightbox-close");

        function open(card) {
            var img = card.querySelector("img");
            var title = card.querySelector("h3");
            var sub = card.querySelector("p");
            if (!img) return;
            image.src = img.getAttribute("src");
            image.alt = img.getAttribute("alt") || "";
            caption.textContent = (title ? title.textContent + " — " : "") + (sub ? sub.textContent : "");
            lightbox.hidden = false;
            document.body.style.overflow = "hidden";
        }

        function closeBox() {
            lightbox.hidden = true;
            image.src = "";
            document.body.style.overflow = "";
        }

        document.querySelectorAll(".work-card").forEach(function (card) {
            card.addEventListener("click", function () { open(card); });
            card.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    open(card);
                }
            });
        });

        close.addEventListener("click", closeBox);
        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) closeBox();
        });
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !lightbox.hidden) closeBox();
        });
    }

    /* --------------------------------------------------------------- copy */
    function initCopy() {
        document.querySelectorAll(".copy-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var value = btn.getAttribute("data-copy");
                var done = function () {
                    btn.classList.add("copied");
                    setTimeout(function () { btn.classList.remove("copied"); }, 1400);
                };
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(value).then(done).catch(done);
                } else {
                    done();
                }
            });
        });
    }

    /* -------------------------------------------------------------- init */
    document.addEventListener("DOMContentLoaded", function () {
        initTheme();
        applyLanguage(currentLang);
        initMenu();
        initScrollSpy();
        initReveal();
        initChrome();
        initLightbox();
        initCopy();

        byId("lang-toggle").addEventListener("click", function () {
            applyLanguage(currentLang === "ko" ? "en" : "ko");
        });
    });
})();
