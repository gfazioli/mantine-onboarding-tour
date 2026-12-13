import { useCallback, useEffect, useRef, useState } from 'react';
import type { OnboardingTourBeaconPosition } from '../../OnboardingTourBeacons/get-beacon-position';
import {
  OnboardingTourFocusRevealProps,
  ResponsiveProp,
} from '../../OnboardingTourFocusReveal/OnboardingTourFocusReveal';
import type { OnboardingTourStepTarget } from '../use-step-target/use-step-target';

export type OnboardingTourStep<T extends Record<string, unknown> = Record<string, unknown>> = {
  /** Unique id of the tour. Will be use for the data-onboarding-tour-id attribute */
  id: string;

  /** Header of the tour. You can also pass a React component here */
  header?: React.ReactNode | ((tourController: OnboardingTourController<T>) => React.ReactNode);

  /** Title of the tour. You can also pass a React component here */
  title?: React.ReactNode | ((tourController: OnboardingTourController<T>) => React.ReactNode);

  /** Custom Content of the tour. You can also pass a React component here */
  content?: React.ReactNode | ((tourController: OnboardingTourController<T>) => React.ReactNode);

  /** Footer of the tour. You can also pass a React component here */
  footer?: React.ReactNode | ((tourController: OnboardingTourController<T>) => React.ReactNode);

  /** Props passed to FocusReveal */
  focusRevealProps?:
    | OnboardingTourFocusRevealProps
    | ((tourController: OnboardingTourController<T>) => OnboardingTourFocusRevealProps);

  /** Padding around the cutout highlight area for this step. Overrides tour-level `cutoutPadding`. */
  cutoutPadding?: number;

  /** Border radius of the cutout highlight area for this step. Overrides tour-level `cutoutRadius`. */
  cutoutRadius?: number;

  /** The element this step highlights, anywhere in the page: a CSS selector or a ref. Takes precedence over the `id` match. A selector that is not in the page yet is waited for (see `targetTimeout`) */
  target?: OnboardingTourStepTarget;

  /** Milliseconds to wait for this step's `target`. Overrides the tour-level `targetTimeout` */
  targetTimeout?: number;

  /** What this step does when its `target` never appears. Overrides the tour-level `targetFallback` */
  targetFallback?: 'center' | 'skip';

  /** In `mode="beacon"`, whether this step gets a beacon. @default true */
  withBeacon?: boolean;

  /** In `mode="beacon"`, where this step's beacon sits on its target. Overrides the tour-level `beaconPosition` */
  beaconPosition?: ResponsiveProp<OnboardingTourBeaconPosition>;

  /** In `mode="beacon"`, how far this step's beacon moves toward its target's centre, in pixels. Overrides the tour-level `beaconOffset` */
  beaconOffset?: ResponsiveProp<number>;

  /** Called when this step opens, before its target is looked for: a good place to open a menu or load what the step shows */
  onStepOpen?: () => void;

  /** Called when this step closes: the tour moved to another step or ended */
  onStepClose?: () => void;
} & T;

/** Options for useOnboardingTour() hook */
export type OnboardingTourOptions<T extends Record<string, unknown> = Record<string, unknown>> = {
  /** Loop the tour */
  loop?: boolean;

  /** Triggered when the tour starts */
  onOnboardingTourStart?: () => void;

  /** Triggered when the tour ends (always called, whether completed or skipped) */
  onOnboardingTourEnd?: () => void;

  /** Triggered when the tour is completed (user finishes the last step) */
  onOnboardingTourComplete?: () => void;

  /** Triggered when the tour is skipped (user clicks Skip) */
  onOnboardingTourSkip?: () => void;

  /** Triggered when the active step changes */
  onOnboardingTourChange?: (tourStep: OnboardingTourStep<T>) => void;
};

