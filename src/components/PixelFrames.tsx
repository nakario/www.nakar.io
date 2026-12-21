import type { ReactNode } from "react";

interface RectRun {
  x: number;
  y: number;
  w: number;
}

function buildRuns(
  width: number,
  height: number,
  predicate: (x: number, y: number) => boolean,
): RectRun[] {
  const runs: RectRun[] = [];
  for (let y = 0; y < height; y++) {
    let start = -1;
    for (let x = 0; x <= width; x++) {
      const active = x < width && predicate(x, y);
      if (active && start === -1) {
        start = x;
      } else if (!active && start !== -1) {
        runs.push({ x: start, y, w: x - start });
        start = -1;
      }
    }
  }
  return runs;
}

// Speech bubble geometry on a crisp pixel grid (1 unit = 1 pixel block)
const BUBBLE_W = 74;
const BUBBLE_BODY_H = 15;
const BUBBLE_TAIL_H = 5;
const BUBBLE_TAIL_CX = 25;
const BUBBLE_VIEW_W = BUBBLE_W + 2;
const BUBBLE_VIEW_H = BUBBLE_BODY_H + BUBBLE_TAIL_H + 2;

function isBubbleBody(x: number, y: number): boolean {
  if (y < 0 || y >= BUBBLE_BODY_H || x < 0 || x >= BUBBLE_W) return false;
  if (y === 0 || y === BUBBLE_BODY_H - 1) return x >= 2 && x <= BUBBLE_W - 3;
  if (y === 1 || y === BUBBLE_BODY_H - 2) return x >= 1 && x <= BUBBLE_W - 2;
  return true;
}

function isBubbleTail(x: number, y: number): boolean {
  const dy = y - BUBBLE_BODY_H;
  if (dy < 0 || dy >= BUBBLE_TAIL_H) return false;
  const half = BUBBLE_TAIL_H - 1 - dy;
  return x >= BUBBLE_TAIL_CX - half && x <= BUBBLE_TAIL_CX + half;
}

function isBubbleShape(x: number, y: number): boolean {
  return isBubbleBody(x, y) || isBubbleTail(x, y);
}

function isBubbleFill(x: number, y: number): boolean {
  return (
    isBubbleShape(x, y) &&
    isBubbleShape(x - 1, y) &&
    isBubbleShape(x + 1, y) &&
    isBubbleShape(x, y - 1) &&
    isBubbleShape(x, y + 1)
  );
}

function isBubbleShadow(x: number, y: number): boolean {
  return (
    isBubbleShape(x - 1, y - 1) ||
    isBubbleShape(x - 2, y - 1) ||
    isBubbleShape(x - 1, y - 2)
  );
}

const BUBBLE_OUTER_RUNS = buildRuns(
  BUBBLE_VIEW_W,
  BUBBLE_VIEW_H,
  (x, y) => isBubbleShape(x, y) || isBubbleShadow(x, y),
);

const BUBBLE_FILL_RUNS = buildRuns(BUBBLE_VIEW_W, BUBBLE_VIEW_H, isBubbleFill);

