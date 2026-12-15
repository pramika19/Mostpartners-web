// Audience and Contact pages: menu, scroll progress, reveals, hero line, journeys
export default function startAudienceMotion() {
  const listeners = [];
  const observers = [];
  const on = (target, type, fn, options) => {
    target.addEventListener(type, fn, options);
    listeners.push([target, type, fn, options]);
  };
  const keep = (observer) => {
    observers.push(observer);
    return observer;
  };
  const IO = (...args) => keep(new IntersectionObserver(...args));
  const RO = (...args) => keep(new ResizeObserver(...args));
  let closeMenu = () => {};

  function setCssVar(el, name, value) {
    if (!el || el.style.getPropertyValue(name) === value) return;
    el.style.setProperty(name, value);
  }

  function clearCssVar(el, name) {
    if (!el || el.style.getPropertyValue(name) === "") return;
    el.style.removeProperty(name);
  }

  const compactQuery = window.matchMedia("(max-width: 1023px)");

  function onCompactChange(fn) {
    if (compactQuery.addEventListener) on(compactQuery, "change", fn);
    else if (compactQuery.addListener) compactQuery.addListener(fn);
  }

  const topNav = document.querySelector(".top-nav");
  const heroEl = document.querySelector(".hero");
  const scrollProgressEl = document.querySelector(".scroll-progress");

  // keep the hero ground below the hero text
  function setupSceneClearance() {
    const scene = document.body;
    const hero = document.querySelector(".hero");
    const copy = hero && hero.querySelector(".hero-content");
    if (!copy || !("ResizeObserver" in window)) return;
    const update = () => {
      if (compactQuery.matches || copy.offsetParent !== hero) {
        clearCssVar(scene, "--scene-copy-foot");
        return;
      }
      setCssVar(scene, "--scene-copy-foot", `${Math.ceil(copy.offsetTop + copy.offsetHeight)}px`);
    };
    RO(update).observe(copy);
    onCompactChange(update);
    update();
  }

  // Growth journeys draw in once in view
  function setupJourney() {
    const journeys = document.querySelectorAll(".jn");
    if (!journeys.length) return;
    if (!("IntersectionObserver" in window)) {
      journeys.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = IO(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    journeys.forEach((el) => io.observe(el));
  }

  let ticking = false;
  on(window, "scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      updateScroll();
    });
  }, { passive: true });

  let resizeRaf = 0;
  on(window, "resize", () => {
    if (resizeRaf) return;
    resizeRaf = window.requestAnimationFrame(() => {
      resizeRaf = 0;
      updateScroll();
    });
  }, { passive: true });

  function updateScroll() {
    const scrollY = window.scrollY || 0;
    const scrollHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    const vh = window.innerHeight || 1;
    const still = compactQuery.matches;
    const heroHeight = heroEl && !still ? heroEl.offsetHeight || vh : 0;

    const scrollProgress = Math.min(1, scrollY / Math.max(1, scrollHeight - vh));
    if (scrollProgressEl) setCssVar(scrollProgressEl, "--scroll-progress", scrollProgress.toFixed(4));
    if (still) {
      clearCssVar(heroEl, "--scroll-y");
      clearCssVar(heroEl, "--hero-progress");
    } else {
      if (heroEl) {
        setCssVar(heroEl, "--scroll-y", `${scrollY}px`);
        setCssVar(heroEl, "--hero-progress", Math.min(1, Math.max(0, scrollY / heroHeight)).toFixed(4));
      }
    }

    if (topNav) topNav.classList.toggle("is-scrolled", scrollY > 12);
  }

  function setupMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    const openButton = document.querySelector(".top-nav .icon-button");
    const closeButton = menu && menu.querySelector(".close-button");

    if (!menu || !openButton || !closeButton) return;

    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inerted = [];
    let hideTimer = 0;

    const isOpen = () => menu.classList.contains("is-open");
    const focusables = () =>
      Array.from(menu.querySelectorAll("a[href], button:not([disabled])")).filter((el) => el.getClientRects().length);

    function onKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = menu.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    }

    function open() {
      if (isOpen()) return;
      window.clearTimeout(hideTimer);
      menu.hidden = false;
      menu.inert = false;
      inerted = Array.from(menu.parentElement.children).filter(
        (el) => el !== menu && !el.inert && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName)
      );
      inerted.forEach((el) => (el.inert = true));
      root.classList.add("menu-open");
      document.body.classList.add("menu-open");
      openButton.setAttribute("aria-expanded", "true");
      menu.getBoundingClientRect();
      menu.classList.add("is-open");
      closeButton.focus({ preventScroll: true });
      on(document, "keydown", onKeydown);
    }

    function finishClose() {
      if (!isOpen()) menu.hidden = true;
    }

    function close(restoreFocus = true) {
      if (!isOpen()) return;
      menu.classList.remove("is-open");
      menu.inert = true;
      inerted.forEach((el) => (el.inert = false));
      inerted = [];
      root.classList.remove("menu-open");
      document.body.classList.remove("menu-open");
      openButton.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onKeydown);
      if (restoreFocus) openButton.focus({ preventScroll: true });
      window.clearTimeout(hideTimer);

      if (reducedMotion.matches || !compactQuery.matches) finishClose();
      else hideTimer = window.setTimeout(finishClose, 320);
    }

    on(openButton, "click", open);
    closeMenu = () => close(false);
    on(closeButton, "click", () => close());
    on(menu, "transitionend", (event) => {
      if (event.target === menu && event.propertyName === "opacity") finishClose();
    });

    menu.querySelectorAll('a[href]:not([href="#"])').forEach((link) => on(link, "click", () => close()));

    const onBreakpoint = (event) => {
      if (!event.matches || !isOpen()) return;
      const active = document.activeElement;
      const hadFocus = active && menu.contains(active);
      close(false);
      if (!hadFocus) return;
      const header = document.querySelector(".top-nav");
      if (!header) return;
      const href = active.getAttribute("href");
      const twin =
        (href && Array.from(header.querySelectorAll("a[href]")).find((a) => a.getAttribute("href") === href && a.getClientRects().length)) ||
        header.querySelector(".wordmark");
      if (twin) twin.focus({ preventScroll: true });
    };
    if (desktop.addEventListener) on(desktop, "change", onBreakpoint);
    else if (desktop.addListener) desktop.addListener(onBreakpoint);
  }


  function setupPlaceholderLinks() {
    on(document, "click", (event) => {
      const link = event.target.closest && event.target.closest('a[href="#"]');
      if (link && compactQuery.matches) event.preventDefault();
    });
  }

  (() => {
    const pending = new Set(document.querySelectorAll(".io-reveal"));
    const groups = Array.from(document.querySelectorAll("[data-draw-group]"));
    const allIcons = Array.from(document.querySelectorAll(".ex-icon, .js-draw"));
    const icons = allIcons.filter((svg) => !svg.closest("[data-draw-group]"));
    if (!pending.size && !allIcons.length) return;

    // Icon drawing
    const DRAW_MS = 2600;
    const DRAW_GAP = 140;
    const BAND_TOP = 0.26;
    const BAND_BOTTOM = 0.72;

    const lengthOf = (path) => {
      let len = 4000;
      try {
        len = path.getTotalLength();
        if (getComputedStyle(path).vectorEffect === "non-scaling-stroke") {
          const m = path.getScreenCTM();
          if (m) len *= Math.hypot(m.a, m.b);
        }
        len = Math.ceil(len);
      } catch {}
      return len;
    };
   
    const measureAll = () => {
      const paths = allIcons.flatMap((svg) => Array.from(svg.querySelectorAll("path")));
      const lengths = paths.map(lengthOf);
      paths.forEach((path, i) => path.style.setProperty("--len", lengths[i]));
    };
    measureAll();
    let measureTimer = 0;
    on(window, "resize", () => {
      window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(measureAll, 160);
    });

    let current = null;
    let timer = 0;

    const finish = (svg) => {
      svg.querySelectorAll("path").forEach((path) => {
        path.style.transition = "none";
        path.style.strokeDashoffset = "0";
      });
      svg.classList.remove("is-drawing");
      svg.classList.add("is-drawn");
    };

    const startDraw = (svg) => {
      if (current && current !== svg) finish(current);
      clearTimeout(timer);
      current = svg;
      svg.classList.add("is-drawing");
      timer = setTimeout(() => {
        current = null;
      }, DRAW_MS);
    };

    // the icons the band has not started yet
    const undrawn = new Set(icons);
    let drawIo = null;
    const claim = (svg) => {
      undrawn.delete(svg);
      if (drawIo) drawIo.unobserve(svg);
      teardown();
    };

    if (icons.length) {
      if ("IntersectionObserver" in window) {
        drawIo = IO(
          (entries) =>
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              claim(entry.target);
              startDraw(entry.target);
            }),
          { rootMargin: `-${BAND_TOP * 100}% 0px -${(1 - BAND_BOTTOM) * 100}% 0px` }
        );
        icons.forEach((svg) => drawIo.observe(svg));
      } else {
        icons.forEach((svg) => svg.classList.add("is-drawn"));
        undrawn.clear();
      }
    }

    const GROUP_BEAT = 180;
    const undrawnGroups = new Set(groups);
    let groupIo = null;
    const drawGroup = (group, done) => {
      undrawnGroups.delete(group);
      if (groupIo) groupIo.unobserve(group);
      group.querySelectorAll(".ex-icon, .js-draw").forEach((svg, i) => {
        if (done) {
          finish(svg);
          return;
        }
        svg.style.setProperty("--draw-delay", `${i * GROUP_BEAT}ms`);
        svg.classList.add("is-drawing");
      });
      teardown();
    };
    if (groups.length) {
      if ("IntersectionObserver" in window) {
        groupIo = IO(
          (entries) => entries.forEach((entry) => entry.isIntersecting && drawGroup(entry.target, false)),
          { rootMargin: `-${BAND_TOP * 100}% 0px -${(1 - BAND_BOTTOM) * 100}% 0px` }
        );
        groups.forEach((group) => groupIo.observe(group));
      } else {
        groups.forEach((group) => group.querySelectorAll(".ex-icon, .js-draw").forEach(finish));
        undrawnGroups.clear();
      }
    }

    const sweepIcons = () => {
      const bandTop = window.innerHeight * BAND_TOP;
      undrawnGroups.forEach((group) => {
        const r = group.getBoundingClientRect();
        if ((!r.width && !r.height) || r.bottom >= bandTop) return;
        drawGroup(group, r.bottom <= 0);
      });
      undrawn.forEach((svg) => {
        const r = svg.getBoundingClientRect();
        if ((!r.width && !r.height) || r.bottom >= bandTop) return;
        claim(svg);
        if (r.bottom <= 0) finish(svg);
        else startDraw(svg);
      });
    };

    // Layout reveals
    const reveal = (el) => {
      el.classList.add("is-in");
      pending.delete(el);
      if (io) io.unobserve(el);
      teardown();
    };

    let io = null;
    const sweep = () => {
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) reveal(el);
      });
    };

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        sweep();
        sweepIcons();
      });
    };

    function teardown() {
      if (pending.size || undrawn.size || undrawnGroups.size) return;
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }

    if (pending.size && "IntersectionObserver" in window) {
      io = IO(
        (entries) => entries.forEach((e) => e.isIntersecting && reveal(e.target)),
        { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
      );
      pending.forEach((el) => io.observe(el));
    }
    if (pending.size || undrawn.size || undrawnGroups.size) {
      on(window, "scroll", onScroll, { passive: true });
      on(window, "resize", onScroll, { passive: true });
      sweep();
      sweepIcons();
    }
  })();

  updateScroll();
  setupMobileMenu();
  setupPlaceholderLinks();
  setupSceneClearance();
  setupJourney();

  return () => {
    closeMenu();
    window.cancelAnimationFrame(resizeRaf);
    listeners.forEach(([target, type, fn, options]) => target.removeEventListener(type, fn, options));
    observers.forEach((observer) => observer.disconnect());
    clearCssVar(document.body, "--scene-copy-foot");
  };
}
