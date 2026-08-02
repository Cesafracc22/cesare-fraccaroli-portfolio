# Webflow handoff

This prototype uses semantic HTML, reusable classes, GSAP ScrollTrigger, and Lenis. It is intentionally framework-free so each scene can be rebuilt in Webflow Designer without changing the interaction model.

## Page structure

Create these top-level sections in order:

1. `hero`
2. `manifesto`
3. `project project--mars`
4. `project project--nutrition`
5. `project project--language`
6. `project project--routing`
7. `project project--rl`
8. `contact`

The Mars section is `250vh`; its `project__sticky` child is sticky at the top and fills the viewport. Other chapters use regular document flow.

## Styles

- Copy the variables and class rules from `src/styles.css` into Webflow global styles or an approved custom-code stylesheet.
- Recreate the same class names in Designer so the animation selectors remain portable.
- Host the fonts through Webflow or replace the Google Fonts import with project fonts.
- Upload all files from `images/` to Webflow Assets and update asset URLs.

## Scripts

Load GSAP, ScrollTrigger, and Lenis before the closing body tag. Port the timelines from `src/animations/scrollytelling.ts` after the markup exists.

Canvas scenes in `src/visuals/fields.ts` are optional enhancements. They can be pasted into page-level custom code after adding canvases with `data-neural-field` and `data-cluster-field`.

## Accessibility requirements

- Keep the skip link, section headings, image alternative text, and visible keyboard focus.
- Keep the `prefers-reduced-motion` branch; the portfolio must remain fully legible without animation.
- Do not turn project links into non-semantic click targets.
- Preserve the “collaborative fork” labels on RL Bench and LLM Email Routing.

## Asset and content provenance

The portrait in `images/` is supplied by Cesare Fraccaroli. Project claims and repository links are tracked in `src/content/projects.ts`; verify that file against the repository READMEs before publishing future updates.