export function PixelSpeechBubble({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className} style={{ position: "relative" }}>
      <svg
        viewBox={`0 0 ${BUBBLE_VIEW_W} ${BUBBLE_VIEW_H}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
        }}
      >
        <g fill="#1c2024">
          {BUBBLE_OUTER_RUNS.map((r) => (
            <rect key={`o-${r.y}-${r.x}`} x={r.x} y={r.y} width={r.w} height={1} />
          ))}
        </g>
        <g fill="#f3e21b">
          {BUBBLE_FILL_RUNS.map((r) => (
            <rect key={`f-${r.y}-${r.x}`} x={r.x} y={r.y} width={r.w} height={1} />
          ))}
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${(BUBBLE_W / BUBBLE_VIEW_W) * 100}%`,
          height: `${(BUBBLE_BODY_H / BUBBLE_VIEW_H) * 100}%`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 10%",
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Profile photo frame on a matching bold pixel grid
const FRAME_W = 48;
const FRAME_H = 48;
const FRAME_VIEW_W = FRAME_W + 1;
const FRAME_VIEW_H = FRAME_H + 1;

function isFrameShape(x: number, y: number): boolean {
  if (y < 0 || y >= FRAME_H || x < 0 || x >= FRAME_W) return false;
  if (y === 0 || y === FRAME_H - 1) return x >= 3 && x <= FRAME_W - 4;
  if (y === 1 || y === FRAME_H - 2) return x >= 2 && x <= FRAME_W - 3;
  if (y === 2 || y === FRAME_H - 3) return x >= 1 && x <= FRAME_W - 2;
  return true;
}

function isFrameInner(x: number, y: number): boolean {
  return (
    isFrameShape(x, y) &&
    isFrameShape(x - 1, y) &&
    isFrameShape(x + 1, y) &&
    isFrameShape(x, y - 1) &&
    isFrameShape(x, y + 1)
  );
}

const FRAME_BORDER_RUNS = buildRuns(
  FRAME_VIEW_W,
  FRAME_VIEW_H,
  (x, y) => isFrameShape(x, y) && !isFrameInner(x, y),
);

const FRAME_SHADOW_RUNS = buildRuns(
  FRAME_VIEW_W,
  FRAME_VIEW_H,
  (x, y) => !isFrameShape(x, y) && isFrameShape(x - 1, y - 1),
);

function p(v: number): string {
  return `${((v / FRAME_W) * 100).toFixed(4)}%`;
}

const FRAME_CLIP_POLYGON = [
  `${p(3)} ${p(1)}`,
  `${p(FRAME_W - 3)} ${p(1)}`,
  `${p(FRAME_W - 3)} ${p(2)}`,
  `${p(FRAME_W - 2)} ${p(2)}`,
  `${p(FRAME_W - 2)} ${p(3)}`,
  `${p(FRAME_W - 1)} ${p(3)}`,
  `${p(FRAME_W - 1)} ${p(FRAME_H - 3)}`,
  `${p(FRAME_W - 2)} ${p(FRAME_H - 3)}`,
  `${p(FRAME_W - 2)} ${p(FRAME_H - 2)}`,
  `${p(FRAME_W - 3)} ${p(FRAME_H - 2)}`,
  `${p(FRAME_W - 3)} ${p(FRAME_H - 1)}`,
  `${p(3)} ${p(FRAME_H - 1)}`,
  `${p(3)} ${p(FRAME_H - 2)}`,
  `${p(2)} ${p(FRAME_H - 2)}`,
  `${p(2)} ${p(FRAME_H - 3)}`,
  `${p(1)} ${p(FRAME_H - 3)}`,
  `${p(1)} ${p(3)}`,
  `${p(2)} ${p(3)}`,
  `${p(2)} ${p(2)}`,
  `${p(3)} ${p(2)}`,
].join(", ");

export function PixelPhotoFrame({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        aspectRatio: `${FRAME_VIEW_W} / ${FRAME_VIEW_H}`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${(FRAME_W / FRAME_VIEW_W) * 100}%`,
          height: `${(FRAME_H / FRAME_VIEW_H) * 100}%`,
          backgroundColor: "#edf1f4",
          clipPath: `polygon(${FRAME_CLIP_POLYGON})`,
          WebkitClipPath: `polygon(${FRAME_CLIP_POLYGON})`,
          overflow: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <svg
        viewBox={`0 0 ${FRAME_VIEW_W} ${FRAME_VIEW_H}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
        style={{
          position: "relative",
          zIndex: 1,
          display: "block",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <g fill="rgba(28, 32, 36, 0.22)">
          {FRAME_SHADOW_RUNS.map((r) => (
            <rect key={`s-${r.y}-${r.x}`} x={r.x} y={r.y} width={r.w} height={1} />
          ))}
        </g>
        <g fill="#1c2024">
          {FRAME_BORDER_RUNS.map((r) => (
            <rect key={`b-${r.y}-${r.x}`} x={r.x} y={r.y} width={r.w} height={1} />
          ))}
        </g>
      </svg>
    </div>
  );
}
