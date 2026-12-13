import {
  MantineColor,
  Portal,
  UnstyledButton,
  getThemeColor,
  useMantineTheme,
} from '@mantine/core';
import { useIsomorphicEffect } from '@mantine/hooks';
import React, { useEffect, useRef, useState } from 'react';
import type { OnboardingTourStep } from '../hooks/use-onboarding-tour/use-onboarding-tour';
import {
  ResponsiveProp,
  useResponsiveProp,
} from '../OnboardingTourFocusReveal/OnboardingTourFocusReveal';
import { getBeaconPosition, OnboardingTourBeaconPosition } from './get-beacon-position';

type GetStyles = (
  selector: 'beacon' | 'beaconPulse',
  options?: { style?: React.CSSProperties }
) => Record<string, any>;

interface BeaconProps {
  step: OnboardingTourStep;
  index: number;
  resolve: (step: OnboardingTourStep) => HTMLElement | null;
  position: ResponsiveProp<OnboardingTourBeaconPosition>;
  offset: ResponsiveProp<number>;
  visited: boolean;
  hidden: boolean;
  label: string;
  color?: string;
  rtl: boolean;
  tick: number;
  origin: React.RefObject<HTMLDivElement | null>;
  getStyles: GetStyles;
  onOpen: (index: number) => void;
}

function Beacon({
  step,
  index,
  resolve,
  position,
  offset,
  visited,
  hidden,
  label,
  color,
  rtl,
  tick,
  origin,
  getStyles,
  onOpen,
}: BeaconProps) {
  const resolvedPosition = useResponsiveProp<OnboardingTourBeaconPosition>(position, 'top-end');
  const resolvedOffset = useResponsiveProp<number>(offset, 0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [place, setPlace] = useState<{ x: number; y: number; visible: boolean } | null>(null);

  useIsomorphicEffect(() => {
    const element = resolve(step);
    const layer = origin.current;
    if (!element || !layer) {
      setPlace((previous) => (previous === null ? previous : null));
      return;
    }
    const layerRect = layer.getBoundingClientRect();
    const next = getBeaconPosition({
      rect: element.getBoundingClientRect(),
      position: resolvedPosition,
      offset: resolvedOffset,
      size: buttonRef.current?.offsetWidth || 12,
      rtl,
      style: window.getComputedStyle(element),
      viewport: { width: window.innerWidth, height: window.innerHeight },
    });
    // Relative to the layer, which scrolls with the page: a page scroll moves nothing here
    const placed = { x: next.x - layerRect.left, y: next.y - layerRect.top, visible: next.visible };
    setPlace((previous) =>
      previous &&
      previous.x === placed.x &&
      previous.y === placed.y &&
      previous.visible === placed.visible
        ? previous
        : placed
    );
    // `tick` changes on a nested scroll, a resize or a change of the page
  }, [tick, step, resolve, resolvedPosition, resolvedOffset, rtl, hidden, origin]);

  if (!place) {
    return null;
  }

  return (
    <UnstyledButton
      ref={buttonRef}
      {...getStyles('beacon', {
        style: {
          left: place.x,
          top: place.y,
          visibility: place.visible ? undefined : 'hidden',
          ...(color && ({ '--onboarding-tour-beacon-color': color } as React.CSSProperties)),
        },
      })}
      data-onboarding-tour-beacon={index}
      data-visited={visited || undefined}
      data-hidden={hidden || undefined}
      aria-label={label}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : 0}
      onClick={() => onOpen(index)}
    >
      <span {...getStyles('beaconPulse')} />
    </UnstyledButton>
  );
}

export interface OnboardingTourBeaconsProps {
  /** Ties the layer to its tour, for the focus that comes back to a beacon */
  layerId: string;
  tour: OnboardingTourStep[];
  resolve: (step: OnboardingTourStep) => HTMLElement | null;
  position: ResponsiveProp<OnboardingTourBeaconPosition>;
  offset: ResponsiveProp<number>;
  visited: number[];
  hideVisited: boolean;
  /** All beacons step aside: a step is open */
  hidden: boolean;
  label: (step: OnboardingTourStep, index: number, visited: boolean) => string;
  color?: MantineColor;
  rtl: boolean;
  getStyles: GetStyles;
  onOpen: (index: number) => void;
}

/**
 * The beacons of a tour in `mode="beacon"`: a pulsing button on each step's target, portalled to
 * the end of the page and placed on a layer that scrolls with it, so a page scroll costs nothing;
 * they are re-placed on a nested scroll, a resize and a change of the page.
 */
export function OnboardingTourBeacons({
  layerId,
  tour,
  resolve,
  position,
  offset,
  visited,
  hideVisited,
  hidden,
  label,
  color,
  rtl,
  getStyles,
  onOpen,
}: OnboardingTourBeaconsProps) {
  const theme = useMantineTheme();
  const layerRef = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  // While a step is open the beacons are hidden: nothing to place until they come back, when
  // `hidden` itself re-places them
  const hiddenRef = useRef(hidden);
  hiddenRef.current = hidden;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (hiddenRef.current) {
        return;
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setTick((value) => value + 1));
    };
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, []);

  const resolvedColor = color ? getThemeColor(color, theme) : undefined;

  return (
    <Portal>
      <div
        ref={layerRef}
        data-onboarding-tour-beacons={layerId}
        style={{ position: 'absolute', top: 0, left: 0, width: 0, height: 0 }}
      >
        {tour.map((step, index) => {
          if (step.withBeacon === false) {
            return null;
          }
          const isVisited = visited.includes(index);
          return (
            <Beacon
              key={step.id}
              step={step}
              index={index}
              resolve={resolve}
              position={step.beaconPosition ?? position}
              offset={step.beaconOffset ?? offset}
              visited={isVisited}
              hidden={hidden || (hideVisited && isVisited)}
              label={label(step, index, isVisited)}
              color={resolvedColor}
              rtl={rtl}
              tick={tick}
              origin={layerRef}
              getStyles={getStyles}
              onOpen={onOpen}
            />
          );
        })}
      </div>
    </Portal>
  );
}
