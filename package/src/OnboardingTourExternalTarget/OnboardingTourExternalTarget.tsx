import { Popover, PopoverDropdownProps } from '@mantine/core';
import { assignRef, useInViewport, useIsomorphicEffect } from '@mantine/hooks';
import React, { useEffect, useId, useState } from 'react';
import { useScrollIntoView } from '../hooks/use-scroll-into-view/use-scroll-into-view';
import {
  defaultProps as focusRevealDefaultProps,
  OnboardingTourFocusRevealProps,
  useResolvedPopoverProps,
} from '../OnboardingTourFocusReveal/OnboardingTourFocusReveal';
import focusRevealClasses from '../OnboardingTourFocusReveal/OnboardingTourFocusReveal.module.css';

/** Hands an element that is not ours to the Popover as its reference, through `Popover.Target`'s `refProp` */
function ElementReference({
  element,
  setReference,
}: {
  element: HTMLElement;
  setReference?: React.Ref<HTMLElement>;
}) {
  useIsomorphicEffect(() => {
    assignRef(setReference, element);
    return () => {
      assignRef(setReference, null);
    };
  }, [element, setReference]);
  return null;
}

export interface OnboardingTourExternalTargetProps {
  /** The step's element, found through its `target` selector or ref */
  element: HTMLElement;

  /** Merged tour and step FocusReveal props */
  focusRevealProps: OnboardingTourFocusRevealProps;

  /** Props of the step popover dropdown (`aria-*`, the tour's dialog marker) */
  popoverDropdownProps?: Omit<PopoverDropdownProps, 'children'>;

  /** The step popover content */
  popoverContent: React.ReactNode;
}

/**
 * The FocusReveal of a step whose target lives outside the tour's children. The element is not
 * ours to wrap, so the tour scrolls it into view, marks it with the same attributes and class a
 * wrapped target gets (focus effects, cutout, keyboard rules) and takes them off when the step
 * ends; the step popover uses the element itself as its reference.
 */
export function OnboardingTourExternalTarget({
  element,
  focusRevealProps,
  popoverDropdownProps,
  popoverContent,
}: OnboardingTourExternalTargetProps) {
  const {
    withReveal = true,
    revealProps,
    scrollableRef,
    onRevealFinish,
    focusedMode = 'none',
    focusedZIndex = 201,
    disableTargetInteraction,
    popoverProps,
  } = focusRevealProps;

  const fallbackRef = React.useRef<HTMLDivElement>(null);
  const { scrollIntoView, targetRef } = useScrollIntoView<HTMLElement, HTMLDivElement>({
    ...revealProps,
    onScrollFinish: onRevealFinish,
    scrollableRef: scrollableRef || fallbackRef,
  });

  const { ref: inViewportRef, inViewport } = useInViewport();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    inViewportRef(element);
    (targetRef as React.RefObject<HTMLElement | null>).current = element;
    if (withReveal) {
      scrollIntoView({ alignment: 'center' });
    }
    return () => {
      inViewportRef(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [element]);

  // Like a wrapped target, the step shows once its element is in the viewport, and stays shown
  useEffect(() => {
    if (inViewport) {
      setRevealed(true);
    }
  }, [inViewport]);

  // Mark the element while the step is shown, and give it back as it was
  useIsomorphicEffect(() => {
    if (!revealed) {
      return undefined;
    }
    const focusedClass = focusRevealClasses.focused;
    const previousMode = element.getAttribute('data-onboarding-tour-focus-reveal-mode');
    const hadClass = element.classList.contains(focusedClass);
    const previousPointerEvents = element.style.pointerEvents;
    const previousZIndex = element.style.zIndex;
    // Raise it above the overlay only when it is already positioned: changing `position` could
    // break a layout that is not ours
    const positioned = window.getComputedStyle(element).position !== 'static';

    element.setAttribute('data-onboarding-tour-focus-reveal-focused', 'true');
    element.setAttribute('data-onboarding-tour-focus-reveal-mode', focusedMode);
    element.classList.add(focusedClass);
    if (disableTargetInteraction) {
      element.style.pointerEvents = 'none';
    }
    if (positioned) {
      element.style.zIndex = String(focusedZIndex);
    }

    return () => {
      element.removeAttribute('data-onboarding-tour-focus-reveal-focused');
      if (previousMode === null) {
        element.removeAttribute('data-onboarding-tour-focus-reveal-mode');
      } else {
        element.setAttribute('data-onboarding-tour-focus-reveal-mode', previousMode);
      }
      if (!hadClass) {
        element.classList.remove(focusedClass);
      }
      element.style.pointerEvents = previousPointerEvents;
      if (positioned) {
        element.style.zIndex = previousZIndex;
      }
    };
  }, [element, revealed, focusedMode, disableTargetInteraction, focusedZIndex]);

  // A step with no title is named by its element, as a wrapped target's is: Mantine points
  // `aria-labelledby` at an id this element does not carry, so it gets one for the step's length.
  // A name given in `popoverDropdownProps` is kept: `aria-labelledby` would take its place.
  const needsLabel =
    !popoverDropdownProps?.['aria-labelledby'] && !popoverDropdownProps?.['aria-label'];
  const generatedId = useId();
  const [labelId, setLabelId] = useState<string>();
  useIsomorphicEffect(() => {
    if (!needsLabel) {
      setLabelId(undefined);
      return undefined;
    }
    if (element.id) {
      setLabelId(element.id);
      return undefined;
    }
    const id = `onboarding-tour-target-${generatedId}`;
    element.id = id;
    setLabelId(id);
    return () => {
      if (element.id === id) {
        element.removeAttribute('id');
      }
    };
  }, [element, needsLabel, generatedId]);

  // The same popover a wrapped target gets: FocusReveal's defaults (arrow, shadow, responsive
  // position, flip and shift), then the tour's and the step's
  const finalPopoverProps = useResolvedPopoverProps({
    ...focusRevealDefaultProps.popoverProps,
    ...popoverProps,
  });

  return (
    <Popover opened={revealed && !!popoverContent} {...finalPopoverProps} withinPortal>
      <Popover.Target refProp="setReference">
        <ElementReference element={element} />
      </Popover.Target>
      <Popover.Dropdown
        aria-labelledby={labelId}
        {...popoverDropdownProps}
        className={[focusRevealClasses.dropdown, popoverDropdownProps?.className]
          .filter(Boolean)
          .join(' ')}
      >
        {popoverContent}
      </Popover.Dropdown>
    </Popover>
  );
}
