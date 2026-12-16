(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  document.documentElement.classList.add("js-enabled");
  const themeButton=document.getElementById("theme-toggle");
  const applyTheme=(theme)=>{document.body.dataset.theme=theme;if(themeButton){const light=theme==="light";themeButton.querySelector(".theme-icon").textContent=light?"☾":"☼";themeButton.querySelector(".theme-label").textContent=light?"Dark mode":"Light mode";themeButton.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");}};
  applyTheme("light");


  const workViewport = document.getElementById("work-carousel-viewport");
  const workTrack = document.getElementById("work-carousel-track");
  const workPrev = document.getElementById("work-prev");
  const workNext = document.getElementById("work-next");
  const workCount = document.getElementById("work-carousel-count");

  if (workViewport && workTrack && workPrev && workNext && workCount) {
    const workCards = [...workTrack.children];
    const filterButtons = [...document.querySelectorAll(".work-filter")];
    let visibleCards = workCards;
    const getVisibleCards = () => workCards.filter((card) => !card.hidden);
    const updateWorkCarousel = () => {
      visibleCards = getVisibleCards();
      const firstCard = visibleCards[0];
      const gap = parseFloat(getComputedStyle(workTrack).gap) || 0;
      const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 1;
      const current = visibleCards.length
        ? Math.min(visibleCards.length, Math.max(1, Math.round(workViewport.scrollLeft / step) + 1))
        : 0;
      workCount.textContent = String(current).padStart(2, "0") + " / " + String(visibleCards.length).padStart(2, "0");
      workPrev.disabled = !visibleCards.length || workViewport.scrollLeft <= 2;
      workNext.disabled = !visibleCards.length || workViewport.scrollLeft + workViewport.clientWidth >= workViewport.scrollWidth - 2;
    };
    const moveWorkCarousel = (direction) => {
      const firstCard = visibleCards[0];
      const gap = parseFloat(getComputedStyle(workTrack).gap) || 0;
      const step = firstCard ? firstCard.getBoundingClientRect().width + gap : workViewport.clientWidth;
      workViewport.scrollBy({ left: direction * step, behavior: reduceMotion ? "auto" : "smooth" });
    };
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        workCards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.hidden = !matches;
          card.style.display = matches ? "" : "none";
          card.setAttribute("aria-hidden", String(!matches));
        });
        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        workViewport.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
        requestAnimationFrame(updateWorkCarousel);
      });
    });
    workPrev.addEventListener("click", () => moveWorkCarousel(-1));
    workNext.addEventListener("click", () => moveWorkCarousel(1));
    workViewport.addEventListener("scroll", updateWorkCarousel, { passive: true });
    window.addEventListener("resize", updateWorkCarousel);
    updateWorkCarousel();
  }

  const inquiryForm = document.getElementById("project-inquiry-form");
  if (inquiryForm) {
    const submitButton = document.getElementById("inquiry-submit");
    const status = document.getElementById("inquiry-status");
    const accessKeyField = inquiryForm.querySelector('input[name="access_key"]');

    inquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!inquiryForm.reportValidity()) return;

      if (!accessKeyField || !accessKeyField.value || accessKeyField.value === "YOUR_WEB3FORMS_ACCESS_KEY") {
        if (status) status.textContent = "The contact form is not configured yet. Please check back soon.";
        return;
      }

      const originalButtonText = submitButton ? submitButton.textContent : "";
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }
      if (status) status.textContent = "Sending your inquiry securely...";

      try {
        const formData = new FormData(inquiryForm);
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(Object.fromEntries(formData))
        });
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || result.body?.message || "We couldn't send your inquiry. Please try again.");
        }

        inquiryForm.reset();
        if (status) status.textContent = "Thanks! Your inquiry was sent successfully. I'll get back to you soon.";
      } catch (error) {
        if (status) status.textContent = error.message || "Something went wrong. Please try again or email me directly.";
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText;
        }
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const id = anchor.getAttribute("href");
      const target = id && document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      closeMenu();
    });
  });

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeMenu() {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  const sections = [...document.querySelectorAll("section[id]")];
  const navAnchors = [...navLinks.querySelectorAll('a[href^="#"]')];

  const setActive = () => {
    const y = window.scrollY + 110;
    let current = sections[0]?.id;
    for (const section of sections) {
      if (section.offsetTop <= y) current = section.id;
    }
    navAnchors.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
    });
  };
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    window.setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }, 1200);
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
})();
