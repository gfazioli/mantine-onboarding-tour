import { type OnboardingTourFactory } from '@gfazioli/mantine-onboarding-tour';
import type { StylesApiData } from '../components/styles-api.types';

export const OnboardingTourStylesApi: StylesApiData<OnboardingTourFactory> = {
  selectors: {
    popoverContent: 'The styles applied to the popover content',
    stepCounter: 'The step counter, shown with `withStepCounter`',
    centered: 'The dialog of a step whose id matches no element, shown in the middle of the screen',
    beacon: 'A beacon in `mode="beacon"`: the button on a step target that opens the step',
    beaconPulse: 'The disc that pulses behind a beacon, hidden once visited',
  },
  vars: {
    beacon: {
      '--onboarding-tour-beacon-size':
        'Beacon diameter, `12px` by default; the halo, the pulse and the 24px pointer area follow it',
      '--onboarding-tour-beacon-color':
        'Beacon, pulse and visited ring color, the primary color by default (`beaconColor` prop)',
      '--onboarding-tour-beacon-z-index':
        'Beacon z-index, `199` by default: raise it for targets inside a Modal',
    },
  },
  modifiers: [
    { modifier: 'data-visited', selector: 'beacon', condition: 'Its step has been opened' },
    {
      modifier: 'data-hidden',
      selector: 'beacon',
      condition: 'A step is open, or `hideVisitedBeacons` and visited',
    },
  ],
};
