import {
  Box,
  BoxProps,
  Factory,
  factory,
  MantineColor,
  Paper,
  Portal,
  rgba,
  StylesApiProps,
  Transition,
  useDirection,
  useProps,
  useResolvedStylesApi,
  useStyles,
} from '@mantine/core';
import {
  useDidUpdate,
  useIsomorphicEffect,
  useReducedMotion,
  useWindowEvent,
} from '@mantine/hooks';
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { buildCutoutPath, useCutoutRect } from './hooks/use-cutout-rect/use-cutout-rect';
import {
  OnboardingTourController,
  useOnboardingTour,
  type OnboardingTourOptions,
  type OnboardingTourStep,
} from './hooks/use-onboarding-tour/use-onboarding-tour';
import { getTabbables, useStepFocusTrap } from './hooks/use-step-focus-trap/use-step-focus-trap';
import { GlideRect, toGlideRect, useStepGlide } from './hooks/use-step-glide/use-step-glide';
import { resolveStepTarget, useStepTarget } from './hooks/use-step-target/use-step-target';
import { _OnboardingTourProvider } from './OnboardingTour.context';
import { OnboardingTourBeaconPosition } from './OnboardingTourBeacons/get-beacon-position';
import { OnboardingTourBeacons } from './OnboardingTourBeacons/OnboardingTourBeacons';
import { OnboardingTourExternalTarget } from './OnboardingTourExternalTarget/OnboardingTourExternalTarget';
import {
  OnboardingTourFocusReveal,
  OnboardingTourFocusRevealProps,
  ResponsiveProp,
} from './OnboardingTourFocusReveal/OnboardingTourFocusReveal';
import {
  OnboardingTourPopoverContent,
  type OnboardingTourPopoverContentBaseProps,
} from './OnboardingTourPopoverContent';
import { OnboardingTourPopoverContentStylesNames } from './OnboardingTourPopoverContent/OnboardingTourPopoverContent';
import { OnboardingTourTarget } from './OnboardingTourTarget/OnboardingTourTarget';
import classes from './OnboardingTour.module.css';

export type OnboardingTourStylesNames =
  | OnboardingTourPopoverContentStylesNames
  | 'centered'
  | 'beacon'
  | 'beaconPulse';

export interface OnboardingTourBaseProps
  extends OnboardingTourOptions, Omit<OnboardingTourPopoverContentBaseProps, 'tourController'> {
  tour: OnboardingTourStep[];

  /** Controlled started state */
  started: boolean;

  /** `guided` runs the steps in order. `beacon` puts a pulsing beacon on every step's target and opens a step when its beacon is clicked, in any order; closing the step brings the beacons back. @default 'guided' */
  mode?: 'guided' | 'beacon';

  /** In `mode="beacon"`, where the beacons sit on their targets. Accepts a responsive object. @default 'top-end' */
  beaconPosition?: ResponsiveProp<OnboardingTourBeaconPosition>;

  /** In `mode="beacon"`, how far the beacons move toward their targets' centre, in pixels; negative values move them out. Accepts a responsive object. @default 0 */
  beaconOffset?: ResponsiveProp<number>;

  /** In `mode="beacon"`, the beacons' color: a theme color or any CSS color. Defaults to the primary color; `--onboarding-tour-beacon-color` sets it from CSS */
  beaconColor?: MantineColor;

  /** In `mode="beacon"`, hide the beacons whose step was opened. The tour ends once none is left. @default false */
  hideVisitedBeacons?: boolean;

  /** In `mode="beacon"`, the accessible name of each beacon. @default (step, index, visited) => `Open tour step: ${step.title}`, plus ` (visited)` */
  beaconLabel?: (step: OnboardingTourStep, index: number, visited: boolean) => string;

  /** In `mode="beacon"`, called with the index of the step whose beacon was clicked */
  onBeaconOpen?: (step: number) => void;

  /** Controlled current step, zero-based: bind the tour to your own state (a URL parameter, saved progress). Next, Back, the stepper and the controller then call `onStepChange` instead of moving the tour. Out-of-range values are clamped to the first or last step */
  step?: number;

  /** Step an uncontrolled tour starts from. @default 0 */
  defaultStep?: number;

  /** Called with the step the tour moves to (Next, Back, a stepper click, the arrow keys or the controller). Not called when the tour starts or ends */
  onStepChange?: (step: number) => void;

  /** Called with the index of each step that opens. Each step can also take its own `onStepOpen` */
  onStepOpen?: (step: number) => void;

  /** Called with the index of each step that closes: before the next step opens, and when the tour ends (completed, skipped, Escape, overlay click). Each step can also take its own `onStepClose` */
  onStepClose?: (step: number) => void;

  /** Props passed to FocusReveal */
  focusRevealProps?:
    | OnboardingTourFocusRevealProps
    | ((tourController: OnboardingTourController) => OnboardingTourFocusRevealProps);

  /** Padding around the cutout highlight area in pixels. Default: `8` */
  cutoutPadding?: number;

  /** Border radius of the cutout highlight area in pixels. Use a large value (e.g. `9999`) for circular elements. Default: `8` */
  cutoutRadius?: number;

  /** Navigate the steps with the arrow keys (`→` next, `←` previous, mirrored in RTL). Ignored while the focus is inside the highlighted element or a field that uses the arrows itself. @default true */
  withKeyboardNavigation?: boolean;

  /** Skip the tour when `Escape` is pressed. @default true */
  closeOnEscape?: boolean;

  /** Skip the tour when the overlay around the highlighted element is clicked. @default false */
  closeOnOverlayClick?: boolean;

  /** Give the focus back to the element that had it when the tour started, once the tour ends. @default true */
  returnFocus?: boolean;

  /** Milliseconds the cutout and the popover take to glide from one step to the next; `0` jumps, as before 4.2.0. Always `0` with `prefers-reduced-motion`. Core Tour's default is `300`. @default 0 */
  stepTransitionDuration?: number;

  /** Milliseconds to wait for a step's `target` that is not in the page yet, before `targetFallback` applies. The page stays watched while the step is open, so a target that appears later is still picked up. @default 2000 */
  targetTimeout?: number;

  /** What a step does when its `target` is not in the page once `targetTimeout` has passed: `center` shows it in the middle of the screen, `skip` moves on in the direction the tour was going. @default 'center' */
  targetFallback?: 'center' | 'skip';

  /** Keep the keyboard focus inside the open step while the overlay is shown: Tab and Shift+Tab cycle through the popover and, unless `disableTargetInteraction` blocks it, the highlighted element. Turn it off if your app manages the focus itself. @default true */
  trapFocus?: boolean;

  /** Child elements */
  children: React.ReactNode;
}

