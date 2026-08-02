import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export function initScrollytelling(): () => void {
  if (reducedMotion.matches) {
    gsap.set(".chart-row i", { width: (_index, element) => getComputedStyle(element).getPropertyValue("--value") });
    return () => undefined;
  }

  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.85,
  });

  lenis.on("scroll", ScrollTrigger.update);
  const ticker = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(ticker);
  gsap.ticker.lagSmoothing(0);

  const context = gsap.context(() => {
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".nav", { yPercent: -100, duration: 0.8 })
      .from(".hero__line--a", { xPercent: -110, duration: 1.15 }, 0.1)
      .from(".hero__line--b", { xPercent: 110, duration: 1.15 }, 0.16)
      .from("[data-portrait]", { yPercent: 35, opacity: 0, duration: 1.1 }, 0.35)
      .from(".hero .reveal", { y: 28, opacity: 0, stagger: 0.12, duration: 0.75 }, 0.58)
      .from(".hero__telemetry span", { opacity: 0, stagger: 0.12, duration: 0.4 }, 0.8);

    gsap.to(".hero__line--a", {
      x: () => window.innerWidth * 0.12,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    gsap.to(".hero__line--b", {
      x: () => window.innerWidth * -0.08,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    gsap.to("[data-portrait]", {
      yPercent: 22,
      rotate: 3,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
    });

    gsap.from(".manifesto__title", {
      y: 100,
      opacity: 0,
      duration: 1,
      scrollTrigger: { trigger: ".manifesto", start: "top 70%", toggleActions: "play none none reverse" },
    });
    gsap.from(".manifesto__copy > *", {
      y: 40,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      scrollTrigger: { trigger: ".manifesto__copy", start: "top 75%", toggleActions: "play none none reverse" },
    });

    const marsTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".project--mars",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });
    marsTimeline
      .fromTo(".mars-orbit__ring--one", { rotate: 0, scale: 0.7 }, { rotate: 95, scale: 1.05 }, 0)
      .fromTo(".mars-orbit__ring--two", { rotate: 0, scale: 1.2 }, { rotate: -140, scale: 0.86 }, 0)
      .fromTo(".mars-orbit__planet", { rotate: -8, scale: 0.7 }, { rotate: 18, scale: 1.15 }, 0)
      .fromTo(
        ".rover-shot--curiosity",
        { xPercent: -10, yPercent: 8, scale: 1.08, opacity: 1 },
        { xPercent: 0, yPercent: 0, scale: 1, opacity: 0.74, duration: 0.8 },
        0.28,
      )
      .fromTo(
        ".rover-shot--perseverance",
        { xPercent: 10, yPercent: -6, scale: 1.08, opacity: 1 },
        { xPercent: 0, yPercent: 0, scale: 1, opacity: 0.78, duration: 0.8 },
        0.34,
      )
      .fromTo(".segmentation", { xPercent: -35, yPercent: 30, opacity: 0 }, { xPercent: 0, yPercent: 0, opacity: 1 }, 0.4)
      .fromTo(".segment", { opacity: 0 }, { opacity: 0.62, stagger: 0.1 }, 0.48)
      .fromTo(".project--mars .project__panel > *", { y: 45, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04 }, 0.42);

    document.querySelectorAll<HTMLElement>("[data-count]").forEach((element) => {
      const target = Number(element.dataset.count);
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 85%", once: true },
        onUpdate: () => {
          element.textContent = target < 1 ? state.value.toFixed(3) : Math.round(state.value).toString();
        },
      });
    });

    gsap.to(".chart-row i", {
      width: (_index, element) => getComputedStyle(element).getPropertyValue("--value"),
      duration: 1.35,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: ".nutrition__chart", start: "top 75%", once: true },
    });
    gsap.from(".nutrition__score span", {
      yPercent: 70,
      opacity: 0,
      stagger: 0.08,
      duration: 0.7,
      scrollTrigger: { trigger: ".nutrition__score", start: "top 80%", once: true },
    });

    gsap.from(".language__title, .language__copy", {
      y: 70,
      opacity: 0,
      stagger: 0.18,
      duration: 1,
      scrollTrigger: { trigger: ".project--language", start: "top 62%", toggleActions: "play none none reverse" },
    });
    gsap.to(".floating-words span", {
      y: (index) => (index % 2 === 0 ? -80 : 80),
      x: (index) => (index % 3 === 0 ? 45 : -30),
      ease: "none",
      scrollTrigger: { trigger: ".project--language", start: "top bottom", end: "bottom top", scrub: 1.2 },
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

      gsap.set(routingContent, { autoAlpha: 0, y: 45 });
      const routingTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".project--routing",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      routingTimeline
        .from(".routing__sorter-title > *", { y: 40, opacity: 0, stagger: 0.12, duration: 0.55 })
        .from(".letterbox", { y: 85, opacity: 0, stagger: 0.1, duration: 0.55 }, 0.15)
        .fromTo(postLetter, { x: -80, y: -35, rotate: -18, opacity: 0 }, { x: 0, y: 0, rotate: -7, opacity: 1, duration: 0.55 }, 0.28)
        .to(postLetter, {
          x: () => getLetterDelta().x,
          y: () => getLetterDelta().y,
          rotate: 4,
          scale: 0.82,
          duration: 1.25,
          ease: "power2.inOut",
        })
        .to(".letterbox--billing", {
          scale: 1.045,
          boxShadow: "0 0 50px rgba(249, 248, 113, .55)",
          duration: 0.25,
          yoyo: true,
          repeat: 1,
        })
        .to(postLetter, { scale: 0.15, opacity: 0, duration: 0.35 }, "<")
        .to(".routing__sorter", { autoAlpha: 0, y: -45, duration: 0.5 })
        .to(routingContent, { autoAlpha: 1, y: 0, duration: 0.65 }, "<0.16")
        .from(".routing__intro > *:not(.section-label)", { y: 34, opacity: 0, stagger: 0.08, duration: 0.45 }, "<0.05")
        .from(".routing__machine", { y: 70, rotate: 2, opacity: 0, duration: 0.6 }, "<0.16")
        .from(".routing__mail > *", { x: -25, opacity: 0, stagger: 0.06, duration: 0.3 }, "<0.12")
        .from(".routing__departments span", { x: 24, opacity: 0, stagger: 0.07, duration: 0.3 }, "<0.1")
        .fromTo(
          ".routing__departments .is-routed",
          { scale: 1 },
          { scale: 1.05, boxShadow: "0 0 42px rgba(249, 248, 113, .55)", duration: 0.3, yoyo: true, repeat: 1 },
        );
    }

    const rlCurves = gsap.utils.toArray<SVGPathElement>("[data-rl-curve]");
    rlCurves.forEach((curve) => {
      const length = curve.getTotalLength();
      gsap.set(curve, { strokeDasharray: length, strokeDashoffset: length });
    });
    gsap.to(rlCurves, {
      strokeDashoffset: 0,
      duration: 1.8,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: { trigger: ".rl__graph", start: "top 78%", once: true },
    });

    gsap.from(".rl__algorithms article, .rl__algorithms .project__link", {
      y: 45,
      opacity: 0,
      stagger: 0.12,
      duration: 0.65,
      scrollTrigger: { trigger: ".rl__algorithms", start: "top 82%", once: true },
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
        duration: 1.1,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ".rl__arena", start: "top 80%", once: true },
      });
      gsap.from(".rl__tracking, .rl__coordinates", {
        opacity: 0,
        stagger: 0.18,
        duration: 0.5,
        scrollTrigger: { trigger: ".rl__arena", start: "top 72%", once: true },
      });
    }

    gsap.from(".archive__list > a", {
      xPercent: -8,
      opacity: 0,
      stagger: 0.14,
      duration: 0.8,
      scrollTrigger: { trigger: ".archive__list", start: "top 80%", once: true },
    });

    gsap.from(".contact h2 span, .contact h2", {
      y: 80,
      opacity: 0,
      duration: 1,
      scrollTrigger: { trigger: ".contact h2", start: "top 85%", toggleActions: "play none none reverse" },
    });
  });

  let lastScroll = 0;
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const onScroll = () => {
    const current = window.scrollY;
    nav?.classList.toggle("is-hidden", current > lastScroll && current > 180);
    lastScroll = current;
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", onScroll);
    context.revert();
    gsap.ticker.remove(ticker);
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
