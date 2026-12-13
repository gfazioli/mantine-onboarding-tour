/** Where a beacon sits on its target, in Mantine `Indicator`'s vocabulary */
export type OnboardingTourBeaconPosition =
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'middle-start'
  | 'middle-end'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end';

/** A target narrower or shorter than this gets its beacon outside, on the corner */
const SMALL_TARGET = 24;
/** Distance kept from the viewport edges */
const VIEWPORT_PADDING = 4;
/** 1 − 1/√2: the point of a rounded corner's arc at 45° */
const ARC_INSET = 1 - Math.SQRT1_2;

/** Reads a corner radius (`8px`, `50%`, `8px 4px`) as pixels of a box `width` wide */
function parseRadius(value: string, width: number) {
  const first = value.trim().split(/\s+/)[0] ?? '0';
  const number = parseFloat(first);
  if (!Number.isFinite(number)) {
    return 0;
  }
  return first.endsWith('%') ? (number / 100) * width : number;
}

interface BeaconPositionInput {
  rect: { left: number; top: number; width: number; height: number };
  position: OnboardingTourBeaconPosition;
  offset: number;
  size: number;
  rtl: boolean;
  /** The target's computed style, for its corner radius */
  style: Pick<
    CSSStyleDeclaration,
    | 'borderTopLeftRadius'
    | 'borderTopRightRadius'
    | 'borderBottomLeftRadius'
    | 'borderBottomRightRadius'
  >;
  viewport: { width: number; height: number };
  /** The part of the viewport the target's scrollable ancestors leave visible; the viewport if omitted */
  clip?: { left: number; top: number; right: number; bottom: number };
}

/**
 * The centre of a beacon, in viewport pixels: on the target's border at `position`, on the arc of
 * a rounded corner, outside a small target; moved toward the target's centre by `offset`, and
 * kept inside the viewport. `visible` is `false` when the target is out of the viewport, or
 * scrolled out of a scrollable ancestor (`clip`).
 */
export function getBeaconPosition({
  rect,
  position,
  offset,
  size,
  rtl,
  style,
  viewport,
  clip = { left: 0, top: 0, right: viewport.width, bottom: viewport.height },
}: BeaconPositionInput) {
  const [vertical, horizontal] = position.split('-') as [
    'top' | 'middle' | 'bottom',
    'start' | 'center' | 'end',
  ];
  const physical =
    horizontal === 'center' ? 'center' : (horizontal === 'start') !== rtl ? 'left' : 'right';

  const centreX = rect.left + rect.width / 2;
  const centreY = rect.top + rect.height / 2;
  const anchorX =
    physical === 'left' ? rect.left : physical === 'right' ? rect.left + rect.width : centreX;
  const anchorY =
    vertical === 'top' ? rect.top : vertical === 'bottom' ? rect.top + rect.height : centreY;

  let inset = 0;
  if (Math.min(rect.width, rect.height) < SMALL_TARGET) {
    inset = -size / 2;
  } else if (vertical !== 'middle' && physical !== 'center') {
    const corner = {
      'top-left': style.borderTopLeftRadius,
      'top-right': style.borderTopRightRadius,
      'bottom-left': style.borderBottomLeftRadius,
      'bottom-right': style.borderBottomRightRadius,
    }[`${vertical}-${physical}` as const];
    const radius = Math.min(
      parseRadius(corner || '0', rect.width),
      rect.width / 2,
      rect.height / 2
    );
    inset = ARC_INSET * radius;
  }

  const move = inset + offset;
  let x = anchorX + Math.sign(centreX - anchorX) * move;
  let y = anchorY + Math.sign(centreY - anchorY) * move;

  // Inside what the scrollable ancestors leave visible (the viewport at most): a target cut by a
  // container's edge keeps its beacon on its visible part, not over the header beside it
  const half = size / 2 + VIEWPORT_PADDING;
  x = Math.min(Math.max(x, clip.left + half), Math.max(clip.left + half, clip.right - half));
  y = Math.min(Math.max(y, clip.top + half), Math.max(clip.top + half, clip.bottom - half));

  const visible =
    rect.width > 0 &&
    rect.height > 0 &&
    rect.left < clip.right &&
    rect.top < clip.bottom &&
    rect.left + rect.width > clip.left &&
    rect.top + rect.height > clip.top;

  return { x, y, visible };
}