export interface OnboardingTourProps
  extends BoxProps, OnboardingTourBaseProps, StylesApiProps<OnboardingTourFactory> {}

export type OnboardingTourCssVariables = {
  beacon:
    | '--onboarding-tour-beacon-size'
    | '--onboarding-tour-beacon-color'
    | '--onboarding-tour-beacon-z-index';
};

export type OnboardingTourFactory = Factory<{
  props: OnboardingTourProps;
  ref: HTMLDivElement;
  stylesNames: OnboardingTourStylesNames;
  vars: OnboardingTourCssVariables;
  staticComponents: {
    FocusReveal: typeof OnboardingTourFocusReveal;
    PopoverContent: typeof OnboardingTourPopoverContent;
    Target: typeof OnboardingTourTarget;
  };
}>;

const DEFAULT_CUTOUT_PADDING = 8;
const DEFAULT_CUTOUT_RADIUS = 8;

export const defaultProps: Partial<OnboardingTourProps> = {
  withKeyboardNavigation: true,
  closeOnEscape: true,
  closeOnOverlayClick: false,
  returnFocus: true,
  trapFocus: true,
  targetTimeout: 2000,
  targetFallback: 'center',
  stepTransitionDuration: 0,
  mode: 'guided',
  beaconPosition: 'top-end',
  beaconOffset: 0,
  hideVisitedBeacons: false,
};

const defaultBeaconLabel = (step: OnboardingTourStep, index: number, visited: boolean) =>
  `${typeof step.title === 'string' ? `Open tour step: ${step.title}` : `Open tour step ${index + 1}`}${visited ? ' (visited)' : ''}`;

/** A beacon step's popover: its content and one button that closes it, unless asked otherwise */
const BEACON_POPOVER_DEFAULTS: Partial<OnboardingTourPopoverContentBaseProps> = {
  withPrevButton: false,
  withSkipButton: false,
  withStepper: false,
  endStepNavigation: 'Close',
};

/** Focus targets that use the arrow keys themselves: the tour leaves the arrows to them. */
const ARROW_KEYS_OWNER_SELECTOR = [
  'input',
  'textarea',
  'select',
  '[contenteditable]:not([contenteditable="false"])',
  '[role="slider"]',
  '[role="spinbutton"]',
  '[role="listbox"]',
  '[role="menu"]',
  '[role="menubar"]',
  '[role="tablist"]',
  '[role="radiogroup"]',
  '[role="grid"]',
  '[role="tree"]',
  '[data-onboarding-tour-focus-reveal-focused]',
].join(', ');

/** Mantine's default z-index for popovers, used by the centered step as well */
const POPOVER_Z_INDEX = 300;

/** A key per element: a selector that comes to match another element starts its step afresh */
const elementKeys = new WeakMap<HTMLElement, number>();
let lastElementKey = 0;
function elementKey(element: HTMLElement) {
  let key = elementKeys.get(element);
  if (key === undefined) {
    lastElementKey += 1;
    key = lastElementKey;
    elementKeys.set(element, key);
  }
  return key;
}

