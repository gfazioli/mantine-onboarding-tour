import { getRefProp, isElement, useProps } from '@mantine/core';
import { useMergedRef } from '@mantine/hooks';
import React, { useCallback, useEffect, useState } from 'react';
import { OnboardingTourController } from '../hooks/use-onboarding-tour/use-onboarding-tour';
import { useOnboardingTourContext } from '../OnboardingTour.context';
import {
  OnboardingTourFocusReveal,
  OnboardingTourFocusRevealProps,
} from '../OnboardingTourFocusReveal/OnboardingTourFocusReveal';
import { OnboardingTourPopoverContentBaseProps } from '../OnboardingTourPopoverContent';
import { OnboardingTourPopoverContent } from '../OnboardingTourPopoverContent/OnboardingTourPopoverContent';

export interface OnboardingTourTargetProps {
  /** The `data-onboarding-tour-id` attribute of the target element */
  id: string;

  /** Target element */
  children: React.ReactNode;

  /** Key of the prop that should be used to get element ref */
  refProp?: string;

  /** Props passed to FocusReveal */
  focusRevealProps?:
    | OnboardingTourFocusRevealProps
    | ((tourController: OnboardingTourController) => OnboardingTourFocusRevealProps);
}

const defaultProps: Partial<OnboardingTourTargetProps> = {
  refProp: 'ref',
};

export function OnboardingTourTarget(props: OnboardingTourTargetProps) {
  const { children, id, refProp, focusRevealProps, ...others } = useProps(
    'OnboardingTourTarget',
    defaultProps,
    props
  );

  const ctx = useOnboardingTourContext();
  const [focused, setFocused] = useState(false);

  // Tell the tour this id has a target, so its step is not shown in the middle of the screen
  const registerTarget = ctx?.registerTarget;
  useEffect(() => registerTarget?.(id), [registerTarget, id]);

  // ...and where its element is, for a beacon or a step transition, even inside a portal
  const setTargetElement = ctx?.setTargetElement;
  const elementRef = useCallback(
    (node: HTMLElement | null) => setTargetElement?.(id, node),
    [setTargetElement, id]
  );
  const childRef = isElement(children)
    ? refProp === 'ref'
      ? getRefProp(children)
      : (children.props as Record<string, any>)[refProp!]
    : undefined;
  const ref = useMergedRef(childRef, elementRef);

  useEffect(() => {
    if (ctx && ctx.wrappedStepId === id) {
      setFocused(true);
    } else {
      setFocused(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx?.wrappedStepId, id]);

  if (!isElement(children)) {
    throw new Error(
      'OnboardingTour.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported'
    );
  }

  // The tour finds a step's element by id: a beacon, a step transition
  const target = ctx
    ? React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
        'data-onboarding-tour-id': id,
        [refProp!]: ref,
      })
    : children;

  if (!focused || !ctx) {
    return target;
  }

  const localFocusRevealProps = {
    ...ctx.focusRevealProps,
    ...(typeof focusRevealProps === 'function' ? focusRevealProps(ctx) : focusRevealProps),
  };
  // A glide holds the focus effect and the popover transition over this Target's own settings
  const mergedFocusRevealProps = ctx.withGlide
    ? ctx.withGlide(localFocusRevealProps)
    : localFocusRevealProps;

  const {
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
    popoverDropdownProps,
  } = ctx;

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
      popoverContent={
        <OnboardingTourPopoverContent
          header={header}
          title={title}
          content={content}
          footer={footer}
          nextStepNavigation={nextStepNavigation}
          endStepNavigation={endStepNavigation}
          prevStepNavigation={prevStepNavigation}
          skipNavigation={skipNavigation}
          withNextButton={withNextButton}
          withPrevButton={withPrevButton}
          withSkipButton={withSkipButton}
          withStepper={withStepper}
          withStepCounter={withStepCounter}
          stepCounterLabel={stepCounterLabel}
          withAutoFocus={withAutoFocus}
          {...(others as unknown as OnboardingTourPopoverContentBaseProps)}
          tourController={ctx}
        />
      }
      focused
      transitionProps={{ duration: 0, exitDuration: 0 }}
    >
      {target}
    </OnboardingTourFocusReveal>
  );
}

OnboardingTourTarget.displayName = 'OnboardingTourTarget';
