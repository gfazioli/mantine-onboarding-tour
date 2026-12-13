import {
  Anchor,
  Box,
  BoxProps,
  Button,
  Factory,
  factory,
  Group,
  Stack,
  Stepper,
  StepperProps,
  StepperStepProps,
  StylesApiProps,
  Text,
  useProps,
  useStyles,
} from '@mantine/core';
import React, { useEffect, useId, useRef } from 'react';
import {
  OnboardingTourStep,
  type OnboardingTourController,
  type OnboardingTourOptions,
} from '../hooks/use-onboarding-tour/use-onboarding-tour';
import { useOnboardingTourContext } from '../OnboardingTour.context';
import classes from './OnboardingTourPopoverContent.module.css';

export type OnboardingTourPopoverContentStylesNames = 'popoverContent' | 'stepCounter';

export interface OnboardingTourPopoverContentBaseProps extends Omit<
  OnboardingTourOptions,
  'onOnboardingTourStart' | 'onOnboardingTourEnd' | 'onOnboardingTourChange'
> {
  /** Current onboarding tour controller */
  tourController: OnboardingTourController;

  /** Header of the tour. You can also pass a React component here */
  header?: React.ReactNode | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Title of the tour. You can also pass a React component here */
  title?: React.ReactNode | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Content of the tour. You can also pass a React component here */
  content?: React.ReactNode | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Footer of the tour. You can also pass a React component here */
  footer?: React.ReactNode | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Show the previous button */
  withPrevButton?: boolean;

  /** Show the next button */
  withNextButton?: boolean;

  /** Show the skip button */
  withSkipButton?: boolean;

  /** Show the stepper */
  withStepper?: boolean;

  /** Show a step counter (e.g. "2 of 5") between the skip and the navigation buttons. Changes are announced to screen readers. */
  withStepCounter?: boolean;

  /** Step counter text. Receives the 1-based current step and the total number of steps. @default (current, total) => `${current} of ${total}` */
  stepCounterLabel?: (current: number, total: number) => React.ReactNode;

  /** Move the keyboard focus into the popover when a step opens, so keyboard and screen reader users land on it */
  withAutoFocus?: boolean;

  /** Navigation next button label or Component */
  nextStepNavigation?:
    | React.ReactNode
    | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Navigation end button label or Component. used when the tour is over and is not in loop */
  endStepNavigation?:
    | React.ReactNode
    | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Navigation prev button label or Component */
  prevStepNavigation?:
    | React.ReactNode
    | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Navigation close button label or Component */
  skipNavigation?:
    | React.ReactNode
    | ((tourController: OnboardingTourController) => React.ReactNode);

  /** Stepper component */
  stepper?: (tourController: OnboardingTourController) => React.ReactNode;

  /** Stepper props */
  stepperProps?: Omit<StepperProps, 'children'>;

  /** Stepper.Step props */
  stepperStepProps?: Omit<StepperStepProps, 'children'>;
}

export interface OnboardingTourPopoverContentProps
  extends
    Omit<BoxProps, 'title' | 'description' | 'content'>,
    OnboardingTourPopoverContentBaseProps,
    StylesApiProps<OnboardingTourPopoverContentFactory> {}

export type OnboardingTourPopoverContentFactory = Factory<{
  props: OnboardingTourPopoverContentProps;
  ref: HTMLDivElement;
  stylesNames: OnboardingTourPopoverContentStylesNames;
}>;

export const defaultProps: Partial<OnboardingTourPopoverContentProps> = {
  withPrevButton: true,
  withNextButton: true,
  withSkipButton: true,
  withStepper: true,
  withStepCounter: false,
  stepCounterLabel: (current, total) => `${current} of ${total}`,
  withAutoFocus: true,
  nextStepNavigation: 'Next',
  endStepNavigation: 'End',
  prevStepNavigation: 'Prev',
  skipNavigation: 'Skip',
  stepperStepProps: {
    allowStepClick: true,
  },
};

export type OnboardingCurrentTour = OnboardingTourStep & {
  step: number;
  tourLength: number;
};