export const OnboardingTour = factory<OnboardingTourFactory>((_props) => {
  const props = useProps('OnboardingTour', defaultProps, _props);

  const {
    tour,
    started,
    mode,
    beaconPosition,
    beaconOffset,
    beaconColor,
    hideVisitedBeacons,
    beaconLabel,
    onBeaconOpen,
    step,
    defaultStep,
    onStepChange,
    onStepOpen,
    onStepClose,
    loop,
    focusRevealProps: _focusRevealProps,
    cutoutPadding: _cutoutPadding,
    cutoutRadius: _cutoutRadius,
    withKeyboardNavigation,
    closeOnEscape,
    closeOnOverlayClick,
    returnFocus,
    trapFocus,
    targetTimeout,
    targetFallback,
    stepTransitionDuration,
    onOnboardingTourStart,
    onOnboardingTourEnd,
    onOnboardingTourComplete,
    onOnboardingTourSkip,
    onOnboardingTourChange,

    classNames,
    styles,
    unstyled,
    vars,
    children,
    ...others
  } = props;

  const getStyles = useStyles<OnboardingTourFactory>({
    name: 'OnboardingTour',
    classes,
    props,
    classNames,
    styles,
    unstyled,
    vars,
  });

  // The steps the tour asked the parent for: any other change of a controlled `step` is the
  // parent's own, and sets the direction a skipped step moves on in
  const requestedStepRef = useRef<number | undefined>(undefined);
  const tourState = useOnboardingTour(tour, {
    active: started,
    step,
    defaultStep,
    onStepChange: (index: number) => {
      requestedStepRef.current = index;
      onStepChange?.(index);
    },
    onStepOpen,
    onStepClose,
    loop,
    onOnboardingTourStart,
    onOnboardingTourEnd,
    onOnboardingTourComplete,
    onOnboardingTourSkip,
    onOnboardingTourChange,
  });

  // The element to give the focus back to, read the moment the tour starts — whoever starts it:
  // the `started` prop, or the controller (a restart button kept from a step's render function,
  // while `started` stays true). Not once the tour is active: by then the first step may already
  // hold the focus.
  const focusBeforeTourRef = useRef<HTMLElement | null>(null);
  // Read through a ref: a controller kept from an earlier render (one where the tour was open)
  // would otherwise see a stale `currentStepIndex` and never capture.
  const tourOpenRef = useRef(false);
  tourOpenRef.current = tourState.currentStepIndex !== undefined;
  const captureFocusBeforeTour = () => {
    if (!tourOpenRef.current) {
      focusBeforeTourRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
  };
  // Which way the tour was going, for a step whose target is missing and is skipped
  const directionRef = useRef<'forward' | 'backward'>('forward');
  // Automatic skips in a row: a looping tour that goes round once without finding a target stops
  // on a centered step instead of skipping for ever
  const skipRunRef = useRef(0);
  const lastStepPropRef = useRef(step);
  useIsomorphicEffect(() => {
    const previous = lastStepPropRef.current;
    lastStepPropRef.current = step;
    const requested = requestedStepRef.current;
    // A request is answered by the parent's next change, or refused: either way it is spent
    requestedStepRef.current = undefined;
    // Applying the tour's own request keeps the direction the request already set; a step the
    // parent picks itself sets a direction and starts a new pass of skips
    if (step !== requested && step !== undefined && previous !== undefined && step !== previous) {
      directionRef.current = step < previous ? 'backward' : 'forward';
      skipRunRef.current = 0;
    }
  }, [step]);

  // Beacon mode (#59): the tour is "started" while its beacons show; a step opens from a beacon
  // and closes back to them, with no tour-level callback. Skip and endTour end the beacon tour.
  const beaconMode = mode === 'beacon';
  const [visitedBeacons, setVisitedBeacons] = useState<number[]>([]);
  const [beaconTourEnded, setBeaconTourEnded] = useState(false);
  const beaconsShown = beaconMode && started && !beaconTourEnded;
  const lastBeaconRef = useRef<number | null>(null);
  const beaconCompletedRef = useRef(false);
  const endBeaconTour = (skipped: boolean) => {
    tourState.closeStep();
    setBeaconTourEnded(true);
    if (skipped) {
      onOnboardingTourSkip?.();
    }
    onOnboardingTourEnd?.();
  };

  // A beacon tour starts with every beacon in place and no step open, from `started` or the controller
  const startBeaconTour = () => {
    tourState.closeStep();
    setVisitedBeacons([]);
    setBeaconTourEnded(false);
    beaconCompletedRef.current = false;
    onOnboardingTourStart?.();
  };

  const onboardingTour: typeof tourState = {
    ...tourState,
    startTour: () => {
      if (beaconMode) {
        startBeaconTour();
        return;
      }
      captureFocusBeforeTour();
      directionRef.current = 'forward';
      tourState.startTour();
    },
    // with no step open, setting one starts the tour as well
    setCurrentStepIndex: (index: number) => {
      captureFocusBeforeTour();
      directionRef.current = index < (tourState.currentStepIndex ?? 0) ? 'backward' : 'forward';
      tourState.setCurrentStepIndex(index);
    },
    nextStep: () => {
      directionRef.current = 'forward';
      if (beaconMode) {
        tourState.closeStep();
      } else {
        tourState.nextStep();
      }
    },
    prevStep: () => {
      directionRef.current = 'backward';
      tourState.prevStep();
    },
    ...(beaconMode && {
      skipTour: () => endBeaconTour(true),
      endTour: () => endBeaconTour(false),
    }),
  };

  const openBeacon = (index: number) => {
    lastBeaconRef.current = index;
    tourState.setCurrentStepIndex(index);
    // A controlled tour opens on its `step` and moves to this one when the parent applies the
    // request: that transition reports the change
    if (step === undefined || step === index) {
      onOnboardingTourChange?.(tour[index]);
    }
    onBeaconOpen?.(index);
    setVisitedBeacons((visited) => (visited.includes(index) ? visited : [...visited, index]));
  };

  const focusRevealProps = {
    // A beacon is only shown on a target in view: opening its step does not scroll the page
    ...(beaconMode && { withReveal: false }),
    ...(_focusRevealProps
      ? typeof _focusRevealProps === 'function'
        ? _focusRevealProps(onboardingTour)
        : _focusRevealProps
      : {}),
  };

  // Ids shared by the step popover and its content, so the dialog is named by the step title and
  // described by the step content instead of by the highlighted element.
  const baseId = useId();
  const popoverTitleId = `${baseId}-title`;
  const popoverContentId = `${baseId}-content`;
  const popoverContentProps = (beaconMode
    ? { ...BEACON_POPOVER_DEFAULTS, ...others }
    : others) as unknown as OnboardingTourPopoverContentBaseProps;
  const hasTitle = !!(popoverContentProps.title || onboardingTour.currentStep?.title);
  const hasContent = !!(popoverContentProps.content || onboardingTour.currentStep?.content);
  // Only the attributes that point at something: an `undefined` key would erase the Popover's own
  // `aria-labelledby`, which falls back to the highlighted element.
  const popoverDropdownProps = {
    'data-onboarding-tour-dialog': baseId,
    ...(hasTitle && { 'aria-labelledby': popoverTitleId }),
    ...(hasContent && { 'aria-describedby': popoverContentId }),
  };

  // `OnboardingTour.Target` ids: a step whose id matches neither a child nor a Target is shown in
  // the middle of the screen.
  const [targetIds, setTargetIds] = useState<string[]>([]);

  // A Target that mounts together with its step registers in its own effect, after the render that
  // selected the step. The centered fallback waits for the commit in which the step has settled, so
  // it can never mount (and take the focus) before that registration lands.
  const [settledStepId, setSettledStepId] = useState<string | undefined>(undefined);
  const registerTarget = useCallback((id: string) => {
    setTargetIds((ids) => [...ids, id]);
    return () =>
      setTargetIds((ids) => {
        const index = ids.indexOf(id);
        return index === -1 ? ids : [...ids.slice(0, index), ...ids.slice(index + 1)];
      });
  }, []);

  const { resolvedClassNames, resolvedStyles } = useResolvedStylesApi<OnboardingTourFactory>({
    classNames,
    styles,
    props,
  });

  const { selectedStepId: selectedTourId, startTour } = onboardingTour;

  // Child effects (a Target's registration) run before this one in the same commit
  useEffect(() => {
    setSettledStepId(selectedTourId);
  }, [selectedTourId]);

  useEffect(() => {
    if (started) {
      startTour();
    }
    // startTour is excluded: it changes on every render and would cause infinite loops.
    // The component remounts via key changes when tour steps change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started]);

  // Resolve current step's focusRevealProps for the persistent overlay
  const currentStepFocusRevealProps = (() => {
    const stepProps = onboardingTour.currentStep?.focusRevealProps;
    if (!stepProps) {
      return undefined;
    }
    return typeof stepProps === 'function' ? stepProps(onboardingTour) : stepProps;
  })();

  // Persistent overlay: merge tour-level and step-level overlayProps
  const overlayColor =
    currentStepFocusRevealProps?.overlayProps?.color ??
    focusRevealProps?.overlayProps?.color ??
    '#000';
  const overlayOpacity =
    currentStepFocusRevealProps?.overlayProps?.backgroundOpacity ??
    focusRevealProps?.overlayProps?.backgroundOpacity ??
    0.5;
  const overlayBlur =
    currentStepFocusRevealProps?.overlayProps?.blur ?? focusRevealProps?.overlayProps?.blur ?? 2;
  const overlayZIndex =
    currentStepFocusRevealProps?.overlayProps?.zIndex ??
    focusRevealProps?.overlayProps?.zIndex ??
    200;

  const isTourActive = started && onboardingTour.currentStepIndex !== undefined;
  const cutoutState = useCutoutRect(isTourActive, selectedTourId);

  const rootRef = useRef<HTMLDivElement>(null);
  // The elements of the `OnboardingTour.Target`s, a portalled one (in a Modal, an Affix) included
  const targetElementsRef = useRef(new Map<string, HTMLElement>());
  const setTargetElement = useCallback((id: string, element: HTMLElement | null) => {
    if (element) {
      targetElementsRef.current.set(id, element);
    } else {
      targetElementsRef.current.delete(id);
    }
  }, []);
  // A step's element in the page: its own `target`, else the element with its id (a child, or the
  // child of an `OnboardingTour.Target`), found even when it is off-screen
  const resolveStepElement = useCallback((tourStep: OnboardingTourStep) => {
    if (tourStep.target) {
      return resolveStepTarget(tourStep.target);
    }
    const escaped = typeof CSS !== 'undefined' ? CSS.escape(tourStep.id) : tourStep.id;
    const target = targetElementsRef.current.get(tourStep.id);
    return (
      rootRef.current?.querySelector<HTMLElement>(`[data-onboarding-tour-id="${escaped}"]`) ??
      (target?.isConnected ? target : null)
    );
  }, []);
  // A step with a `target` (selector or ref) highlights that element, wherever it is: no child
  // and no `OnboardingTour.Target` is wrapped for it. In beacon mode every step opens that way, on
  // the element with its id: nothing is wrapped while the beacons show, so the page keeps its
  // elements as they are (no remount, no attribute or style of ours) until a step opens.
  const currentStep = onboardingTour.currentStep;
  const beaconStepTarget = useMemo<React.RefObject<HTMLElement | null> | undefined>(
    () =>
      beaconMode && selectedTourId !== undefined
        ? {
            get current() {
              return resolveStepElement({ id: selectedTourId });
            },
          }
        : undefined,
    [beaconMode, selectedTourId, resolveStepElement]
  );
  const stepTarget = currentStep?.target ?? beaconStepTarget;
  // A beacon step on its id: its element is in the page (it had a beacon), or the step was opened
  // from the controller without one and is centered at once
  const onBeaconElement = beaconMode && !currentStep?.target;
  const resolvedTargetFallback = onBeaconElement
    ? 'center'
    : (currentStep?.targetFallback ?? targetFallback);
  const { element: externalTarget, timedOut: targetTimedOut } = useStepTarget(
    isTourActive ? stepTarget : undefined,
    selectedTourId,
    onBeaconElement ? 0 : (currentStep?.targetTimeout ?? targetTimeout ?? 2000)
  );
  const wrappedStepId = stepTarget ? undefined : selectedTourId;
  const targetMissing = !!stepTarget && !externalTarget && targetTimedOut;

  const [skipStoppedAt, setSkipStoppedAt] = useState<string>();
  const stepShown = isTourActive && !!selectedTourId && (!stepTarget || !!externalTarget);
  useEffect(() => {
    if (stepShown || !isTourActive) {
      skipRunRef.current = 0;
      setSkipStoppedAt(undefined);
    }
  }, [stepShown, isTourActive]);
  const effectiveTargetFallback =
    resolvedTargetFallback === 'skip' && skipStoppedAt === selectedTourId
      ? 'center'
      : resolvedTargetFallback;

  useEffect(() => {
    if (!targetMissing || effectiveTargetFallback !== 'skip') {
      return;
    }
    if (loop && skipRunRef.current >= tour.length - 1) {
      setSkipStoppedAt(selectedTourId);
      return;
    }
    skipRunRef.current += 1;
    // Move on the way the tour was going; going back from the first step would end it, unless it loops
    if (
      directionRef.current === 'backward' &&
      ((onboardingTour.currentStepIndex ?? 0) > 0 || loop)
    ) {
      onboardingTour.prevStep();
    } else {
      onboardingTour.nextStep();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetMissing, effectiveTargetFallback, selectedTourId]);

  // Resolve cutout padding/radius: per-step overrides > tour-level props > defaults
  // Clamp to >= 0 and guard against non-finite values (public props)
  const rawCutoutPadding =
    onboardingTour.currentStep?.cutoutPadding ?? _cutoutPadding ?? DEFAULT_CUTOUT_PADDING;
  const rawCutoutRadius =
    onboardingTour.currentStep?.cutoutRadius ?? _cutoutRadius ?? DEFAULT_CUTOUT_RADIUS;
  const resolvedCutoutPadding = Number.isFinite(rawCutoutPadding)
    ? Math.max(0, rawCutoutPadding)
    : DEFAULT_CUTOUT_PADDING;
  const resolvedCutoutRadius = Number.isFinite(rawCutoutRadius)
    ? Math.max(0, rawCutoutRadius)
    : DEFAULT_CUTOUT_RADIUS;

  // The step transition (#62). The overlay's cutout is written through a ref, by the glide on each
  // frame and otherwise from the measured target, so React never repaints it behind the glide.
  const reduceMotion = useReducedMotion();
  const glideDuration =
    reduceMotion || beaconMode || !Number.isFinite(stepTransitionDuration)
      ? 0
      : Math.max(0, stepTransitionDuration ?? 0);
  // The open step's dialog, the newest: an outgoing popover can still be in the page for a frame
  const getDialog = () => {
    const dialogs = document.querySelectorAll<HTMLElement>(
      `[data-onboarding-tour-dialog="${baseId}"]`
    );
    return dialogs[dialogs.length - 1] ?? null;
  };
  const overlayRef = useRef<HTMLDivElement>(null);
  const paintedRef = useRef<GlideRect | null>(null);
  const paintedPathRef = useRef('');
  const paint = useCallback((rect: GlideRect | null) => {
    paintedRef.current = rect;
    const overlay = overlayRef.current;
    if (!overlay) {
      return;
    }
    const clipPath = rect
      ? `path(evenodd, "${buildCutoutPath(
          window.innerWidth,
          window.innerHeight,
          { x: rect.cx - rect.w / 2, y: rect.cy - rect.h / 2, width: rect.w, height: rect.h },
          0,
          rect.r
        )}")`
      : '';
    // A scroll repaints the same rect over and over
    if (clipPath === paintedPathRef.current && overlay.style.clipPath === clipPath) {
      return;
    }
    paintedPathRef.current = clipPath;
    overlay.style.clipPath = clipPath;
    overlay.style.setProperty('-webkit-clip-path', clipPath);
  }, []);
  // Whether the open step has an element (found or awaited), known once its render walked the children
  const expectsTargetRef = useRef(false);
  // The open step's element. A child portalled out of the tour's box, or an OnboardingTour.Target
  // whose child FocusReveal has re-referenced, is found by its focus mark instead; a centered step
  // has none, whatever a standalone FocusReveal elsewhere highlights.
  const resolveOpenStepElement = () => {
    const tourStep = onboardingTour.currentStep;
    if (!tourStep) {
      return null;
    }
    const escaped = typeof CSS !== 'undefined' ? CSS.escape(tourStep.id) : tourStep.id;
    return (
      resolveStepElement(tourStep) ??
      (!tourStep.target && expectsTargetRef.current
        ? document.querySelector<HTMLElement>(
            `[data-onboarding-tour-focus-reveal-focused][data-onboarding-tour-id="${escaped}"]`
          )
        : null)
    );
  };
  const glideOn = useStepGlide({
    duration: glideDuration,
    active: isTourActive,
    stepId: selectedTourId,
    resolveTarget: resolveOpenStepElement,
    expectsTarget: () => expectsTargetRef.current,
    padding: resolvedCutoutPadding,
    radius: resolvedCutoutRadius,
    getDialog,
    paint,
    paintedRef,
  });

  useIsomorphicEffect(() => {
    if (glideOn) {
      return;
    }
    paint(
      cutoutState
        ? toGlideRect(cutoutState.rect, resolvedCutoutPadding, resolvedCutoutRadius)
        : null
    );
  }, [glideOn, cutoutState, resolvedCutoutPadding, resolvedCutoutRadius, isTourActive, paint]);

  // While a step change glides, the popover's own open/close transition and the focus effects wait
  const withGlide = (props: OnboardingTourFocusRevealProps): OnboardingTourFocusRevealProps =>
    glideOn
      ? {
          ...props,
          focusedMode: 'none',
          popoverProps: {
            ...props.popoverProps,
            transitionProps: {
              ...props.popoverProps?.transitionProps,
              duration: 0,
              exitDuration: 0,
            },
          },
        }
      : props;

  const value = {
    ...onboardingTour,
    ...popoverContentProps,
    mode,
    focusRevealProps: withGlide(focusRevealProps),
    withGlide,
    getStyles,
    unstyled,
    popoverTitleId,
    popoverContentId,
    popoverDropdownProps,
    registerTarget,
    setTargetElement,
    wrappedStepId,
  };

  // Escape and an overlay click skip a guided tour, and close the open step of a beacon tour
  const dismissStep = () => (beaconMode ? tourState.closeStep() : onboardingTour.skipTour());

  const beaconLayerSelector = `[data-onboarding-tour-beacons="${baseId}"]`;
  // The steps that have a beacon: those whose target is in the page
  const placedBeacons = () =>
    Array.from(
      document.querySelectorAll(`${beaconLayerSelector} [data-onboarding-tour-beacon]`),
      (beacon) => Number(beacon.getAttribute('data-onboarding-tour-beacon'))
    );

  // Completed once every beacon has been opened and the last step closed: a parent that stops the
  // tour on completion still lets the user read that step
  useEffect(() => {
    if (!beaconsShown || isTourActive || beaconCompletedRef.current) {
      return;
    }
    const placed = placedBeacons();
    if (placed.length > 0 && placed.every((index) => visitedBeacons.includes(index))) {
      beaconCompletedRef.current = true;
      onOnboardingTourComplete?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitedBeacons, beaconsShown, isTourActive]);
  // A closed beacon step gives the focus to its beacon, or to its target once the beacon is
  // hidden, or else to the next beacon; the tour ends once every beacon is hidden.
  const returnFocusToBeacons = () => {
    const index = lastBeaconRef.current;
    if (!beaconsShown || index === null) {
      return undefined;
    }
    const allHidden =
      hideVisitedBeacons && placedBeacons().every((placed) => visitedBeacons.includes(placed));
    if (allHidden) {
      endBeaconTour(false);
      // No beacon is left to take the focus: the target keeps it, as on any step whose beacon hides.
      // Looked up once the step has closed: an `OnboardingTour.Target` remounts its child then.
      const timeout = window.setTimeout(() => {
        const target = resolveStepElement(tour[index]);
        (target && getTabbables(target)[0])?.focus({ preventScroll: true });
      });
      return () => window.clearTimeout(timeout);
    }
    const timeout = window.setTimeout(() => {
      const layer = document.querySelector(beaconLayerSelector);
      const beacons = Array.from(
        layer?.querySelectorAll<HTMLElement>('[data-onboarding-tour-beacon]:not([data-hidden])') ??
          []
      );
      const own = beacons.find(
        (b) => b.getAttribute('data-onboarding-tour-beacon') === String(index)
      );
      const target = resolveStepElement(tour[index]);
      const next =
        beacons.find((b) => Number(b.getAttribute('data-onboarding-tour-beacon')) > index) ??
        beacons[0];
      const focusable = target && getTabbables(target)[0];
      (own ?? focusable ?? next)?.focus({ preventScroll: true });
    });
    return () => window.clearTimeout(timeout);
  };

  // `hideVisitedBeacons` turned on once every beacon was visited hides them all: the tour ends
  useDidUpdate(() => {
    if (!hideVisitedBeacons || !beaconsShown || isTourActive) {
      return;
    }
    const placed = placedBeacons();
    if (placed.length > 0 && placed.every((index) => visitedBeacons.includes(index))) {
      endBeaconTour(false);
    }
  }, [hideVisitedBeacons]);

  useDidUpdate(() => {
    if (isTourActive) {
      return undefined;
    }
    if (beaconMode) {
      return returnFocusToBeacons();
    }
    const element = focusBeforeTourRef.current;
    focusBeforeTourRef.current = null;
    if (!returnFocus || !element || element === document.body) {
      return undefined;
    }
    // After the popover has unmounted, which is what dropped the focus to <body>
    const timeout = window.setTimeout(() => {
      if (element.isConnected) {
        element.focus({ preventScroll: true });
      }
    });
    return () => window.clearTimeout(timeout);
  }, [isTourActive]);

  const { dir } = useDirection();

  // Escape is read in the capture phase, like Mantine's own overlays, so it reaches the tour
  // before a control inside the step can swallow it. Components that need Escape for themselves
  // mark themselves with `data-mantine-stop-propagation`: an open Select on its input, a Menu or a
  // Menubar on its dropdown, so the key may come from any element inside the marked one.
  useWindowEvent(
    'keydown',
    (event) => {
      if (!isTourActive || !closeOnEscape || event.key !== 'Escape' || event.isComposing) {
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('[data-mantine-stop-propagation="true"]')) {
        return;
      }
      dismissStep();
    },
    { capture: true }
  );

  // The arrows are read in the bubble phase instead, so a control that handles them first (and
  // calls `preventDefault`) keeps them.
  useWindowEvent('keydown', (event) => {
    if (
      !isTourActive ||
      !withKeyboardNavigation ||
      // Beacon steps open in any order: there is no next or previous to go to
      beaconMode ||
      event.defaultPrevented ||
      event.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      // a step change is already in flight
      onboardingTour.selectedStepId === undefined
    ) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest(ARROW_KEYS_OWNER_SELECTOR)) {
      return;
    }

    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';

    if (event.key === forward) {
      event.preventDefault();
      onboardingTour.nextStep();
    } else if (event.key === backward) {
      // On the first step `prevStep` ends the tour: a key press should never do that by accident.
      if ((onboardingTour.currentStepIndex ?? 0) > 0 || onboardingTour.options.loop) {
        event.preventDefault();
        onboardingTour.prevStep();
      }
    }
  });

  useStepFocusTrap({
    active: isTourActive && !!trapFocus,
    getDialog,
    // This tour's own target, none for a centered step (a standalone FocusReveal elsewhere may
    // have one highlighted). FocusReveal blocks it with `pointer-events: none` when
    // `disableTargetInteraction` is set.
    getTarget: () => {
      const target = resolveOpenStepElement();
      return target && target.style.pointerEvents !== 'none' ? target : null;
    },
  });

  // Prevent horizontal scroll when the tour overlay is active (popovers via portal can exceed viewport)
  useEffect(() => {
    if (isTourActive) {
      const prev = document.documentElement.style.overflowX;
      document.documentElement.style.overflowX = 'hidden';
      return () => {
        document.documentElement.style.overflowX = prev;
      };
    }
    return undefined;
  }, [isTourActive]);

  // Deep-merge tour-level and step-level focusRevealProps so a step that defines its own
  // `popoverProps`/`overlayProps` doesn't drop the tour-level ones — a plain spread would
  // replace the whole nested object. `currentStepFocusRevealProps` is the resolved step value.
  const mergedFocusRevealProps = withGlide({
    ...focusRevealProps,
    ...currentStepFocusRevealProps,
    popoverProps: {
      ...focusRevealProps?.popoverProps,
      ...currentStepFocusRevealProps?.popoverProps,
    },
    overlayProps: {
      ...focusRevealProps?.overlayProps,
      ...currentStepFocusRevealProps?.overlayProps,
    },
  });

  let selectedStepMatched = false;

  // The children are always walked the same way, tour or no tour. `React.Children.map` re-keys
  // what it returns (`.0`, `.1`, …), so handing back the raw `children` when the tour is idle — or
  // between two steps — and the mapped ones when it is running made React see different keys and
  // remount every child on each start, step change and end: their state was lost, and so was the
  // element the focus has to return to. Only the targets change shape, and only while the tour runs.
  const wrapChildren = (children: React.ReactNode): React.ReactNode =>
    React.Children.map(children, (child) => {
      // Let's verify that the child is a valid React element.
      if (React.isValidElement(child)) {
        // If the element has the data-onboarding-tour attribute set to true
        const childProps = child.props as Record<string, unknown>;
        const tourId = childProps['data-onboarding-tour-id'] as string | undefined;
        // A guided tour's targets stay wrapped for the whole tour, step changes included, so they do
        // not remount between two steps either: only `focused` moves from one to the next. A beacon
        // tour wraps none (its steps open on their element).
        if (tourId && isTourActive && !beaconMode) {
          if (tourId === wrappedStepId) {
            selectedStepMatched = true;
          }

          return (
            <OnboardingTourFocusReveal
              {...mergedFocusRevealProps}
              withOverlay={false}
              popoverProps={{
                ...mergedFocusRevealProps.popoverProps,
                withinPortal: true,
              }}
              popoverDropdownProps={{
                ...mergedFocusRevealProps.popoverDropdownProps,
                ...popoverDropdownProps,
              }}
              classNames={resolvedClassNames}
              key={`onboarding-tour-${tourId}`}
              popoverContent={
                <OnboardingTour.PopoverContent
                  classNames={resolvedClassNames}
                  styles={resolvedStyles}
                  unstyled={unstyled}
                  {...popoverContentProps}
                  tourController={onboardingTour}
                  key={`onboarding-tour-content-${tourId}`}
                />
              }
              focused={tourId === wrappedStepId}
              transitionProps={{ duration: 0, exitDuration: 0 }}
            >
              {React.cloneElement(child)}
            </OnboardingTourFocusReveal>
          );
        }
        // If the element has children, we apply the function recursively. A function child is a
        // render prop, not a node: `React.Children.map` would drop it. An `OnboardingTour.Target`
        // is its own target, and its single element child must stay one (the map returns an array).
        if (
          childProps.children &&
          typeof childProps.children !== 'function' &&
          child.type !== OnboardingTourTarget
        ) {
          return React.cloneElement(child as React.ReactElement<{ children?: React.ReactNode }>, {
            children: wrapChildren(childProps.children as React.ReactNode),
          });
        }
      }
      // If it is not a valid element or does not meet the condition, we return it unchanged.
      return child;
    });

  const wrappedChildren = wrapChildren(children);
  expectsTargetRef.current =
    !!stepTarget || selectedStepMatched || (!!selectedTourId && targetIds.includes(selectedTourId));

  const isCenteredStep =
    isTourActive &&
    !!selectedTourId &&
    settledStepId === selectedTourId &&
    (stepTarget
      ? targetMissing && effectiveTargetFallback === 'center'
      : !selectedStepMatched && !targetIds.includes(selectedTourId));
  const centeredPopoverProps = mergedFocusRevealProps.popoverProps;

  return (
    <Box ref={rootRef}>
      {isTourActive && (
        <Box
          ref={overlayRef}
          data-onboarding-tour-overlay
          className={classes.tourOverlay}
          data-beacon-mode={beaconMode || undefined}
          onClick={closeOnOverlayClick ? dismissStep : undefined}
          style={{
            backgroundColor: rgba(overlayColor, overlayOpacity),
            ...(Number(overlayBlur) > 0 && {
              backdropFilter: `blur(${overlayBlur}px)`,
              WebkitBackdropFilter: `blur(${overlayBlur}px)`,
            }),
            zIndex: overlayZIndex,
          }}
        />
      )}
      <_OnboardingTourProvider value={value}>
        {wrappedChildren}

        {isTourActive && selectedTourId && externalTarget && (
          <OnboardingTourExternalTarget
            key={`onboarding-tour-external-${selectedTourId}-${elementKey(externalTarget)}`}
            element={externalTarget}
            focusRevealProps={mergedFocusRevealProps}
            popoverDropdownProps={{
              ...mergedFocusRevealProps.popoverDropdownProps,
              ...popoverDropdownProps,
            }}
            popoverContent={
              <OnboardingTour.PopoverContent
                classNames={resolvedClassNames}
                styles={resolvedStyles}
                unstyled={unstyled}
                {...popoverContentProps}
                tourController={onboardingTour}
              />
            }
          />
        )}

        {beaconsShown && (
          <OnboardingTourBeacons
            layerId={baseId}
            tour={tour}
            resolve={resolveStepElement}
            position={beaconPosition ?? 'top-end'}
            offset={beaconOffset ?? 0}
            color={beaconColor}
            visited={visitedBeacons}
            hideVisited={!!hideVisitedBeacons}
            hidden={isTourActive}
            label={beaconLabel ?? defaultBeaconLabel}
            rtl={dir === 'rtl'}
            getStyles={getStyles}
            onOpen={openBeacon}
          />
        )}

        <Transition
          mounted={isCenteredStep}
          transition="pop"
          duration={glideOn ? 0 : 150}
          exitDuration={0}
        >
          {(transitionStyles) => (
            <Portal>
              <Paper
                data-onboarding-tour-centered
                role="dialog"
                tabIndex={-1}
                {...popoverDropdownProps}
                withBorder
                shadow={(centeredPopoverProps?.shadow as string | undefined) ?? 'xl'}
                radius={centeredPopoverProps?.radius ?? 'md'}
                px="md"
                py="sm"
                {...getStyles('centered', {
                  style: {
                    ...transitionStyles,
                    zIndex: centeredPopoverProps?.zIndex ?? POPOVER_Z_INDEX,
                  },
                })}
              >
                <OnboardingTour.PopoverContent
                  classNames={resolvedClassNames}
                  styles={resolvedStyles}
                  unstyled={unstyled}
                  {...popoverContentProps}
                  tourController={onboardingTour}
                  key={`onboarding-tour-centered-${selectedTourId}`}
                />
              </Paper>
            </Portal>
          )}
        </Transition>
      </_OnboardingTourProvider>
    </Box>
  );
});

OnboardingTour.displayName = 'OnboardingTour';
OnboardingTour.classes = classes;

OnboardingTour.FocusReveal = OnboardingTourFocusReveal;
OnboardingTour.PopoverContent = OnboardingTourPopoverContent;
OnboardingTour.Target = OnboardingTourTarget;
