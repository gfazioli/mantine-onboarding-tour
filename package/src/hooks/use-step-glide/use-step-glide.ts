import { useEffect, useRef, useState } from 'react';

/** A painted cutout: its centre, size (padding included) and radius (already clamped), in viewport pixels */
export interface GlideRect {
  cx: number;
  cy: number;
  w: number;
  h: number;
  r: number;
}

/** Solves a CSS `cubic-bezier()` timing function for `x` in 0..1 */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  return (x: number) => {
    if (x <= 0) {
      return 0;
    }
    if (x >= 1) {
      return 1;
    }
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const error = ((ax * t + bx) * t + cx) * t - x;
      const slope = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(error) < 1e-6 || slope === 0) {
        break;
      }
      t -= error / slope;
    }
    return ((ay * t + by) * t + cy) * t;
  };
}

/** The glide's easing, the same curve as core Tour's step transition */
const glideEasing = cubicBezier(0.16, 1, 0.3, 1);

/** The padded rect of an element, its radius clamped as the cutout path clamps it */
export function toGlideRect(
  rect: { x: number; y: number; width: number; height: number },
  padding: number,
  radius: number
): GlideRect {
  const w = rect.width + padding * 2;
  const h = rect.height + padding * 2;
  return {
    cx: rect.x + rect.width / 2,
    cy: rect.y + rect.height / 2,
    w,
    h,
    r: Math.max(0, Math.min(radius, w / 2, h / 2)),
  };
}

/** A rect closed on its own centre: the hole of a step that has none */
const closed = (rect: GlideRect): GlideRect => ({ cx: rect.cx, cy: rect.cy, w: 0, h: 0, r: 0 });

/** A rect whose every field is `fn` of that field's name */
const mapRect = (fn: (key: keyof GlideRect) => number): GlideRect => ({
  cx: fn('cx'),
  cy: fn('cy'),
  w: fn('w'),
  h: fn('h'),
  r: fn('r'),
});

interface Point {
  x: number;
  y: number;
}

const centreOf = (el: HTMLElement): Point => {
  const rect = el.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};

/** The centered step is placed by CSS with `translate: -50% -50%`: the offset is added to it */
const writeTranslate = (el: HTMLElement, x: number, y: number) => {
  const centered = el.hasAttribute('data-onboarding-tour-centered');
  if (x === 0 && y === 0) {
    el.style.translate = '';
  } else {
    el.style.translate = centered ? `calc(-50% + ${x}px) calc(-50% + ${y}px)` : `${x}px ${y}px`;
  }
};

interface UseStepGlideInput {
  /** Milliseconds; 0 turns the glide off (the default, and always with reduced motion) */
  duration: number;

  /** A step of the tour is open or between two steps */
  active: boolean;

  /** The open step's id, `undefined` between two steps */
  stepId: string | undefined;

  /** The open step's element, even when it is off-screen; `null` for a step shown in the middle */
  resolveTarget: () => HTMLElement | null;

  /** Whether the open step has an element, found or still awaited: `false` for a step shown in the middle */
  expectsTarget: () => boolean;

  /** The open step's cutout padding and radius */
  padding: number;
  radius: number;

  /** The open step's dialog: its popover dropdown or the centered container */
  getDialog: () => HTMLElement | null;

  /** Writes a cutout on the overlay, `null` for none */
  paint: (rect: GlideRect | null) => void;

  /** The cutout painted now */
  paintedRef: React.RefObject<GlideRect | null>;
}

/**
 * The step transition: on a step change the cutout and the step popover travel from where they
 * were painted to the new step. Each frame paints the live rect of the new target plus an offset
 * that decays to zero (`live + offset × (1 − ease(t))`), so the scroll that brings a far target
 * into view and the glide run together and the cutout never chases a moving rect. The popover
 * travels the same way through `translate`. Nothing runs at rest, nor with a duration of 0.
 *
 * @returns `true` from the moment a step change starts until the glide ends: the tour holds the
 * popover's own open/close transition and the focus effects meanwhile.
 */
