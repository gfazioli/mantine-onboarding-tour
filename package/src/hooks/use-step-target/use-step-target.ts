import { useEffect, useState } from 'react';

/** A step target outside the tour's children: a CSS selector, or a ref to the element */
export type OnboardingTourStepTarget = string | React.RefObject<HTMLElement | null>;

export function resolveStepTarget(
  target: OnboardingTourStepTarget | undefined
): HTMLElement | null {
  if (!target) {
    return null;
  }
  if (typeof target === 'string') {
    try {
      return document.querySelector<HTMLElement>(target);
    } catch {
      // An invalid selector never matches
      return null;
    }
  }
  return target.current ?? null;
}

interface StepTargetState {
  /** The element, once it is in the page */
  element: HTMLElement | null;

  /** No element after `timeout` milliseconds */
  timedOut: boolean;
}

/**
 * Finds the element of a step's `target`, waiting for it while it is not in the page: the DOM is
 * watched for as long as the step stays open, so an element that mounts late (after a menu opens,
 * a lazy panel loads) is picked up, and one that unmounts is let go. `timedOut` turns true once
 * `timeout` milliseconds have passed without an element.
 *
 * @param target The step's selector or ref; `undefined` when the open step has none
 * @param stepKey Changes with the open step, so a new step starts a new wait
 * @param timeout Milliseconds to wait before `timedOut`
 */
export function useStepTarget(
  target: OnboardingTourStepTarget | undefined,
  stepKey: string | undefined,
  timeout: number
): StepTargetState {
  const [state, setState] = useState<StepTargetState & { key?: string }>({
    element: null,
    timedOut: false,
  });

  useEffect(() => {
    if (!target || stepKey === undefined) {
      setState({ element: null, timedOut: false, key: stepKey });
      return undefined;
    }

    let timedOut = false;
    let timer: number | undefined;

    const update = () => {
      const element = resolveStepTarget(target);
      if (element) {
        window.clearTimeout(timer);
        timer = undefined;
        timedOut = false;
      } else if (timer === undefined && !timedOut && Number.isFinite(timeout)) {
        // Missing, or gone: give it `timeout` milliseconds to (re)appear (`Infinity` waits for ever:
        // `setTimeout` would read it as 0)
        timer = window.setTimeout(() => {
          timedOut = true;
          timer = undefined;
          update();
        }, timeout);
      }
      setState((previous) =>
        previous.key === stepKey && previous.element === element && previous.timedOut === timedOut
          ? previous
          : { element, timedOut, key: stepKey }
      );
    };

    update();

    // One look per frame, however busy the page. Attributes too: a selector such as
    // `#panel[data-state="open"]` starts to match without a node being added.
    let frame = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [target, stepKey, timeout]);

  // Until the effect has run for a new step, what it holds belongs to the previous one
  return state.key === stepKey
    ? { element: state.element, timedOut: state.timedOut }
    : { element: null, timedOut: false };
}
