import { useWindowEvent } from '@mantine/hooks';

const TABBABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'audio[controls]',
  'video[controls]',
  'summary',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]',
].join(', ');

/** Elements Tab can reach inside `root` (the root included), in document order. No layout is read. */
export function getTabbables(root: HTMLElement): HTMLElement[] {
  const candidates = [root, ...Array.from(root.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR))];
  return candidates.filter(
    (el) =>
      el.matches(TABBABLE_SELECTOR) &&
      !el.matches(':disabled') &&
      el.tabIndex >= 0 &&
      !el.closest('[hidden], [inert], [aria-hidden="true"]') &&
      el.style.visibility !== 'hidden' &&
      el.style.display !== 'none'
  );
}

interface UseStepFocusTrapInput {
  /** Whether the trap is on */
  active: boolean;

  /** Returns the open step dialog, or `null` */
  getDialog: () => HTMLElement | null;

  /** Returns the highlighted element when the user may interact with it, or `null` */
  getTarget: () => HTMLElement | null;
}

/**
 * Keeps Tab and Shift+Tab inside the open step: the dialog's controls, then the highlighted
 * element's when it stays interactive, round and round. The step popover is portalled to the end
 * of the document, so the browser's own order would leave it for the page behind the overlay.
 */
export function useStepFocusTrap({ active, getDialog, getTarget }: UseStepFocusTrapInput) {
  useWindowEvent('keydown', (event) => {
    if (!active || event.key !== 'Tab' || event.defaultPrevented || event.altKey) {
      return;
    }
    const dialog = getDialog();
    if (!dialog) {
      return;
    }
    const target = getTarget();
    const focused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    // Another modal (a Modal opened from a step) keeps its own trap
    const modal = focused?.closest('[aria-modal="true"]');
    if (modal && !dialog.contains(modal)) {
      return;
    }

    const tabbables = [
      ...getTabbables(dialog).filter((el) => el !== dialog),
      ...(target ? getTabbables(target) : []),
    ];

    event.preventDefault();

    if (tabbables.length === 0) {
      dialog.focus({ preventScroll: true });
      return;
    }

    const backward = event.shiftKey;
    const index = focused ? tabbables.indexOf(focused) : -1;
    let next: HTMLElement;

    if (index !== -1) {
      next = tabbables[(index + (backward ? -1 : 1) + tabbables.length) % tabbables.length];
    } else if (focused && (dialog.contains(focused) || target?.contains(focused))) {
      // The focus is on something Tab does not reach (the dialog itself, a `tabindex="-1"`
      // element): move on from where it is in document order
      const following = (el: HTMLElement) =>
        !!(focused.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
      const root = dialog.contains(focused) ? dialog : target!;
      const inSameRoot = tabbables.filter((el) => root.contains(el));
      const count = tabbables.length;
      if (inSameRoot.length === 0) {
        next = backward ? tabbables[count - 1] : tabbables[0];
      } else if (backward) {
        next =
          [...inSameRoot].reverse().find((el) => !following(el)) ??
          tabbables[(tabbables.indexOf(inSameRoot[0]) - 1 + count) % count];
      } else {
        next =
          inSameRoot.find(following) ??
          tabbables[(tabbables.indexOf(inSameRoot[inSameRoot.length - 1]) + 1) % count];
      }
    } else {
      // The focus is outside the step: bring it back
      next = backward ? tabbables[tabbables.length - 1] : tabbables[0];
    }

    // A control hidden by an ancestor (an inactive tab panel, a collapsed section) refuses the
    // focus, which no inline style tells: move on to the next one in the same direction
    const start = tabbables.indexOf(next);
    const count = tabbables.length;
    for (let step = 0; step < count; step += 1) {
      const candidate = tabbables[(start + (backward ? -step : step) + count * count) % count];
      candidate.focus();
      if (document.activeElement === candidate) {
        return;
      }
    }
    dialog.focus({ preventScroll: true });
  });
}
