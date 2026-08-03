import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function revealStaticFallback(): void {
  gsap.set(".chart-row i", {
    width: (_index, element) => getComputedStyle(element).getPropertyValue("--value") || "0%",
  });
  gsap.set(
    [
      ".project--mars .project__panel > *",
      ".segmentation",
      ".segment",
      ".routing__content",
      ".language__title",
      ".language__copy",
      ".manifesto__title",
      ".manifesto__copy > *",
      ".nutrition__score span",
      ".rl__algorithms article",
      ".rl__algorithms .project__link",
      ".contact h2",
      "[data-rl-curve]",
    ],
    { clearProps: "all" },
  );
}

export function initScrollytelling(): () => void {
  if (reducedMotion.matches) {
    revealStaticFallback();
    return () => undefined;
  }

  const lenis = new Lenis({
    duration: 0.95,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.1,
  });

  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
      if (arguments.length && typeof value === "number") {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
  });

  lenis.on("scroll", ScrollTrigger.update);
  const ticker = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(ticker);
  gsap.ticker.lagSmoothing(0);

  const context = gsap.context(() => {
    const intro = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        gsap.set(".hero__line--a, .hero__line--b, [data-portrait], .hero .reveal, .hero__telemetry span, .nav", {
          clearProps: "transform,opacity",
        });
        ScrollTrigger.refresh();
      },
    });

    intro
      .from(".nav", { yPercent: -100, duration: 0.7 })
      .from(".hero__line--a", { xPercent: -40, duration: 0.95 }, 0.08)
      .from(".hero__line--b", { xPercent: 35, duration: 0.95 }, 0.14)
      .from("[data-portrait]", { yPercent: 24, opacity: 0, duration: 0.95 }, 0.28)
      .from(".hero .reveal", { y: 24, opacity: 0, stagger: 0.1, duration: 0.65 }, 0.48)
      .from(".hero__telemetry span", { opacity: 0, stagger: 0.1, duration: 0.35 }, 0.7);

    gsap.fromTo(
      ".hero__line--a",
      { x: 0 },
      {
        x: () => window.innerWidth * 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
    gsap.fromTo(
      ".hero__line--b",
      { x: 0 },
      {
        x: () => window.innerWidth * -0.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
    gsap.to("[data-portrait]", {
      yPercent: 16,
      rotate: 2,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    gsap.from(".manifesto__title", {
      y: 64,
      opacity: 0,
      duration: 0.9,
      scrollTrigger: { trigger: ".manifesto", start: "top 75%", once: true },
    });
    gsap.from(".manifesto__copy > *", {
      y: 28,
      opacity: 0,
      stagger: 0.12,
      duration: 0.7,
      scrollTrigger: { trigger: ".manifesto__copy", start: "top 80%", once: true },
    });

    // Keep Mars copy readable immediately; animate atmosphere around it.
    gsap.set(".project--mars .project__panel > *", { opacity: 1, y: 0 });

    const marsTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".project--mars",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
    marsTimeline
      .fromTo(".mars-orbit__ring--one", { rotate: 0, scale: 0.78 }, { rotate: 95, scale: 1.05 }, 0)
      .fromTo(".mars-orbit__ring--two", { rotate: 0, scale: 1.15 }, { rotate: -140, scale: 0.86 }, 0)
      .fromTo(".mars-orbit__planet", { rotate: -8, scale: 0.82 }, { rotate: 18, scale: 1.12 }, 0)
      .fromTo(
        ".rover-shot--curiosity",
        { xPercent: -8, yPercent: 6, scale: 1.05 },
        { xPercent: 0, yPercent: 0, scale: 1 },
        0.15,
      )
      .fromTo(
        ".rover-shot--perseverance",
        { xPercent: 8, yPercent: -4, scale: 1.05 },
        { xPercent: 0, yPercent: 0, scale: 1 },
        0.2,
      )
      .fromTo(".segmentation", { xPercent: -18, yPercent: 16, opacity: 0.35 }, { xPercent: 0, yPercent: 0, opacity: 1 }, 0.28)
      .fromTo(".segment", { opacity: 0.2 }, { opacity: 0.62, stagger: 0.08 }, 0.34);

    document.querySelectorAll<HTMLElement>("[data-count]").forEach((element) => {
      const target = Number(element.dataset.count);
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.15,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
        onUpdate: () => {
          element.textContent = target < 1 ? state.value.toFixed(3) : Math.round(state.value).toString();
        },
      });
    });

    gsap.fromTo(
      ".chart-row i",
      { width: 0 },
      {
        width: (_index, element) => getComputedStyle(element).getPropertyValue("--value") || "0%",
        duration: 1.2,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: { trigger: ".nutrition__chart", start: "top 82%", once: true },
      },
    );
    gsap.from(".nutrition__score span", {
      yPercent: 55,
      opacity: 0,
      stagger: 0.07,
      duration: 0.6,
      scrollTrigger: { trigger: ".nutrition__score", start: "top 85%", once: true },
    });

    gsap.from(".language__title, .language__copy", {
      y: 48,
      opacity: 0,
      stagger: 0.14,
      duration: 0.85,
      scrollTrigger: { trigger: ".project--language", start: "top 70%", once: true },
    });
    gsap.to(".floating-words span", {
      y: (index) => (index % 2 === 0 ? -64 : 64),
      x: (index) => (index % 3 === 0 ? 36 : -24),
      ease: "none",
      scrollTrigger: { trigger: ".project--language", start: "top bottom", end: "bottom top", scrub: true },
    });

    if (window.matchMedia("(min-width: 641px)").matches) {
      const postLetter = document.querySelector<HTMLElement>(".post-letter");
      const billingSlot = document.querySelector<HTMLElement>(".letterbox--billing .letterbox__slot");
      const routingContent = document.querySelector<HTMLElement>(".routing__content");
      const getLetterDelta = () => {
        const letterBounds = postLetter?.getBoundingClientRect();
        const slotBounds = billingSlot?.getBoundingClientRect();
        if (!letterBounds || !slotBounds) return { x: 0, y: 0 };
        return {
          x: slotBounds.left + slotBounds.width / 2 - (letterBounds.left + letterBounds.width / 2),
          y: slotBounds.top + slotBounds.height / 2 - (letterBounds.top + letterBounds.height / 2),
        };
      };

      gsap.set(routingContent, { autoAlpha: 0, y: 36 });
      const routingTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".project--routing",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      routingTimeline
        .from(".routing__sorter-title > *", { y: 32, opacity: 0, stagger: 0.1, duration: 0.45 })
        .from(".letterbox", { y: 64, opacity: 0, stagger: 0.08, duration: 0.45 }, 0.12)
        .fromTo(postLetter, { x: -64, y: -28, rotate: -16, opacity: 0 }, { x: 0, y: 0, rotate: -7, opacity: 1, duration: 0.45 }, 0.22)
        .to(postLetter, {
          x: () => getLetterDelta().x,
          y: () => getLetterDelta().y,
          rotate: 4,
          scale: 0.82,
          duration: 1.1,
          ease: "power2.inOut",
        })
        .to(".letterbox--billing", {
          scale: 1.04,
          boxShadow: "0 0 50px rgba(249, 248, 113, .55)",
          duration: 0.22,
          yoyo: true,
          repeat: 1,
        })
        .to(postLetter, { scale: 0.15, opacity: 0, duration: 0.3 }, "<")
        .to(".routing__sorter", { autoAlpha: 0, y: -36, duration: 0.4 })
        .to(routingContent, { autoAlpha: 1, y: 0, duration: 0.5 }, "<0.12")
        .from(".routing__intro > *:not(.section-label)", { y: 28, opacity: 0, stagger: 0.06, duration: 0.35 }, "<0.04")
        .from(".routing__machine", { y: 48, rotate: 1.5, opacity: 0, duration: 0.45 }, "<0.12")
        .from(".routing__mail > *", { x: -18, opacity: 0, stagger: 0.05, duration: 0.25 }, "<0.1")
        .from(".routing__departments span", { x: 18, opacity: 0, stagger: 0.05, duration: 0.25 }, "<0.08")
        .fromTo(
          ".routing__departments .is-routed",
          { scale: 1 },
          { scale: 1.04, boxShadow: "0 0 42px rgba(249, 248, 113, .55)", duration: 0.25, yoyo: true, repeat: 1 },
        );
    }

    const rlCurves = gsap.utils.toArray<SVGPathElement>("[data-rl-curve]");
    rlCurves.forEach((curve) => {
      const length = curve.getTotalLength();
      gsap.set(curve, { strokeDasharray: length, strokeDashoffset: length });
    });
    gsap.to(rlCurves, {
      strokeDashoffset: 0,
      duration: 1.5,
      stagger: 0.16,
      ease: "power2.out",
      scrollTrigger: { trigger: ".rl__graph", start: "top 82%", once: true },
    });

    gsap.from(".rl__algorithms article, .rl__algorithms .project__link", {
      y: 36,
      opacity: 0,
      stagger: 0.1,
      duration: 0.55,
      scrollTrigger: { trigger: ".rl__algorithms", start: "top 85%", once: true },
    });

    const rlVideo = document.querySelector<HTMLVideoElement>("[data-rl-video]");
    const reward = document.querySelector<HTMLElement>("[data-reward]");
    const rewardState = { value: 8.4 };
    const rewardTween = gsap.to(rewardState, {
      value: 96.8,
      duration: 6.6,
      repeat: -1,
      ease: "none",
      paused: true,
      onUpdate: () => {
        if (reward) reward.textContent = `+${rewardState.value.toFixed(1).padStart(5, "0")}`;
      },
    });
    if (rlVideo) {
      const clipStart = 0.2;
      const clipEnd = 6.8;
      rlVideo.playbackRate = 1.05;
      rlVideo.ontimeupdate = () => {
        if (rlVideo.currentTime >= clipEnd) rlVideo.currentTime = clipStart;
      };
      const playEvaluation = () => {
        if (rlVideo.currentTime < clipStart || rlVideo.currentTime >= clipEnd) rlVideo.currentTime = clipStart;
        void rlVideo.play().catch(() => undefined);
        rewardTween.play();
      };
      const pauseEvaluation = () => {
        rlVideo.pause();
        rewardTween.pause();
      };
      ScrollTrigger.create({
        trigger: ".rl__arena",
        start: "top 88%",
        end: "bottom 12%",
        onEnter: playEvaluation,
        onEnterBack: playEvaluation,
        onLeave: pauseEvaluation,
        onLeaveBack: pauseEvaluation,
      });
      gsap.from(".rl__environment", {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.95,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ".rl__arena", start: "top 82%", once: true },
      });
      gsap.from(".rl__tracking, .rl__coordinates", {
        opacity: 0,
        stagger: 0.14,
        duration: 0.45,
        scrollTrigger: { trigger: ".rl__arena", start: "top 75%", once: true },
      });
    }

    gsap.from(".contact h2", {
      y: 56,
      opacity: 0,
      duration: 0.9,
      scrollTrigger: { trigger: ".contact h2", start: "top 88%", once: true },
    });
  });

  let lastScroll = 0;
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const onLenisScroll = ({ scroll }: { scroll: number }) => {
    nav?.classList.toggle("is-hidden", scroll > lastScroll && scroll > 180);
    lastScroll = scroll;
  };
  lenis.on("scroll", onLenisScroll);

  const onAnchorClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const link = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
    if (!link) return;
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const destination = document.querySelector<HTMLElement>(id);
    if (!destination) return;
    event.preventDefault();
    lenis.scrollTo(destination, { offset: -20 });
  };
  document.addEventListener("click", onAnchorClick);

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  window.addEventListener("resize", refresh);
  requestAnimationFrame(refresh);

  return () => {
    document.removeEventListener("click", onAnchorClick);
    window.removeEventListener("load", refresh);
    window.removeEventListener("resize", refresh);
    lenis.off("scroll", onLenisScroll);
    context.revert();
    gsap.ticker.remove(ticker);
    ScrollTrigger.killAll();
    lenis.destroy();
  };
}

export function initPointerEffects(): () => void {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return () => undefined;

  const cursor = document.querySelector<HTMLElement>(".cursor");
  const moveCursor = (event: PointerEvent) => {
    gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: 0.22, ease: "power2.out" });
  };
  window.addEventListener("pointermove", moveCursor);

  const interactives = document.querySelectorAll<HTMLElement>("a, .magnetic");
  const enter = () => cursor?.classList.add("is-hovering");
  const leave = () => cursor?.classList.remove("is-hovering");
  interactives.forEach((element) => {
    element.addEventListener("pointerenter", enter);
    element.addEventListener("pointerleave", leave);
  });

  return () => {
    window.removeEventListener("pointermove", moveCursor);
    interactives.forEach((element) => {
      element.removeEventListener("pointerenter", enter);
      element.removeEventListener("pointerleave", leave);
    });
  };
}