export function useStepGlide({
  duration,
  active,
  stepId,
  resolveTarget,
  expectsTarget,
  padding,
  radius,
  getDialog,
  paint,
  paintedRef,
}: UseStepGlideInput) {
  const [gliding, setGliding] = useState(false);

  // What was painted when the step change started: read while rendering the "between two steps"
  // pass, before React removes the old popover from the page
  const lastStepIdRef = useRef<string | undefined>(undefined);
  const fromRef = useRef<{
    source: string;
    cutout: GlideRect | null;
    popover: Point | null;
  } | null>(null);

  const enabled = duration > 0 && active;
  const betweenSteps = enabled && stepId === undefined && lastStepIdRef.current !== undefined;
  if (betweenSteps && fromRef.current?.source !== lastStepIdRef.current) {
    const dialog = getDialog();
    fromRef.current = {
      source: lastStepIdRef.current!,
      cutout: paintedRef.current,
      popover: dialog ? centreOf(dialog) : null,
    };
  }
  if (!active) {
    fromRef.current = null;
  }

  // Latest inputs for the frame loop
  const inputRef = useRef({
    resolveTarget,
    expectsTarget,
    padding,
    radius,
    getDialog,
    paint,
    duration,
  });
  // Written on commit, before the effect below starts a glide: a render React throws away (one
  // that suspends) cannot change a running glide
  useEffect(() => {
    inputRef.current = {
      resolveTarget,
      expectsTarget,
      padding,
      radius,
      getDialog,
      paint,
      duration,
    };
  });

  useEffect(() => {
    if (stepId !== undefined) {
      lastStepIdRef.current = stepId;
    } else if (!active) {
      lastStepIdRef.current = undefined;
    }

    const from = fromRef.current;
    if (!enabled || stepId === undefined || !from || from.source === stepId) {
      return undefined;
    }
    fromRef.current = null;
    setGliding(true);

    const start = performance.now();
    let frame = 0;
    // The offsets are fixed once both ends are known: from the first frame for the cutout, and
    // for the popover from the frame its new dropdown is in the page
    let cutoutOffset: GlideRect | null = null;
    let offsetTowardsLive = false;
    let painted: GlideRect | null = from.cutout;
    let popoverOffset: Point | null = null;
    let dialog: HTMLElement | null = null;
    // Looked up again only once it leaves the page (a target that remounts, one found late)
    let element: HTMLElement | null = null;

    const tick = () => {
      const input = inputRef.current;
      const t = Math.min(1, (performance.now() - start) / input.duration);
      const remaining = 1 - glideEasing(t);

      // Cutout
      if (!element?.isConnected) {
        element = input.resolveTarget();
      }
      const live = element
        ? toGlideRect(element.getBoundingClientRect(), input.padding, input.radius)
        : null;
      const origin = painted ?? (live ? closed(live) : null);
      // A step whose element is not found yet keeps the old cutout until it is
      const waiting = !live && input.expectsTarget();
      const to = live ?? (origin && !waiting ? closed(origin) : null);
      if (origin && to) {
        if (!cutoutOffset || offsetTowardsLive !== !!live) {
          offsetTowardsLive = !!live;
          // So that this frame paints where the last one did
          const scale = remaining > 0.02 ? 1 / remaining : 0;
          cutoutOffset = mapRect((key) => (origin[key] - to[key]) * scale);
        }
        const offset = cutoutOffset;
        const next = mapRect((key) => to[key] + offset[key] * remaining);
        painted = next;
        input.paint(next.w > 0 && next.h > 0 ? next : null);
      }

      // Popover
      const currentDialog = input.getDialog();
      if (currentDialog !== dialog) {
        if (dialog) {
          writeTranslate(dialog, 0, 0);
        }
        dialog = currentDialog;
        popoverOffset = null;
        if (dialog && from.popover && remaining > 0.02) {
          writeTranslate(dialog, 0, 0);
          const natural = centreOf(dialog);
          popoverOffset = {
            x: (from.popover.x - natural.x) / remaining,
            y: (from.popover.y - natural.y) / remaining,
          };
        }
      }
      if (dialog && popoverOffset) {
        writeTranslate(dialog, popoverOffset.x * remaining, popoverOffset.y * remaining);
      }

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        if (dialog) {
          writeTranslate(dialog, 0, 0);
        }
        setGliding(false);
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      if (dialog) {
        writeTranslate(dialog, 0, 0);
      }
      setGliding(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepId, active]);

  // The render that shows the new step, before the effect above starts the glide: the outgoing
  // popover closes in this commit, and must not get its own exit transition back
  const starting =
    enabled && stepId !== undefined && !!fromRef.current && fromRef.current.source !== stepId;

  return gliding || betweenSteps || starting;
}
