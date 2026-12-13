import { createContext, useContext } from 'react';
import type { OnboardingTourController } from './hooks/use-onboarding-tour/use-onboarding-tour';
import type { OnboardingTourFocusRevealProps } from './OnboardingTourFocusReveal/OnboardingTourFocusReveal';
import type { OnboardingTourPopoverContentBaseProps } from './OnboardingTourPopoverContent';

interface OnboardingTourContextValue
  extends OnboardingTourController, Omit<OnboardingTourPopoverContentBaseProps, 'tourController'> {
  /** Props passed to FocusReveal */
  focusRevealProps?:
    | OnboardingTourFocusRevealProps
    | ((tourController: OnboardingTourController) => OnboardingTourFocusRevealProps);

  /** Id of the step title, referenced by the step popover's `aria-labelledby` */
  popoverTitleId?: string;

  /** Id of the step content, referenced by the step popover's `aria-describedby` */
  popoverContentId?: string;

  /** Accessibility attributes the tour sets on every step popover (`aria-labelledby`, `aria-describedby`) */
  popoverDropdownProps?: Record<string, string>;

  /** Registers an `OnboardingTour.Target` id, returns the function that unregisters it */
  registerTarget?: (id: string) => () => void;

  /** Records the element of an `OnboardingTour.Target` (`null` when it goes), found even inside a portal */
  setTargetElement?: (id: string, element: HTMLElement | null) => void;

  /** Holds the popover transition and the focus effect while a step transition glides: an `OnboardingTour.Target` applies it after merging its own props */
  withGlide?: (props: OnboardingTourFocusRevealProps) => OnboardingTourFocusRevealProps;

  /** The tour's mode: in `beacon` each step's popover closes back to the beacons */
  mode?: 'guided' | 'beacon';

  /** Id of the open step when a child or an `OnboardingTour.Target` shows it: `undefined` between steps and for a step with its own `target` */
  wrappedStepId?: string;
}

const OnboardingTourContext = createContext<OnboardingTourContextValue | null>(null);

export const _OnboardingTourProvider = OnboardingTourContext.Provider;

export function useOnboardingTourContext(): OnboardingTourContextValue | null {
  return useContext(OnboardingTourContext);
}