/** Step state options of `OnboardingTour`, kept apart from `OnboardingTourOptions` so they never reach the popover content */
export type OnboardingTourStepStateOptions = {
  /** Whether the tour is shown (the `started` prop): a hidden tour has no open step */
  active?: boolean;

  /** Controlled current step, zero-based. Out-of-range values are clamped to the first or last step */
  step?: number;

  /** Step the tour starts from when `step` is not set. @default 0 */
  defaultStep?: number;

  /** Called with the step the tour moves to (next, previous, a stepper click or the controller). Not called when the tour starts or ends */
  onStepChange?: (step: number) => void;

  /** Called with the index of each step that opens */
  onStepOpen?: (step: number) => void;

  /** Called with the index of each step that closes, before the next one opens, and when the tour ends */
  onStepClose?: (step: number) => void;
};

export type OnboardingTourController<T extends Record<string, unknown> = Record<string, unknown>> =
  Readonly<{
    /** List of tour steps */
    tour: OnboardingTourStep<T>[];

    /** Current step */
    currentStep: OnboardingTourStep<T> | undefined;

    /** Current step index of the tour. Zero-based index */
    currentStepIndex: number | undefined;

    /** ID of the selected tour */
    selectedStepId: string | undefined;

    /** Set the current index */
    setCurrentStepIndex: (index: number) => void;

    /** Start the tour */
    startTour: () => void;

    /** End the tour programmatically */
    endTour: () => void;

    /** Skip the tour (user dismissed) */
    skipTour: () => void;

    /** Go to the next tour */
    nextStep: () => void;

    /** Go to the previous tour */
    prevStep: () => void;

    /** Options of the tour */
    options: OnboardingTourOptions<T>;
  }>;

/**
 * This hook is used to manage onboarding tours
 * You can use this hook to start, go to the next or previous tour
 *
 * The step the tour shows lags the requested one by one commit on every change: in between, no
 * step is selected (`selectedStepId` is `undefined`), so the open popover closes before the next
 * one opens. That holds for a controlled `step` as well as for the controller.
 *
 * @param tour The list of tours
 * @param options The options of the tour
 * @returns
 */
