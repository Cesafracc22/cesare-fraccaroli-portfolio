type Point = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  group?: number;
};

type CanvasScene = {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  points: Point[];
  frame: number;
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function prepareCanvas(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(bounds.width * ratio));
  canvas.height = Math.max(1, Math.floor(bounds.height * ratio));
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return context;
}

function createPoints(width: number, height: number, count: number, groups = 1): Point[] {
  return Array.from({ length: count }, (_, index) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    radius: Math.random() * 1.8 + 0.7,
    group: index % groups,
  }));
}

function initNeuralField(canvas: HTMLCanvasElement): () => void {
  const context = prepareCanvas(canvas);
  if (!context) return () => undefined;
  const bounds = canvas.getBoundingClientRect();
  const scene: CanvasScene = {
    canvas,
    context,
    points: createPoints(bounds.width, bounds.height, Math.min(60, Math.floor(bounds.width / 24))),
    frame: 0,
  };

  const draw = () => {
    const { width, height } = canvas.getBoundingClientRect();
    context.clearRect(0, 0, width, height);

    scene.points.forEach((point, index) => {
      if (!prefersReducedMotion) {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < 0 || point.x > width) point.vx *= -1;
        if (point.y < 0 || point.y > height) point.vy *= -1;
      }

      for (let otherIndex = index + 1; otherIndex < scene.points.length; otherIndex += 1) {
        const other = scene.points[otherIndex];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);
        if (distance < 115) {
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(45, 226, 230, ${0.19 * (1 - distance / 115)})`;
          context.stroke();
        }
      }

      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fillStyle = index % 7 === 0 ? "rgba(255,42,109,.88)" : "rgba(243,239,255,.46)";
      context.fill();
    });

    if (!prefersReducedMotion) scene.frame = requestAnimationFrame(draw);
  };

  draw();
  const resize = () => {
    prepareCanvas(canvas);
    const resized = canvas.getBoundingClientRect();
    scene.points = createPoints(resized.width, resized.height, Math.min(60, Math.floor(resized.width / 24)));
    if (prefersReducedMotion) draw();
  };
  window.addEventListener("resize", resize);

  return () => {
    cancelAnimationFrame(scene.frame);
    window.removeEventListener("resize", resize);
  };
}

function initClusterField(canvas: HTMLCanvasElement): () => void {
  const context = prepareCanvas(canvas);
  if (!context) return () => undefined;
  const bounds = canvas.getBoundingClientRect();
  const colors = ["#b026ff", "#2de2e6", "#ff2a6d", "#f9f871"];
  const centers = [
    { x: 0.22, y: 0.36 },
    { x: 0.58, y: 0.25 },
    { x: 0.72, y: 0.68 },
    { x: 0.31, y: 0.76 },
  ];
  const points = createPoints(bounds.width, bounds.height, Math.min(150, Math.floor(bounds.width / 9)), colors.length);

  points.forEach((point) => {
    const center = centers[point.group ?? 0];
    point.x = center.x * bounds.width + (Math.random() - 0.5) * bounds.width * 0.24;
    point.y = center.y * bounds.height + (Math.random() - 0.5) * bounds.height * 0.24;
  });

  let frame = 0;
  const draw = () => {
    const size = canvas.getBoundingClientRect();
    context.clearRect(0, 0, size.width, size.height);

    points.forEach((point, index) => {
      const center = centers[point.group ?? 0];
      if (!prefersReducedMotion) {
        const targetX = center.x * size.width;
        const targetY = center.y * size.height;
        point.vx += (targetX - point.x) * 0.00004;
        point.vy += (targetY - point.y) * 0.00004;
        point.vx *= 0.995;
        point.vy *= 0.995;
        point.x += point.vx;
        point.y += point.vy;
      }

      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fillStyle = `${colors[point.group ?? 0]}${index % 5 === 0 ? "cc" : "70"}`;
      context.fill();

      if (index % 6 === 0) {
        const neighbor = points.find(
          (candidate, candidateIndex) =>
            candidateIndex !== index &&
            candidate.group === point.group &&
            Math.hypot(candidate.x - point.x, candidate.y - point.y) < 80,
        );
        if (neighbor) {
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.strokeStyle = `${colors[point.group ?? 0]}25`;
          context.stroke();
        }
      }
    });

    if (!prefersReducedMotion) frame = requestAnimationFrame(draw);
  };

  draw();
  const resize = () => {
    prepareCanvas(canvas);
    if (prefersReducedMotion) draw();
  };
  window.addEventListener("resize", resize);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}

export function initVisualFields(): () => void {
  const cleanups: Array<() => void> = [];
  const neuralCanvas = document.querySelector<HTMLCanvasElement>("[data-neural-field]");
  const clusterCanvas = document.querySelector<HTMLCanvasElement>("[data-cluster-field]");

  if (neuralCanvas) cleanups.push(initNeuralField(neuralCanvas));
  if (clusterCanvas) cleanups.push(initClusterField(clusterCanvas));

  return () => cleanups.forEach((cleanup) => cleanup());
}