export const OnboardingTourPopoverContent = factory<OnboardingTourPopoverContentFactory>(
  (_props) => {
    const props = useProps('OnboardingTourPopoverContent', defaultProps, _props);

    const {
      tourController,

      loop,
      header,
      title,
      content,
      footer,

      withPrevButton,
      withNextButton,
      withSkipButton,
      withStepper,
      withStepCounter,
      stepCounterLabel,
      withAutoFocus,
      nextStepNavigation,
      endStepNavigation,
      prevStepNavigation,
      skipNavigation,

      stepper,
      stepperStepProps,
      stepperProps,

      // Destructure callbacks inherited from OnboardingTourOptions
      // to prevent them from leaking into DOM via ...others
      onOnboardingTourComplete: _onComplete,
      onOnboardingTourSkip: _onSkip,

      classNames,
      style,
      styles,
      unstyled,
      vars,
      className,

      ...others
    } = props;

    const getStyles = useStyles<OnboardingTourPopoverContentFactory>({
      name: 'OnboardingTourPopoverContent',
      props,
      classes,
      className,
      style,
      classNames,
      styles,
      unstyled,
      vars,
    });

    const {
      tour,
      currentStep,
      currentStepIndex,
      setCurrentStepIndex: setCurrentStep,
      skipTour,
      nextStep: nextTour,
      prevStep: prevTour,
    } = tourController;

    // Inside an `OnboardingTour` the ids come from the tour, which points the popover's
    // `aria-labelledby` / `aria-describedby` at them; standalone, they are only local.
    const tourContext = useOnboardingTourContext();
    const fallbackId = useId();
    const titleId = tourContext?.popoverTitleId ?? `${fallbackId}-title`;
    const contentId = tourContext?.popoverContentId ?? `${fallbackId}-content`;

    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (!withAutoFocus || currentStepIndex === undefined) {
        return;
      }
      const root = rootRef.current;
      // Focus the dialog itself (the Popover dropdown, or the centered step container) rather
      // than its first button, so a screen reader announces the step before its controls.
      const dialog = root?.closest<HTMLElement>('[role="dialog"]') ?? null;
      if (dialog && !dialog.contains(document.activeElement)) {
        dialog.focus({ preventScroll: true });
      }
    }, [withAutoFocus, currentStepIndex]);

    if (!tourController || !currentStep) {
      return null;
    }

    const {
      header: headerTourStep,
      title: titleTourStep,
      content: contentTourStep,
      footer: footerTourStep,
    } = currentStep;

    /**
     * Returns the component or the function that returns the component
     *
     * @param prop
     * @returns
     */
    const withFunction = (
      prop: React.ReactNode | ((tourController: OnboardingTourController) => React.ReactNode),
      wrapper?: (prop: string | undefined | null) => React.ReactNode
    ) => {
      if (typeof prop === 'function') {
        return prop(tourController);
      } else if (typeof prop === 'string' && wrapper) {
        return wrapper(prop);
      }
      return prop;
    };

    /** Skip button */
    const skipNavigationComponent = (withSkipButton &&
      withFunction(skipNavigation, (label: string | null | undefined) => (
        // A button, so the keyboard reaches it: an `<a>` without `href` is not focusable
        <Anchor
          component="button"
          type="button"
          size="xs"
          onClick={() => {
            skipTour();
          }}
        >
          {label}
        </Anchor>
      ))) || <div />;

    /** header */
    const headerComponent = withFunction(header || headerTourStep);

    /** Title */
    const titleComponent = withFunction(
      title || titleTourStep,
      (label: string | undefined | null) => (
        <Text fw={800} size="xl">
          {label}
        </Text>
      )
    );
    /** Content */
    const contentComponent = withFunction(content || contentTourStep);

    /** Step counter */
    const stepCounterComponent =
      withStepCounter && stepCounterLabel ? (
        <Text
          component="span"
          size="xs"
          c="dimmed"
          aria-live="polite"
          {...getStyles('stepCounter')}
        >
          {stepCounterLabel((currentStepIndex ?? 0) + 1, tour.length)}
        </Text>
      ) : null;

    /** Footer */
    const footerComponent = withFunction(footer || footerTourStep);

    /** Prev button */
    const prevNavigationComponent =
      withPrevButton && ((currentStepIndex ?? 0) > 0 || loop) ? (
        withFunction(prevStepNavigation, (label: string | null | undefined) => (
          <Button variant="light" size="xs" onClick={prevTour}>
            {label}
          </Button>
        ))
      ) : (
        <div />
      );

    // A beacon step has no next one: every step closes with the end button
    const beaconStep = tourContext?.mode === 'beacon';

    /** Next button */
    const nextNavigationComponent =
      withNextButton &&
      !beaconStep &&
      ((currentStepIndex ?? 0) < tour.length - 1 || loop) &&
      withFunction(nextStepNavigation, (label: string | null | undefined) => (
        <Button variant="light" size="xs" onClick={nextTour}>
          {label}
        </Button>
      ));

    /** End button */
    const endNavigationComponent =
      withNextButton &&
      (beaconStep || ((currentStepIndex ?? 0) === tour.length - 1 && !loop)) &&
      withFunction(endStepNavigation, (label: string | null | undefined) => (
        <Button size="xs" onClick={nextTour}>
          {label}
        </Button>
      ));

    const stepperComponent =
      withStepper &&
      (withFunction(stepper) || (
        <Group grow>
          <Stepper
            {...stepperProps}
            onStepClick={setCurrentStep}
            classNames={{
              stepIcon: classes.stepIcon,
              separator: classes.separator,
            }}
            active={currentStepIndex ?? 0}
            size="xs"
          >
            {tour.map((step) => (
              <Stepper.Step {...stepperStepProps} key={step.id} value={step.id} />
            ))}
          </Stepper>
        </Group>
      ));

    return (
      <Box ref={rootRef} {...getStyles('popoverContent')} {...others}>
        <Stack>
          {headerComponent}
          {titleComponent && <div id={titleId}>{titleComponent}</div>}
          {contentComponent && <div id={contentId}>{contentComponent}</div>}
          <Group justify="space-between">
            {skipNavigationComponent}
            {stepCounterComponent}
            <Group justify="space-between">
              {prevNavigationComponent}
              {nextNavigationComponent}
              {endNavigationComponent}
            </Group>
          </Group>

          {stepperComponent}

          {footerComponent}
        </Stack>
      </Box>
    );
  }
);

OnboardingTourPopoverContent.displayName = 'OnboardingTourPopoverContent';