export function useOnboardingTour<T extends Record<string, unknown> = Record<string, unknown>>(
  tour: OnboardingTourStep<T>[],
  options?: OnboardingTourOptions<T> & OnboardingTourStepStateOptions
) {
  const defaultOptions = {
    loop: false,
  };

  const mergedOptions = { ...defaultOptions, ...options };

  const {
    loop,
    active = true,
    step,
    defaultStep,
    onOnboardingTourStart,
    onOnboardingTourEnd,
    onOnboardingTourComplete,
    onOnboardingTourSkip,
    onOnboardingTourChange,
    onStepChange,
  } = mergedOptions;

  const clampStep = (index: number | undefined) => {
    const value = Number.isFinite(index) ? Math.trunc(index as number) : 0;
    return Math.min(Math.max(0, value), Math.max(0, tour.length - 1));
  };

  const controlled = step !== undefined;
  const [uncontrolledStep, setUncontrolledStep] = useState<number>(defaultStep ?? 0);
  // The step the tour should show
  const requestedStepIndex = clampStep(controlled ? step : uncontrolledStep);

  const [opened, setOpened] = useState(false);
  // The step the tour shows: it catches up with the requested one in an effect
  const [shownStepIndex, setShownStepIndex] = useState<number>();

  const isOpen = opened && tour.length > 0;
  const isTransitioning = isOpen && shownStepIndex !== requestedStepIndex;
  const currentStepIndex = isOpen ? shownStepIndex : undefined;

  // Phase 2 of a step change: after the "no selection" render is committed (all popovers
  // closed), show the requested step so its popover opens.
  useEffect(() => {
    if (isTransitioning) {
      setShownStepIndex(requestedStepIndex);
      onOnboardingTourChange?.(tour[requestedStepIndex]);
    }
  }, [isTransitioning, requestedStepIndex, tour, onOnboardingTourChange]);

  // Step open / close callbacks, read through a ref so a parent that re-creates them on every
  // render does not fire them again.
  const callbacksRef = useRef({ tour, options: mergedOptions });
  callbacksRef.current = { tour, options: mergedOptions };
  const openStepIndex =
    active && isOpen && !isTransitioning && shownStepIndex !== undefined ? shownStepIndex : null;
  const reportedStepRef = useRef<number | null>(null);
  /** Report the open step closed, once */
  const reportStepClose = useCallback(() => {
    const previous = reportedStepRef.current;
    if (previous === null) {
      return;
    }
    reportedStepRef.current = null;
    const { tour: steps, options: latest } = callbacksRef.current;
    latest.onStepClose?.(previous);
    steps[previous]?.onStepClose?.();
  }, []);
  useEffect(() => {
    if (reportedStepRef.current === openStepIndex) {
      return;
    }
    reportStepClose();
    if (openStepIndex !== null) {
      reportedStepRef.current = openStepIndex;
      const { tour: steps, options: latest } = callbacksRef.current;
      latest.onStepOpen?.(openStepIndex);
      steps[openStepIndex]?.onStepOpen?.();
    }
  }, [openStepIndex, reportStepClose]);
  // A tour stopped from outside (`active` turned false) starts clean: the step it showed must not
  // open again, for a moment, when it restarts
  useEffect(() => {
    if (!active) {
      setOpened(false);
    }
  }, [active]);
  // A tour unmounted with a step open (a route change) still closes it. Nothing is open on the
  // first commit, so StrictMode's rehearsal unmount reports nothing.
  useEffect(() => reportStepClose, [reportStepClose]);

  /** Ask for another step: the parent decides when `step` is controlled */
  const requestStep = (index: number) => {
    const next = clampStep(index);
    if (!controlled) {
      setUncontrolledStep(next);
    }
    onStepChange?.(next);
  };

  /** Open the tour on a step, with no transition */
  const open = (index: number) => {
    if (!controlled) {
      setUncontrolledStep(index);
    }
    setShownStepIndex(index);
    setOpened(true);
  };

  /**
   * Close the tour; an uncontrolled tour starts from `defaultStep` again next time. The open step
   * is reported closed at once: before the tour's end callbacks, one of which may unmount it.
   */
  const close = () => {
    reportStepClose();
    setOpened(false);
    if (!controlled) {
      setUncontrolledStep(clampStep(defaultStep ?? 0));
    }
  };

  /** Start the tour */
  const startTour = () => {
    if (tour.length === 0) {
      return;
    }
    const index = clampStep(controlled ? step : (defaultStep ?? 0));
    open(index);
    onOnboardingTourStart?.();
    onOnboardingTourChange?.(tour[index]);
  };

  /** Go to the next tour */
  const nextStep = () => {
    if (!isOpen) {
      return;
    }

    if (requestedStepIndex < tour.length - 1) {
      requestStep(requestedStepIndex + 1);
    } else if (loop) {
      requestStep(0);
    } else {
      close();
      onOnboardingTourComplete?.();
      onOnboardingTourEnd?.();
    }
  };

  /** Go to the previous tour */
  const prevStep = () => {
    if (!isOpen) {
      return;
    }

    if (requestedStepIndex > 0) {
      requestStep(requestedStepIndex - 1);
    } else if (loop) {
      requestStep(tour.length - 1);
    } else {
      close();
      onOnboardingTourEnd?.();
    }
  };

  /** End the tour programmatically */
  const endTour = () => {
    close();
    onOnboardingTourEnd?.();
  };

  /** Skip the tour (user dismissed via Skip button) */
  const skipTour = () => {
    close();
    onOnboardingTourSkip?.();
    onOnboardingTourEnd?.();
  };

  /** Set current step index (used by stepper clicks); with no step open, it opens the tour there */
  const setCurrentStepIndex = (index: number) => {
    if (tour.length === 0) {
      return;
    }
    if (!isOpen) {
      // A controlled tour opens on its `step`, and moves when the parent applies the request
      open(controlled ? requestedStepIndex : clampStep(index));
    }
    requestStep(index);
  };

  return {
    /** Close the open step without the tour's end callbacks: `mode="beacon"` goes back to its beacons */
    closeStep: close,
    tour,
    currentStep: currentStepIndex !== undefined ? tour[currentStepIndex] : undefined,
    currentStepIndex,
    selectedStepId:
      isTransitioning || currentStepIndex === undefined ? undefined : tour[currentStepIndex]?.id,
    setCurrentStepIndex,
    startTour,
    endTour,
    skipTour,
    nextStep,
    prevStep,
    options: mergedOptions,
  } as const;
}
