import "./styles.css";
import { initPointerEffects, initScrollytelling } from "./animations/scrollytelling";
import { initVisualFields } from "./visuals/fields";

const cleanups = [
  initVisualFields(),
  initScrollytelling(),
  initPointerEffects(),
];

window.addEventListener(
  "pagehide",
  () => {
    cleanups.forEach((cleanup) => cleanup());
  },
  { once: true },
);
