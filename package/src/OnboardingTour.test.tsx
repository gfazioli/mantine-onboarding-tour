import { render, screen } from '@mantine-tests/core';
import {
  Button,
  DirectionProvider,
  MantineProvider,
  Menu,
  Portal,
  TextInput,
  Title,
} from '@mantine/core';
import { act, fireEvent, renderHook, waitFor } from '@testing-library/react';
import React from 'react';
import { buildCutoutPath } from './hooks/use-cutout-rect/use-cutout-rect';
import {
  OnboardingTourController,
  OnboardingTourStep,
  useOnboardingTour,
} from './hooks/use-onboarding-tour/use-onboarding-tour';
import { OnboardingTour } from './OnboardingTour';
import {
  defaultProps as focusRevealDefaultProps,
  OnboardingTourFocusReveal,
} from './OnboardingTourFocusReveal/OnboardingTourFocusReveal';

const onboardingSteps: OnboardingTourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to the Onboarding Tour Component',
    content: 'This is a demo of the Onboarding Tour component.',
  },
  {
    id: 'my-button',
    title: 'Features',
    content: 'You can select any component by using the `data-onboarding-tour-id` attribute',
  },
  {
    id: 'third-step',
    title: 'Third step',
    content: 'This is the third step.',
  },
];

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MantineProvider>{children}</MantineProvider>
);

// ─── useOnboardingTour hook tests ───────────────────────────────────────────

describe('useOnboardingTour', () => {
  it('initializes with undefined currentStepIndex', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    expect(result.current.currentStepIndex).toBeUndefined();
    expect(result.current.currentStep).toBeUndefined();
    expect(result.current.selectedStepId).toBeUndefined();
  });

  it('startTour sets currentStepIndex to 0', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => {
      result.current.startTour();
    });

    expect(result.current.currentStepIndex).toBe(0);
    expect(result.current.currentStep).toBe(onboardingSteps[0]);
    expect(result.current.selectedStepId).toBe('welcome');
  });

  it('nextStep advances to the next step', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => result.current.startTour());
    act(() => result.current.nextStep());

    expect(result.current.currentStepIndex).toBe(1);
    expect(result.current.selectedStepId).toBe('my-button');
  });

  it('prevStep goes back to the previous step', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => result.current.startTour());
    act(() => result.current.nextStep());
    act(() => result.current.prevStep());

    expect(result.current.currentStepIndex).toBe(0);
    expect(result.current.selectedStepId).toBe('welcome');
  });

  it('nextStep on last step ends the tour (no loop)', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => result.current.startTour());
    act(() => result.current.nextStep()); // step 1
    act(() => result.current.nextStep()); // step 2
    act(() => result.current.nextStep()); // end

    expect(result.current.currentStepIndex).toBeUndefined();
    expect(result.current.currentStep).toBeUndefined();
  });

  it('prevStep on first step ends the tour (no loop)', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => result.current.startTour());
    act(() => result.current.prevStep()); // end

    expect(result.current.currentStepIndex).toBeUndefined();
  });

  it('endTour resets currentStepIndex to undefined', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => result.current.startTour());
    act(() => result.current.nextStep());
    act(() => result.current.endTour());

    expect(result.current.currentStepIndex).toBeUndefined();
    expect(result.current.currentStep).toBeUndefined();
  });

  it('loop: nextStep on last step wraps to first', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps, { loop: true }), {
      wrapper,
    });

    act(() => result.current.startTour());
    act(() => result.current.nextStep()); // 1
    act(() => result.current.nextStep()); // 2
    act(() => result.current.nextStep()); // wraps to 0

    expect(result.current.currentStepIndex).toBe(0);
    expect(result.current.selectedStepId).toBe('welcome');
  });

  it('loop: prevStep on first step wraps to last', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps, { loop: true }), {
      wrapper,
    });

    act(() => result.current.startTour());
    act(() => result.current.prevStep()); // wraps to last

    expect(result.current.currentStepIndex).toBe(2);
    expect(result.current.selectedStepId).toBe('third-step');
  });

  it('nextStep/prevStep are no-ops when tour is not started', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => result.current.nextStep());
    expect(result.current.currentStepIndex).toBeUndefined();

    act(() => result.current.prevStep());
    expect(result.current.currentStepIndex).toBeUndefined();
  });

  it('setCurrentStepIndex jumps to a specific step', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps), { wrapper });

    act(() => result.current.startTour());
    act(() => result.current.setCurrentStepIndex(2));

    expect(result.current.currentStepIndex).toBe(2);
    expect(result.current.selectedStepId).toBe('third-step');
  });

  // Callback tests

  it('calls onOnboardingTourStart on startTour', () => {
    const onStart = jest.fn();
    const { result } = renderHook(
      () => useOnboardingTour(onboardingSteps, { onOnboardingTourStart: onStart }),
      { wrapper }
    );

    act(() => result.current.startTour());
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('calls onOnboardingTourEnd when tour ends', () => {
    const onEnd = jest.fn();
    const { result } = renderHook(
      () => useOnboardingTour(onboardingSteps, { onOnboardingTourEnd: onEnd }),
      { wrapper }
    );

    act(() => result.current.startTour());
    act(() => result.current.endTour());
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('calls onOnboardingTourEnd when nextStep goes past the last step', () => {
    const onEnd = jest.fn();
    const { result } = renderHook(
      () => useOnboardingTour(onboardingSteps, { onOnboardingTourEnd: onEnd }),
      { wrapper }
    );

    act(() => result.current.startTour());
    act(() => result.current.nextStep());
    act(() => result.current.nextStep());
    act(() => result.current.nextStep()); // past last

    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('calls onOnboardingTourChange with correct step on navigation', () => {
    const onChange = jest.fn();
    const { result } = renderHook(
      () => useOnboardingTour(onboardingSteps, { onOnboardingTourChange: onChange }),
      { wrapper }
    );

    act(() => result.current.startTour());
    expect(onChange).toHaveBeenCalledWith(onboardingSteps[0]);

    act(() => result.current.nextStep());
    expect(onChange).toHaveBeenCalledWith(onboardingSteps[1]);

    act(() => result.current.prevStep());
    expect(onChange).toHaveBeenCalledWith(onboardingSteps[0]);
  });

  it('calls onOnboardingTourComplete when tour finishes last step', () => {
    const onComplete = jest.fn();
    const onEnd = jest.fn();
    const { result } = renderHook(
      () =>
        useOnboardingTour(onboardingSteps, {
          onOnboardingTourComplete: onComplete,
          onOnboardingTourEnd: onEnd,
        }),
      { wrapper }
    );

    act(() => result.current.startTour());
    act(() => result.current.nextStep());
    act(() => result.current.nextStep());
    act(() => result.current.nextStep()); // past last step

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('calls onOnboardingTourSkip when skipTour is called', () => {
    const onSkip = jest.fn();
    const onEnd = jest.fn();
    const onComplete = jest.fn();
    const { result } = renderHook(
      () =>
        useOnboardingTour(onboardingSteps, {
          onOnboardingTourSkip: onSkip,
          onOnboardingTourEnd: onEnd,
          onOnboardingTourComplete: onComplete,
        }),
      { wrapper }
    );

    act(() => result.current.startTour());
    act(() => result.current.nextStep()); // go to step 2
    act(() => result.current.skipTour()); // skip mid-tour

    expect(onSkip).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(onComplete).not.toHaveBeenCalled();
    expect(result.current.currentStepIndex).toBeUndefined();
  });

  it('endTour does not call onComplete or onSkip', () => {
    const onSkip = jest.fn();
    const onComplete = jest.fn();
    const onEnd = jest.fn();
    const { result } = renderHook(
      () =>
        useOnboardingTour(onboardingSteps, {
          onOnboardingTourSkip: onSkip,
          onOnboardingTourComplete: onComplete,
          onOnboardingTourEnd: onEnd,
        }),
      { wrapper }
    );

    act(() => result.current.startTour());
    act(() => result.current.endTour());

    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(onSkip).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('calls onOnboardingTourChange in loop mode on wrap-around', () => {
    const onChange = jest.fn();
    const { result } = renderHook(
      () => useOnboardingTour(onboardingSteps, { loop: true, onOnboardingTourChange: onChange }),
      { wrapper }
    );

    act(() => result.current.startTour());
    onChange.mockClear();

    // Go to last step
    act(() => result.current.nextStep());
    act(() => result.current.nextStep());

    // Wrap around to first
    act(() => result.current.nextStep());
    expect(onChange).toHaveBeenLastCalledWith(onboardingSteps[0]);

    // Wrap around backward to last
    act(() => result.current.prevStep());
    expect(onChange).toHaveBeenLastCalledWith(onboardingSteps[2]);
  });
});

// ─── useOnboardingTour generic type tests ───────────────────────────────────

describe('useOnboardingTour generics', () => {
  it('supports custom step properties via generic type', () => {
    type CustomStep = { icon: string; color: string };
    const customSteps: OnboardingTourStep<CustomStep>[] = [
      { id: 'step1', title: 'Step 1', icon: 'home', color: 'blue' },
      { id: 'step2', title: 'Step 2', icon: 'settings', color: 'red' },
    ];

    const { result } = renderHook(() => useOnboardingTour<CustomStep>(customSteps), { wrapper });

    act(() => result.current.startTour());

    expect(result.current.currentStep?.icon).toBe('home');
    expect(result.current.currentStep?.color).toBe('blue');
  });
});

// ─── OnboardingTour component tests ─────────────────────────────────────────

describe('OnboardingTour', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <OnboardingTour tour={onboardingSteps} started>
        <Title data-onboarding-tour-id="welcome" order={4}>
          A simple example of the Onboarding Tour component
        </Title>
        <Button data-onboarding-tour-id="my-button">See all testimonials</Button>
      </OnboardingTour>
    );
    expect(container).toBeTruthy();
  });

  it('renders children when tour is not started', () => {
    render(
      <OnboardingTour tour={onboardingSteps} started={false}>
        <Title data-onboarding-tour-id="welcome" order={4}>
          Welcome Title
        </Title>
      </OnboardingTour>
    );
    expect(screen.getByText('Welcome Title')).toBeInTheDocument();
  });

  it('renders children when tour is started', () => {
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Title data-onboarding-tour-id="welcome" order={4}>
          Welcome Title
        </Title>
      </OnboardingTour>
    );
    expect(screen.getByText('Welcome Title')).toBeInTheDocument();
  });

  it('has static components attached', () => {
    expect(OnboardingTour.FocusReveal).toBeDefined();
    expect(OnboardingTour.PopoverContent).toBeDefined();
    expect(OnboardingTour.Target).toBeDefined();
  });

  it('has displayName set', () => {
    expect(OnboardingTour.displayName).toBe('OnboardingTour');
  });
});

// ─── FocusReveal component tests ────────────────────────────────────────────

describe('FocusReveal', () => {
  it('renders children', () => {
    render(
      <OnboardingTourFocusReveal>
        <div>Child content</div>
      </OnboardingTourFocusReveal>
    );
    expect(screen.getByText('Child content')).toBeInTheDocument();
  });

  it('has displayName set', () => {
    expect(OnboardingTourFocusReveal.displayName).toBe('OnboardingTourFocusReveal');
  });

  it('has Group static component', () => {
    expect(OnboardingTourFocusReveal.Group).toBeDefined();
  });

  it('renders with defaultFocused=false without overlay', () => {
    const { container } = render(
      <OnboardingTourFocusReveal defaultFocused={false}>
        <div>Content</div>
      </OnboardingTourFocusReveal>
    );
    expect(container.querySelector('[data-onboarding-tour-focus-reveal-overlay]')).toBeNull();
  });
});

// ─── Popover dropdown sizing (issue #44) ────────────────────────────────────

describe('Popover dropdown sizing (#44)', () => {
  // The popover only opens once its target is in the viewport; the IntersectionObserver mock in
  // jsdom.mocks.cjs reports elements as visible so the dropdown mounts.
  const findDropdown = () =>
    waitFor(() => {
      const el = document.querySelector('.mantine-Popover-dropdown');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });

  it('applies the default width-cap class to the tour popover dropdown', async () => {
    // The default `max-width: 400px` ships as a CSS class (not inline `styles`) so it survives
    // consumer `styles.dropdown` overrides of other properties. CSS modules are mocked with
    // identity-obj-proxy, so the class token equals its key ('dropdown').
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    const dropdown = await findDropdown();
    expect(dropdown.classList.contains('dropdown')).toBe(true);
  });

  it('deep-merges tour-level and step-level popoverProps (step does not drop tour settings)', async () => {
    // The step overrides only `position`; the tour-level `styles.dropdown` must survive the merge
    // (a shallow spread would replace the whole popoverProps and lose it).
    const steps: OnboardingTourStep[] = [
      {
        id: 'welcome',
        title: 'Welcome',
        content: 'Content',
        focusRevealProps: { popoverProps: { position: 'top' } },
      },
    ];
    render(
      <OnboardingTour
        tour={steps}
        started
        focusRevealProps={{
          popoverProps: { styles: { dropdown: { backgroundColor: 'rgb(1, 2, 3)' } } },
        }}
      >
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    const dropdown = await findDropdown();
    expect(dropdown).toHaveStyle({ backgroundColor: 'rgb(1, 2, 3)' });
    // The default cap class is still applied alongside the consumer's styles override.
    expect(dropdown.classList.contains('dropdown')).toBe(true);
  });
});

// ─── Popover positioning defaults (issue #41) ───────────────────────────────

describe('Popover positioning defaults (#41)', () => {
  it('opts out of preventPositionChangeWhenVisible so the popover keeps re-positioning', () => {
    // Mantine 9.3 flipped Popover's `preventPositionChangeWhenVisible` default to `true` (pins the
    // side on open). The tour scrolls targets around, so it must keep flipping/shifting while a step
    // is visible — lock the opt-out here so it can't silently regress across Mantine versions.
    expect(
      (focusRevealDefaultProps.popoverProps as { preventPositionChangeWhenVisible?: boolean })
        ?.preventPositionChangeWhenVisible
    ).toBe(false);
  });
});

describe('Responsive popover props without base', () => {
  it("leaves the position to Popover's default below the first breakpoint", async () => {
    render(
      <OnboardingTour
        tour={[{ id: 'welcome', title: 'Welcome' }]}
        started
        focusRevealProps={{ popoverProps: { position: { sm: 'right' } } }}
      >
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
      </OnboardingTour>
    );
    const dropdown = await waitFor(() => {
      const el = document.querySelector('.mantine-Popover-dropdown');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });
    expect(dropdown).toHaveAttribute('data-position', 'bottom');
  });
});

// ─── Edge cases ─────────────────────────────────────────────────────────────

describe('Edge cases', () => {
  it('handles empty tour array', () => {
    const onStart = jest.fn();
    const { result } = renderHook(() => useOnboardingTour([], { onOnboardingTourStart: onStart }), {
      wrapper,
    });

    act(() => result.current.startTour());

    expect(result.current.currentStepIndex).toBeUndefined();
    expect(result.current.currentStep).toBeUndefined();
    expect(onStart).not.toHaveBeenCalled();
  });

  it('handles single step tour', () => {
    const singleStep: OnboardingTourStep[] = [{ id: 'only', title: 'Only step' }];
    const onEnd = jest.fn();
    const { result } = renderHook(
      () => useOnboardingTour(singleStep, { onOnboardingTourEnd: onEnd }),
      { wrapper }
    );

    act(() => result.current.startTour());
    expect(result.current.currentStepIndex).toBe(0);

    act(() => result.current.nextStep());
    expect(result.current.currentStepIndex).toBeUndefined();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('renders OnboardingTour with steps that have no matching children', () => {
    const { container } = render(
      <OnboardingTour tour={onboardingSteps} started>
        <Title order={4}>No matching data-onboarding-tour-id</Title>
      </OnboardingTour>
    );
    expect(container).toBeTruthy();
  });

  it('renders OnboardingTour with nested children', () => {
    const { container } = render(
      <OnboardingTour tour={onboardingSteps} started>
        <div>
          <div>
            <Title data-onboarding-tour-id="welcome" order={4}>
              Nested Title
            </Title>
          </div>
        </div>
      </OnboardingTour>
    );
    expect(container).toBeTruthy();
    expect(screen.getByText('Nested Title')).toBeInTheDocument();
  });
});

// ─── Cutout overlay tests ──────────────────────────────────────────────────

describe('buildCutoutPath', () => {
  it('generates a valid path string with outer and inner rects', () => {
    const path = buildCutoutPath(1024, 768, { x: 100, y: 200, width: 50, height: 30 }, 8, 8);
    expect(path).toContain('M0,0 H1024 V768 H0 Z');
    expect(path).toContain('Q');
    expect(path).toContain('Z');
  });

  it('clamps radius to half the smallest dimension', () => {
    const path = buildCutoutPath(1024, 768, { x: 100, y: 200, width: 10, height: 10 }, 0, 9999);
    // With width=10, height=10, padding=0: r = Math.min(9999, 5, 5) = 5
    // Inner rect starts at M105,200 (x + r = 100 + 5)
    expect(path).toContain('M105,200');
  });

  it('handles zero padding and zero radius', () => {
    const path = buildCutoutPath(800, 600, { x: 50, y: 50, width: 100, height: 100 }, 0, 0);
    expect(path).toContain('M0,0 H800 V600 H0 Z');
    // With r=0, the inner rect is a simple rectangle (Q commands degenerate)
    expect(path).toContain('M50,50');
  });
});

describe('Cutout overlay rendering', () => {
  it('renders overlay element when tour is started', () => {
    const { container } = render(
      <OnboardingTour tour={onboardingSteps} started>
        <Title data-onboarding-tour-id="welcome" order={4}>
          Welcome
        </Title>
      </OnboardingTour>
    );
    const overlay = container.querySelector('[data-onboarding-tour-overlay]');
    expect(overlay).toBeInTheDocument();
  });

  it('does not render overlay when tour is not started', () => {
    const { container } = render(
      <OnboardingTour tour={onboardingSteps} started={false}>
        <Title data-onboarding-tour-id="welcome" order={4}>
          Welcome
        </Title>
      </OnboardingTour>
    );
    const overlay = container.querySelector('[data-onboarding-tour-overlay]');
    expect(overlay).toBeNull();
  });

  it('accepts cutoutPadding and cutoutRadius props without errors', () => {
    const { container } = render(
      <OnboardingTour tour={onboardingSteps} started cutoutPadding={12} cutoutRadius={9999}>
        <Title data-onboarding-tour-id="welcome" order={4}>
          Welcome
        </Title>
      </OnboardingTour>
    );
    expect(container).toBeTruthy();
    const overlay = container.querySelector('[data-onboarding-tour-overlay]');
    expect(overlay).toBeInTheDocument();
  });

  it('accepts per-step cutoutPadding and cutoutRadius', () => {
    const stepsWithCutout: OnboardingTourStep[] = [
      {
        id: 'step1',
        title: 'Step 1',
        cutoutPadding: 4,
        cutoutRadius: 9999,
      },
      {
        id: 'step2',
        title: 'Step 2',
        // inherits tour-level defaults
      },
    ];
    const { container } = render(
      <OnboardingTour tour={stepsWithCutout} started cutoutPadding={16} cutoutRadius={16}>
        <Title data-onboarding-tour-id="step1" order={4}>
          Step 1
        </Title>
        <Button data-onboarding-tour-id="step2">Step 2</Button>
      </OnboardingTour>
    );
    expect(container).toBeTruthy();
  });
});

// ─── Keyboard navigation and accessibility ──────────────────────────────────

describe('Keyboard navigation', () => {
  function renderTour(props: Partial<React.ComponentProps<typeof OnboardingTour>> = {}) {
    const onChange = jest.fn();
    const onSkip = jest.fn();
    const onEnd = jest.fn();
    const onComplete = jest.fn();
    const utils = render(
      <OnboardingTour
        tour={onboardingSteps}
        started
        onOnboardingTourChange={onChange}
        onOnboardingTourSkip={onSkip}
        onOnboardingTourEnd={onEnd}
        onOnboardingTourComplete={onComplete}
        {...props}
      >
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Button data-onboarding-tour-id="my-button">Features</Button>
        <TextInput data-onboarding-tour-id="third-step" aria-label="Third" />
      </OnboardingTour>
    );
    return { ...utils, onChange, onSkip, onEnd, onComplete };
  }

  const lastStepId = (onChange: jest.Mock) => onChange.mock.calls.at(-1)?.[0]?.id;

  it('goes to the next step with ArrowRight and back with ArrowLeft', async () => {
    const { onChange } = renderTour();
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(lastStepId(onChange)).toBe('my-button'));

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));
  });

  it('does not end the tour with ArrowLeft on the first step', async () => {
    const { onChange, onEnd } = renderTour();
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(onEnd).not.toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('completes the tour with ArrowRight on the last step', async () => {
    const { onChange, onComplete, onEnd } = renderTour();
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(lastStepId(onChange)).toBe('my-button'));
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(lastStepId(onChange)).toBe('third-step'));

    fireEvent.keyDown(document.body, { key: 'ArrowRight' });
    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1));
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('leaves the arrows to a text field', async () => {
    const { onChange } = renderTour();
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(screen.getByLabelText('Third'), { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('ignores arrows with a modifier key', async () => {
    const { onChange } = renderTour();
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(window, { key: 'ArrowRight', shiftKey: true });
    fireEvent.keyDown(window, { key: 'ArrowRight', metaKey: true });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('can be turned off with withKeyboardNavigation={false}', async () => {
    const { onChange } = renderTour({ withKeyboardNavigation: false });
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('mirrors the arrows in RTL', async () => {
    const onChange = jest.fn();
    render(
      <DirectionProvider initialDirection="rtl">
        <OnboardingTour tour={onboardingSteps} started onOnboardingTourChange={onChange}>
          <Button data-onboarding-tour-id="welcome">Welcome</Button>
          <Button data-onboarding-tour-id="my-button">Features</Button>
        </OnboardingTour>
      </DirectionProvider>
    );
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    await waitFor(() => expect(lastStepId(onChange)).toBe('my-button'));
  });

  it('skips the tour with Escape', async () => {
    const { onChange, onSkip, onEnd } = renderTour();
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onSkip).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('keeps the tour open on Escape with closeOnEscape={false}', async () => {
    const { onChange, onSkip } = renderTour({ closeOnEscape: false });
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onSkip).not.toHaveBeenCalled();
  });

  it('leaves Escape to a control marked with data-mantine-stop-propagation', async () => {
    const { onChange, onSkip } = renderTour();
    await waitFor(() => expect(lastStepId(onChange)).toBe('welcome'));

    const input = screen.getByLabelText('Third');
    input.setAttribute('data-mantine-stop-propagation', 'true');
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(onSkip).not.toHaveBeenCalled();
  });

  // Mantine marks containers too (a Menu or Menubar dropdown), not only the focused control
  it('leaves Escape to an element inside a container marked with data-mantine-stop-propagation', async () => {
    const onSkip = jest.fn();
    render(
      <OnboardingTour tour={onboardingSteps} started onOnboardingTourSkip={onSkip}>
        <div data-onboarding-tour-id="welcome">
          <div data-mantine-stop-propagation="true">
            <button type="button">Inside</button>
          </div>
        </div>
      </OnboardingTour>
    );
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toBeInTheDocument()
    );

    fireEvent.keyDown(screen.getByRole('button', { name: 'Inside' }), { key: 'Escape' });
    expect(onSkip).not.toHaveBeenCalled();
  });

  it('closes an open Menu in a step with the first Escape and skips the tour with the second', async () => {
    const onSkip = jest.fn();
    render(
      <OnboardingTour tour={onboardingSteps} started onOnboardingTourSkip={onSkip}>
        <div data-onboarding-tour-id="welcome">
          <Menu withinPortal={false}>
            <Menu.Target>
              <Button>Open menu</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item>Rename</Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </div>
      </OnboardingTour>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    const item = await screen.findByRole('menuitem', { name: 'Rename' });

    fireEvent.keyDown(item, { key: 'Escape' });
    expect(onSkip).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(screen.queryByRole('menuitem', { name: 'Rename' })).not.toBeInTheDocument()
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onSkip).toHaveBeenCalledTimes(1);
  });
});

describe('Overlay click', () => {
  it('does not skip the tour by default', async () => {
    const onSkip = jest.fn();
    const { container } = render(
      <OnboardingTour tour={onboardingSteps} started onOnboardingTourSkip={onSkip}>
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
      </OnboardingTour>
    );
    const overlay = await waitFor(() => {
      const el = container.querySelector('[data-onboarding-tour-overlay]');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });
    fireEvent.click(overlay);
    expect(onSkip).not.toHaveBeenCalled();
  });

  it('skips the tour with closeOnOverlayClick', async () => {
    const onSkip = jest.fn();
    const { container } = render(
      <OnboardingTour
        tour={onboardingSteps}
        started
        closeOnOverlayClick
        onOnboardingTourSkip={onSkip}
      >
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
      </OnboardingTour>
    );
    const overlay = await waitFor(() => {
      const el = container.querySelector('[data-onboarding-tour-overlay]');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });
    fireEvent.click(overlay);
    expect(onSkip).toHaveBeenCalledTimes(1);
  });
});

describe('Step popover accessibility', () => {
  const findDialog = () =>
    waitFor(() => {
      const el = document.querySelector('.mantine-Popover-dropdown');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });

  it('is a dialog named by the step title and described by the step content', async () => {
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    const dialog = await findDialog();
    expect(dialog).toHaveAttribute('role', 'dialog');

    const title = document.getElementById(dialog.getAttribute('aria-labelledby')!);
    const content = document.getElementById(dialog.getAttribute('aria-describedby')!);
    expect(title).toHaveTextContent(onboardingSteps[0].title as string);
    expect(content).toHaveTextContent(onboardingSteps[0].content as string);
  });

  it('keeps the Popover default name when the step has no title', async () => {
    render(
      <OnboardingTour tour={[{ id: 'welcome', content: 'Only content' }]} started>
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    const dialog = await findDialog();
    const labelledBy = dialog.getAttribute('aria-labelledby');
    // Mantine points it at the target, which carries the matching id
    expect(labelledBy).toBeTruthy();
    expect(document.getElementById(labelledBy!)).toHaveTextContent('Target');
  });

  it('moves the focus into the step popover', async () => {
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());
  });

  it('leaves the focus alone with withAutoFocus={false}', async () => {
    render(
      <OnboardingTour tour={onboardingSteps} started withAutoFocus={false}>
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    const dialog = await findDialog();
    expect(dialog).not.toHaveFocus();
  });

  it('gives the focus back to the element that started the tour', async () => {
    function Demo() {
      const [started, setStarted] = React.useState(false);
      return (
        <OnboardingTour
          tour={onboardingSteps}
          started={started}
          onOnboardingTourEnd={() => setStarted(false)}
        >
          <Button onClick={() => setStarted(true)}>Start</Button>
          <Button data-onboarding-tour-id="welcome">Target</Button>
        </OnboardingTour>
      );
    }
    render(<Demo />);
    const start = screen.getByRole('button', { name: 'Start' });
    start.focus();
    fireEvent.click(start);

    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(start).toHaveFocus());
  });

  it('renders a step counter announced to screen readers', async () => {
    render(
      <OnboardingTour tour={onboardingSteps} started withStepCounter>
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    await findDialog();
    const counter = screen.getByText('1 of 3');
    expect(counter).toHaveAttribute('aria-live', 'polite');
  });

  it('formats the step counter with stepCounterLabel', async () => {
    render(
      <OnboardingTour
        tour={onboardingSteps}
        started
        withStepCounter
        stepCounterLabel={(current, total) => `Step ${current}/${total}`}
      >
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    await findDialog();
    expect(screen.getByText('Step 1/3')).toBeInTheDocument();
  });

  it('renders no step counter by default', async () => {
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Button data-onboarding-tour-id="welcome">Target</Button>
      </OnboardingTour>
    );
    await findDialog();
    expect(screen.queryByText('1 of 3')).not.toBeInTheDocument();
  });
});

describe('Steps without a target', () => {
  const findCentered = () =>
    waitFor(() => {
      const el = document.querySelector('[data-onboarding-tour-centered]');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });

  it('shows a step whose id matches no element in the middle of the screen', async () => {
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Button data-onboarding-tour-id="my-button">Features</Button>
      </OnboardingTour>
    );
    const centered = await findCentered();
    expect(centered).toHaveAttribute('role', 'dialog');
    expect(centered).toHaveTextContent(onboardingSteps[0].title as string);
    const title = document.getElementById(centered.getAttribute('aria-labelledby')!);
    expect(title).toHaveTextContent(onboardingSteps[0].title as string);
    await waitFor(() => expect(centered).toHaveFocus());
  });

  it('moves on to a targeted step from a centered one', async () => {
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Button data-onboarding-tour-id="my-button">Features</Button>
      </OnboardingTour>
    );
    await findCentered();
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() =>
      expect(document.querySelector('[data-onboarding-tour-centered]')).not.toBeInTheDocument()
    );
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toHaveTextContent(
        onboardingSteps[1].title as string
      )
    );
  });

  it('does not center a step that has an OnboardingTour.Target', async () => {
    function Outside() {
      return (
        <OnboardingTour.Target id="welcome">
          <Button>Outside</Button>
        </OnboardingTour.Target>
      );
    }
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <Outside />
      </OnboardingTour>
    );
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toBeInTheDocument()
    );
    expect(document.querySelector('[data-onboarding-tour-centered]')).not.toBeInTheDocument();
  });
});

describe('Children across the tour lifecycle', () => {
  function Counter() {
    const [count, setCount] = React.useState(0);
    return <Button onClick={() => setCount((c) => c + 1)}>Count {count}</Button>;
  }

  function Demo() {
    const [started, setStarted] = React.useState(false);
    return (
      <OnboardingTour
        tour={onboardingSteps}
        started={started}
        onOnboardingTourEnd={() => setStarted(false)}
      >
        <Counter />
        <Button onClick={() => setStarted(true)}>Start</Button>
        <div>
          <Button data-onboarding-tour-id="welcome">Welcome</Button>
          <Button data-onboarding-tour-id="my-button">Features</Button>
        </div>
      </OnboardingTour>
    );
  }

  it('keeps the state of the children when the tour starts, changes step and ends', async () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole('button', { name: 'Count 0' }));
    expect(screen.getByRole('button', { name: 'Count 1' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toBeInTheDocument()
    );
    expect(screen.getByRole('button', { name: 'Count 1' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toHaveTextContent(
        onboardingSteps[1].title as string
      )
    );
    expect(screen.getByRole('button', { name: 'Count 1' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() =>
      expect(document.querySelector('[data-onboarding-tour-overlay]')).not.toBeInTheDocument()
    );
    expect(screen.getByRole('button', { name: 'Count 1' })).toBeInTheDocument();
  });

  it('passes render-prop children through untouched', () => {
    function RenderProp({ children }: { children: (value: string) => React.ReactNode }) {
      return <>{children('from render prop')}</>;
    }
    render(
      <OnboardingTour tour={onboardingSteps} started>
        <RenderProp>{(value) => <span>{value}</span>}</RenderProp>
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
      </OnboardingTour>
    );
    expect(screen.getByText('from render prop')).toBeInTheDocument();
  });
});

describe('Review follow-ups (#56)', () => {
  it('gives the focus back after a restart through the controller', async () => {
    let controller: OnboardingTourController | undefined;
    render(
      <>
        <Button>Again</Button>
        <OnboardingTour
          tour={onboardingSteps}
          started
          header={(ctrl: OnboardingTourController) => {
            controller = ctrl;
            return null;
          }}
        >
          <Button data-onboarding-tour-id="welcome">Target</Button>
        </OnboardingTour>
      </>
    );
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toBeInTheDocument()
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() =>
      expect(document.querySelector('[data-onboarding-tour-overlay]')).not.toBeInTheDocument()
    );

    // `started` is still true: the tour comes back through the controller, not the prop
    const again = screen.getByRole('button', { name: 'Again' });
    again.focus();
    act(() => controller!.startTour());
    const dialog = await waitFor(() => {
      const el = document.querySelector('.mantine-Popover-dropdown');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });
    await waitFor(() => expect(dialog).toHaveFocus());

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(again).toHaveFocus());
  });

  it('never flashes the centered fallback for a Target that mounts with its step', async () => {
    const seen: string[] = [];
    const observer = new MutationObserver((records) => {
      records.forEach((r) =>
        r.addedNodes.forEach((n) => {
          if (
            n instanceof HTMLElement &&
            (n.matches('[data-onboarding-tour-centered]') ||
              n.querySelector('[data-onboarding-tour-centered]'))
          ) {
            seen.push('centered');
          }
        })
      );
    });
    observer.observe(document.body, { childList: true, subtree: true });

    function Outside() {
      return (
        <OnboardingTour.Target id="welcome">
          <Button>Outside</Button>
        </OnboardingTour.Target>
      );
    }
    function Demo() {
      const [stepId, setStepId] = React.useState<string>();
      return (
        <OnboardingTour
          tour={onboardingSteps}
          started
          onOnboardingTourChange={(s) => setStepId(s.id)}
        >
          {stepId === 'welcome' && <Outside />}
          <Button data-onboarding-tour-id="my-button">Features</Button>
        </OnboardingTour>
      );
    }
    render(<Demo />);
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toHaveTextContent(
        onboardingSteps[0].title as string
      )
    );
    observer.disconnect();
    expect(seen).toEqual([]);
  });
});

// ─── Controlled step (#60) ──────────────────────────────────────────────────

// `@mantine-tests/core`'s `rerender` remounts the tree: props change through state instead
function renderWithProps(
  initial: Partial<React.ComponentProps<typeof OnboardingTour>>,
  children: React.ReactNode
) {
  const setPropsRef: {
    current: (props: Partial<React.ComponentProps<typeof OnboardingTour>>) => void;
  } = { current: () => {} };
  function Harness() {
    const [props, setProps] = React.useState(initial);
    setPropsRef.current = setProps;
    return (
      <OnboardingTour tour={onboardingSteps} started {...props}>
        {children}
      </OnboardingTour>
    );
  }
  const utils = render(<Harness />);
  return {
    ...utils,
    setProps: (props: Partial<React.ComponentProps<typeof OnboardingTour>>) =>
      act(() => setPropsRef.current(props)),
  };
}

describe('Controlled and uncontrolled step', () => {
  const dialogText = () => document.querySelector('.mantine-Popover-dropdown')?.textContent ?? '';
  const children = (
    <>
      <Button data-onboarding-tour-id="welcome">Welcome</Button>
      <Button data-onboarding-tour-id="my-button">Features</Button>
      <Button data-onboarding-tour-id="third-step">Third</Button>
    </>
  );

  it('starts an uncontrolled tour from defaultStep', async () => {
    const onChange = jest.fn();
    render(
      <OnboardingTour
        tour={onboardingSteps}
        started
        defaultStep={1}
        onOnboardingTourChange={onChange}
      >
        {children}
      </OnboardingTour>
    );
    await waitFor(() => expect(dialogText()).toContain('Features'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].id).toBe('my-button');
  });

  it('calls onStepChange on navigation in uncontrolled mode, never on start or end', async () => {
    const onStepChange = jest.fn();
    render(
      <OnboardingTour tour={onboardingSteps} started onStepChange={onStepChange}>
        {children}
      </OnboardingTour>
    );
    await waitFor(() => expect(dialogText()).toContain('Welcome'));
    expect(onStepChange).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(dialogText()).toContain('Features'));
    expect(onStepChange).toHaveBeenLastCalledWith(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onStepChange).toHaveBeenCalledTimes(1);
  });

  it('shows the controlled step and asks the parent to move', async () => {
    const onStepChange = jest.fn();
    const onChange = jest.fn();
    const { setProps } = renderWithProps(
      { step: 1, onStepChange, onOnboardingTourChange: onChange },
      children
    );
    await waitFor(() => expect(dialogText()).toContain('Features'));

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onStepChange).toHaveBeenLastCalledWith(2);
    // The parent has not applied it: the tour stays where it is
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(dialogText()).toContain('Features');

    setProps({ step: 2, onStepChange, onOnboardingTourChange: onChange });
    await waitFor(() => expect(dialogText()).toContain('Third step'));
    expect(onChange.mock.calls.map((c) => c[0].id)).toEqual(['my-button', 'third-step']);
  });

  it('resumes a tour from a stored step', async () => {
    function Demo() {
      const [step, setStep] = React.useState(2);
      return (
        <OnboardingTour tour={onboardingSteps} started step={step} onStepChange={setStep}>
          {children}
        </OnboardingTour>
      );
    }
    render(<Demo />);
    await waitFor(() => expect(dialogText()).toContain('Third step'));
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    await waitFor(() => expect(dialogText()).toContain('Features'));
  });

  it('clamps an out-of-range controlled step', async () => {
    const { setProps } = renderWithProps({ step: 10 }, children);
    await waitFor(() => expect(dialogText()).toContain('Third step'));

    setProps({ step: -3 });
    await waitFor(() => expect(dialogText()).toContain('Welcome'));
  });

  it('keeps the controller working on a controlled tour', () => {
    const onStepChange = jest.fn();
    const { result } = renderHook(
      () => useOnboardingTour(onboardingSteps, { step: 0, onStepChange }),
      { wrapper }
    );
    act(() => result.current.startTour());
    expect(result.current.currentStepIndex).toBe(0);

    act(() => result.current.setCurrentStepIndex(2));
    expect(onStepChange).toHaveBeenLastCalledWith(2);
    expect(result.current.currentStepIndex).toBe(0);

    act(() => result.current.nextStep());
    expect(onStepChange).toHaveBeenLastCalledWith(1);
  });

  it('restarts an uncontrolled tour from defaultStep after it ended', () => {
    const { result } = renderHook(() => useOnboardingTour(onboardingSteps, { defaultStep: 1 }), {
      wrapper,
    });
    act(() => result.current.startTour());
    act(() => result.current.nextStep());
    expect(result.current.currentStepIndex).toBe(2);
    act(() => result.current.endTour());
    act(() => result.current.startTour());
    expect(result.current.currentStepIndex).toBe(1);
  });
});

// ─── Step open / close callbacks (#61) ──────────────────────────────────────

describe('onStepOpen and onStepClose', () => {
  function setup(props: Partial<React.ComponentProps<typeof OnboardingTour>> = {}) {
    const events: string[] = [];
    const tour: OnboardingTourStep[] = onboardingSteps.map((s) => ({
      ...s,
      onStepOpen: () => events.push(`step-open:${s.id}`),
      onStepClose: () => events.push(`step-close:${s.id}`),
    }));
    const utils = render(
      <OnboardingTour
        tour={tour}
        started
        onStepOpen={(i) => events.push(`open:${i}`)}
        onStepClose={(i) => events.push(`close:${i}`)}
        {...props}
      >
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Button data-onboarding-tour-id="my-button">Features</Button>
        <Button data-onboarding-tour-id="third-step">Third</Button>
      </OnboardingTour>
    );
    return { ...utils, events };
  }

  it('opens the first step when the tour starts', async () => {
    const { events } = setup();
    await waitFor(() => expect(events).toEqual(['open:0', 'step-open:welcome']));
  });

  it('closes the old step before opening the new one, once per transition', async () => {
    const { events } = setup();
    await waitFor(() => expect(events).toHaveLength(2));
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(events).toHaveLength(6));
    expect(events.slice(2)).toEqual([
      'close:0',
      'step-close:welcome',
      'open:1',
      'step-open:my-button',
    ]);
    // nothing more fires on later renders
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(events).toHaveLength(6);
  });

  it.each([
    ['Skip', () => fireEvent.click(screen.getByText('Skip'))],
    ['Escape', () => fireEvent.keyDown(window, { key: 'Escape' })],
    [
      'an overlay click',
      () => fireEvent.click(document.querySelector('[data-onboarding-tour-overlay]')!),
    ],
  ])('closes the current step when the tour ends with %s', async (_name, end) => {
    const { events } = setup({ closeOnOverlayClick: true });
    await waitFor(() => expect(events).toHaveLength(2));
    end();
    await waitFor(() =>
      expect(events).toEqual(['open:0', 'step-open:welcome', 'close:0', 'step-close:welcome'])
    );
  });

  it('closes the step before the tour reports its end', async () => {
    const { events } = setup({
      onOnboardingTourSkip: () => events.push('skip'),
      onOnboardingTourEnd: () => events.push('end'),
    });
    await waitFor(() => expect(events).toHaveLength(2));
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(events.slice(2)).toEqual(['close:0', 'step-close:welcome', 'skip', 'end']);
  });

  it('closes the open step when the tour unmounts', async () => {
    const { events, unmount } = setup();
    await waitFor(() => expect(events).toHaveLength(2));
    unmount();
    expect(events.slice(2)).toEqual(['close:0', 'step-close:welcome']);
  });

  it('reports nothing twice under StrictMode', async () => {
    const events: string[] = [];
    render(
      <React.StrictMode>
        <OnboardingTour
          tour={onboardingSteps}
          started
          onStepOpen={(i) => events.push(`open:${i}`)}
          onStepClose={(i) => events.push(`close:${i}`)}
        >
          <Button data-onboarding-tour-id="welcome">Welcome</Button>
        </OnboardingTour>
      </React.StrictMode>
    );
    await waitFor(() => expect(events).toEqual(['open:0']));
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(events).toEqual(['open:0']);
  });

  it('closes the last step when the tour completes', async () => {
    const { events } = setup({ defaultStep: 2 });
    await waitFor(() => expect(events).toEqual(['open:2', 'step-open:third-step']));
    fireEvent.click(screen.getByRole('button', { name: 'End' }));
    await waitFor(() => expect(events.slice(2)).toEqual(['close:2', 'step-close:third-step']));
  });

  it('restarts clean after started turns false with a step open', async () => {
    const events: string[] = [];
    const handlers = {
      onStepOpen: (i: number) => events.push(`open:${i}`),
      onStepClose: (i: number) => events.push(`close:${i}`),
    };
    const { setProps } = renderWithProps(
      handlers,
      <>
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Button data-onboarding-tour-id="my-button">Features</Button>
        <Button data-onboarding-tour-id="third-step">Third</Button>
      </>
    );
    await waitFor(() => expect(events).toEqual(['open:0']));
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(events).toEqual(['open:0', 'close:0', 'open:1']));
    setProps({ ...handlers, started: false });
    await waitFor(() => expect(events.at(-1)).toBe('close:1'));
    setProps({ ...handlers, started: true });
    await waitFor(() => expect(events.at(-1)).toBe('open:0'));
    expect(events).toEqual(['open:0', 'close:0', 'open:1', 'close:1', 'open:0']);
  });

  it('closes the open step when started turns false', async () => {
    const events: string[] = [];
    const { setProps } = renderWithProps(
      { onStepClose: (i) => events.push(`close:${i}`) },
      <Button data-onboarding-tour-id="welcome">Welcome</Button>
    );
    await waitFor(() =>
      expect(document.querySelector('.mantine-Popover-dropdown')).toBeInTheDocument()
    );
    setProps({ started: false, onStepClose: (i) => events.push(`close:${i}`) });
    await waitFor(() => expect(events).toEqual(['close:0']));
  });
});

// ─── Focus trap (#63) ───────────────────────────────────────────────────────

describe('Focus trap', () => {
  const findDialog = () =>
    waitFor(() => {
      const el = document.querySelector('.mantine-Popover-dropdown');
      expect(el).toBeInTheDocument();
      return el as HTMLElement;
    });
  const tab = (shiftKey = false) =>
    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Tab', shiftKey });
  const name = () =>
    document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent;

  function renderTour(props: Partial<React.ComponentProps<typeof OnboardingTour>> = {}) {
    return render(
      <>
        <Button>Outside</Button>
        <OnboardingTour
          tour={[{ id: 'welcome', title: 'Welcome' }]}
          started
          withStepper={false}
          {...props}
        >
          <Button data-onboarding-tour-id="welcome">Target</Button>
        </OnboardingTour>
      </>
    );
  }

  it('cycles Tab through the popover and the interactive target', async () => {
    renderTour();
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());

    const seen: (string | null | undefined)[] = [];
    for (let i = 0; i < 4; i += 1) {
      tab();
      seen.push(name());
    }
    expect(seen).toEqual(['Skip', 'End', 'Target', 'Skip']);
  });

  it('keeps an OnboardingTour.Target inside a portal in the cycle', async () => {
    render(
      <OnboardingTour tour={[{ id: 'welcome', title: 'Welcome' }]} started withStepper={false}>
        <Portal>
          <OnboardingTour.Target id="welcome">
            <Button>Target</Button>
          </OnboardingTour.Target>
        </Portal>
      </OnboardingTour>
    );
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());

    const seen: (string | null | undefined)[] = [];
    for (let i = 0; i < 4; i += 1) {
      tab();
      seen.push(name());
    }
    expect(seen).toEqual(['Skip', 'End', 'Target', 'Skip']);
  });

  it('leaves a standalone FocusReveal out when the target is a marked child in a portal', async () => {
    render(
      <>
        <OnboardingTour.FocusReveal focused>
          <Button>Highlighted elsewhere</Button>
        </OnboardingTour.FocusReveal>
        <OnboardingTour tour={[{ id: 'welcome', title: 'Welcome' }]} started withStepper={false}>
          <Portal>
            <Button data-onboarding-tour-id="welcome">Target</Button>
          </Portal>
        </OnboardingTour>
      </>
    );
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());

    const seen: (string | null | undefined)[] = [];
    for (let i = 0; i < 4; i += 1) {
      tab();
      seen.push(name());
    }
    expect(seen).toEqual(['Skip', 'End', 'Target', 'Skip']);
  });

  it('cycles Shift+Tab the other way', async () => {
    renderTour();
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());

    const seen: (string | null | undefined)[] = [];
    for (let i = 0; i < 4; i += 1) {
      tab(true);
      seen.push(name());
    }
    expect(seen).toEqual(['Target', 'End', 'Skip', 'Target']);
  });

  it('leaves out a target blocked by disableTargetInteraction', async () => {
    renderTour({ focusRevealProps: { disableTargetInteraction: true } });
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());

    const seen: (string | null | undefined)[] = [];
    for (let i = 0; i < 3; i += 1) {
      tab();
      seen.push(name());
    }
    expect(seen).toEqual(['Skip', 'End', 'Skip']);
  });

  it('brings the focus back from outside the step', async () => {
    renderTour({ withAutoFocus: false });
    await findDialog();
    screen.getByRole('button', { name: 'Outside' }).focus();
    tab();
    expect(name()).toBe('Skip');
  });

  it('traps the focus inside a centered step', async () => {
    render(
      <>
        <Button>Outside</Button>
        <OnboardingTour tour={[{ id: 'nowhere', title: 'Centered' }]} started withStepper={false}>
          <div />
        </OnboardingTour>
      </>
    );
    await waitFor(() =>
      expect(document.querySelector('[data-onboarding-tour-centered]')).toHaveFocus()
    );
    tab();
    expect(name()).toBe('Skip');
    tab();
    expect(name()).toBe('End');
    tab();
    expect(name()).toBe('Skip');
  });

  it('leaves a standalone FocusReveal out of a centered step', async () => {
    render(
      <>
        <OnboardingTour.FocusReveal focused>
          <Button>Highlighted elsewhere</Button>
        </OnboardingTour.FocusReveal>
        <OnboardingTour tour={[{ id: 'nowhere', title: 'Centered' }]} started withStepper={false}>
          <div />
        </OnboardingTour>
      </>
    );
    await waitFor(() =>
      expect(document.querySelector('[data-onboarding-tour-centered]')).toHaveFocus()
    );
    const seen: (string | null | undefined)[] = [];
    for (let i = 0; i < 3; i += 1) {
      tab();
      seen.push(name());
    }
    expect(seen).toEqual(['Skip', 'End', 'Skip']);
  });

  it('moves past a control that refuses the focus (hidden by an ancestor)', async () => {
    render(
      <OnboardingTour tour={[{ id: 'form', title: 'Form' }]} started withStepper={false}>
        <div data-onboarding-tour-id="form">
          <input aria-label="One" />
          <input aria-label="In a closed panel" />
          <input aria-label="Three" />
        </div>
      </OnboardingTour>
    );
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());
    // A browser does nothing on focus() under display: none; jsdom focuses it anyway
    const hidden = screen.getByLabelText('In a closed panel');
    hidden.focus = () => {};

    const seen: (string | null | undefined)[] = [];
    for (let i = 0; i < 4; i += 1) {
      tab();
      seen.push(name());
    }
    expect(seen).toEqual(['Skip', 'End', 'One', 'Three']);
    tab(true);
    expect(name()).toBe('One');
  });

  it('can be turned off with trapFocus={false}', async () => {
    renderTour({ trapFocus: false });
    const dialog = await findDialog();
    await waitFor(() => expect(dialog).toHaveFocus());
    const notPrevented = fireEvent.keyDown(dialog, { key: 'Tab' });
    expect(notPrevented).toBe(true);
    expect(dialog).toHaveFocus();
  });
});

// ─── Targets by selector or ref (#58) ───────────────────────────────────────

describe('Step targets by selector or ref', () => {
  const dialog = () => document.querySelector('.mantine-Popover-dropdown');
  const centered = () => document.querySelector('[data-onboarding-tour-centered]');

  it('highlights an element outside the tour children by selector', async () => {
    const onEnd = jest.fn();
    render(
      <>
        <Button id="outside">Outside</Button>
        <OnboardingTour
          tour={[{ id: 'a', target: '#outside', title: 'From a selector' }]}
          started
          onOnboardingTourEnd={onEnd}
        >
          <div />
        </OnboardingTour>
      </>
    );
    await waitFor(() => expect(dialog()).toHaveTextContent('From a selector'));
    const outside = screen.getByRole('button', { name: 'Outside' });
    expect(outside).toHaveAttribute('data-onboarding-tour-focus-reveal-focused', 'true');
    // The cutout finds the marked element
    await waitFor(() =>
      expect(
        (document.querySelector('[data-onboarding-tour-overlay]') as HTMLElement).style.clipPath
      ).toContain('path(evenodd')
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onEnd).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(outside).not.toHaveAttribute('data-onboarding-tour-focus-reveal-focused')
    );
    expect(outside).not.toHaveAttribute('data-onboarding-tour-focus-reveal-mode');
  });

  it('gives a selector step the same popover as a wrapped one (arrow included)', async () => {
    render(
      <>
        <Button id="outside">Outside</Button>
        <OnboardingTour
          tour={[
            { id: 'inside', title: 'Wrapped' },
            { id: 'a', target: '#outside', title: 'From a selector' },
          ]}
          started
        >
          <Button data-onboarding-tour-id="inside">Inside</Button>
        </OnboardingTour>
      </>
    );
    await waitFor(() => expect(dialog()).toHaveTextContent('Wrapped'));
    const wrappedArrow = !!dialog()!.querySelector('.mantine-Popover-arrow');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(dialog()).toHaveTextContent('From a selector'));
    expect(wrappedArrow).toBe(true);
    expect(dialog()!.querySelector('.mantine-Popover-arrow')).toBeInTheDocument();
  });

  it('names an untitled step by its element, and leaves the element as it was', async () => {
    render(
      <>
        <button type="button" className="no-id">
          Billing
        </button>
        <button type="button" id="has-id">
          Profile
        </button>
        <OnboardingTour
          tour={[
            { id: 'a', target: '.no-id', content: 'No title here' },
            { id: 'b', target: '#has-id', content: 'Nor here' },
          ]}
          started
        >
          <div />
        </OnboardingTour>
      </>
    );
    const billing = screen.getByRole('button', { name: 'Billing' });
    await waitFor(() => expect(dialog()).toHaveTextContent('No title here'));
    await waitFor(() => expect(billing.id).not.toBe(''));
    expect(screen.getByRole('dialog')).toHaveAccessibleName('Billing');

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(dialog()).toHaveTextContent('Nor here'));
    await waitFor(() => expect(screen.getByRole('dialog')).toHaveAccessibleName('Profile'));
    expect(billing).not.toHaveAttribute('id');
    expect(screen.getByRole('button', { name: 'Profile' }).id).toBe('has-id');
  });

  it('highlights an element by ref', async () => {
    function Demo() {
      const ref = React.useRef<HTMLButtonElement>(null);
      return (
        <>
          <Button ref={ref}>Referenced</Button>
          <OnboardingTour tour={[{ id: 'a', target: ref, title: 'From a ref' }]} started>
            <div />
          </OnboardingTour>
        </>
      );
    }
    render(<Demo />);
    await waitFor(() => expect(dialog()).toHaveTextContent('From a ref'));
    expect(screen.getByRole('button', { name: 'Referenced' })).toHaveAttribute(
      'data-onboarding-tour-focus-reveal-focused',
      'true'
    );
  });

  it('waits for an element that mounts after the step opens', async () => {
    function Late() {
      const [mounted, setMounted] = React.useState(false);
      React.useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 80);
        return () => clearTimeout(timer);
      }, []);
      return mounted ? <Button className="late">Late</Button> : null;
    }
    render(
      <>
        <Late />
        <OnboardingTour tour={[{ id: 'a', target: '.late', title: 'Arrived' }]} started>
          <div />
        </OnboardingTour>
      </>
    );
    // Nothing while waiting: neither a popover nor the centered fallback
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(dialog()).not.toBeInTheDocument();
    expect(centered()).not.toBeInTheDocument();

    await waitFor(() => expect(dialog()).toHaveTextContent('Arrived'));
    expect(screen.getByRole('button', { name: 'Late' })).toHaveAttribute(
      'data-onboarding-tour-focus-reveal-focused',
      'true'
    );
  });

  it('waits for an element that starts to match by an attribute', async () => {
    render(
      <>
        <Button id="panel" data-state="closed">
          Panel
        </Button>
        <OnboardingTour
          tour={[{ id: 'a', target: '#panel[data-state="open"]', title: 'Open now' }]}
          started
        >
          <div />
        </OnboardingTour>
      </>
    );
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(dialog()).not.toBeInTheDocument();
    act(() => screen.getByRole('button', { name: 'Panel' }).setAttribute('data-state', 'open'));
    await waitFor(() => expect(dialog()).toHaveTextContent('Open now'));
  });

  it('falls back to the middle of the screen when the element never mounts', async () => {
    render(
      <OnboardingTour
        tour={[{ id: 'a', target: '#nowhere', title: 'Lost' }]}
        started
        targetTimeout={40}
      >
        <div />
      </OnboardingTour>
    );
    await waitFor(() => expect(centered()).toHaveTextContent('Lost'));
  });

  it('skips a step whose element never mounts with targetFallback="skip"', async () => {
    const onChange = jest.fn();
    render(
      <OnboardingTour
        tour={[
          { id: 'a', target: '#nowhere', title: 'Lost' },
          { id: 'b', title: 'Found' },
        ]}
        started
        targetTimeout={40}
        targetFallback="skip"
        onOnboardingTourChange={onChange}
      >
        <Button data-onboarding-tour-id="b">B</Button>
      </OnboardingTour>
    );
    await waitFor(() => expect(dialog()).toHaveTextContent('Found'));
    expect(onChange.mock.calls.map((c) => c[0].id)).toEqual(['a', 'b']);
  });

  it('skips toward where the parent moved a controlled step', async () => {
    const onStepChange = jest.fn();
    function Controlled() {
      const [step, setStep] = React.useState(2);
      return (
        <>
          <Button onClick={() => setStep(1)}>Back to B</Button>
          <OnboardingTour
            tour={[
              { id: 'a', title: 'A' },
              {
                id: 'b',
                title: 'B',
                target: '#missing',
                targetFallback: 'skip',
                targetTimeout: 50,
              },
              { id: 'c', title: 'C' },
            ]}
            started
            step={step}
            onStepChange={(index) => {
              onStepChange(index);
              setStep(index);
            }}
          >
            <Button data-onboarding-tour-id="a">A target</Button>
            <Button data-onboarding-tour-id="c">C target</Button>
          </OnboardingTour>
        </>
      );
    }
    render(<Controlled />);
    await waitFor(() => expect(dialog()).toHaveTextContent('C'));
    fireEvent.click(screen.getByRole('button', { name: 'Back to B' }));
    await waitFor(() => expect(onStepChange).toHaveBeenCalled());
    expect(onStepChange).toHaveBeenLastCalledWith(0);
    await waitFor(() => expect(dialog()).toHaveTextContent('A'));
  });

  it('skips backward past the first step of a looping tour', async () => {
    render(
      <OnboardingTour
        tour={[
          { id: 'a', title: 'A', target: '#gone-a', targetFallback: 'skip', targetTimeout: 20 },
          { id: 'b', title: 'B' },
          { id: 'c', title: 'C' },
        ]}
        started
        loop
        defaultStep={1}
      >
        <Button data-onboarding-tour-id="b">B</Button>
        <Button data-onboarding-tour-id="c">C</Button>
      </OnboardingTour>
    );
    await waitFor(() => expect(screen.getByRole('dialog')).toHaveTextContent('B'));
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    await waitFor(() => expect(screen.getByRole('dialog')).toHaveTextContent('C'));
  });

  it('starts a new pass of skips when the parent picks a step', async () => {
    let pick: (index: number) => void = () => {};
    const onStepChange = jest.fn();
    function Harness() {
      const [step, setStep] = React.useState(0);
      pick = (index) => act(() => setStep(index));
      return (
        <OnboardingTour
          tour={[
            { id: 'a', title: 'A', target: '#gone-a', targetFallback: 'skip', targetTimeout: 20 },
            { id: 'b', title: 'B', target: '#gone-b', targetFallback: 'skip', targetTimeout: 20 },
            { id: 'c', title: 'C', target: '#gone-c', targetFallback: 'skip', targetTimeout: 400 },
            { id: 'd', title: 'D' },
          ]}
          started
          loop
          step={step}
          onStepChange={(index) => {
            onStepChange(index);
            setStep(index);
          }}
        >
          <Button data-onboarding-tour-id="d">D</Button>
        </OnboardingTour>
      );
    }
    render(<Harness />);
    // A and B are skipped; C waits
    await waitFor(() => expect(onStepChange).toHaveBeenCalledWith(2));
    // The parent goes back to B: B and A are skipped backward, and the loop reaches D
    pick(1);
    await waitFor(() => expect(screen.getByRole('dialog')).toHaveTextContent('D'));
  });

  it('stops a looping tour on a centered step when no target is ever found', async () => {
    const onStepChange = jest.fn();
    render(
      <OnboardingTour
        tour={[
          { id: 'a', title: 'A', target: '#gone-a', targetFallback: 'skip', targetTimeout: 20 },
          { id: 'b', title: 'B', target: '#gone-b', targetFallback: 'skip', targetTimeout: 20 },
        ]}
        started
        loop
        onStepChange={onStepChange}
      >
        <div />
      </OnboardingTour>
    );
    await waitFor(() => expect(centered()).toHaveTextContent('B'));
    const moves = onStepChange.mock.calls.length;
    await new Promise((resolve) => setTimeout(resolve, 120));
    expect(onStepChange.mock.calls.length).toBe(moves);
  });

  it('waits for ever with targetTimeout Infinity', async () => {
    render(
      <OnboardingTour
        tour={[{ id: 'late', title: 'Late', target: '#never' }]}
        started
        targetTimeout={Infinity}
      >
        <div />
      </OnboardingTour>
    );
    await new Promise((resolve) => setTimeout(resolve, 60));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps an aria-label given to an untitled selector step', async () => {
    render(
      <>
        <OnboardingTour
          tour={[{ id: 'report', target: '#report-card' }]}
          started
          focusRevealProps={{ popoverDropdownProps: { 'aria-label': 'Report details' } }}
        >
          <div />
        </OnboardingTour>
        <div id="report-card">Report</div>
      </>
    );
    // Not named by the element (its text, "Report"): the label given wins
    expect(await screen.findByRole('dialog', { name: 'Report details' })).toBeInTheDocument();
  });

  it('lets a step override the timeout and the fallback', async () => {
    render(
      <OnboardingTour
        tour={[
          {
            id: 'a',
            target: '#nowhere',
            title: 'Lost',
            targetTimeout: 30,
            targetFallback: 'center',
          },
        ]}
        started
        targetTimeout={60000}
        targetFallback="skip"
      >
        <div />
      </OnboardingTour>
    );
    await waitFor(() => expect(centered()).toHaveTextContent('Lost'));
  });

  it('gives the target precedence over a child with the same id', async () => {
    render(
      <>
        <Button id="outside">Outside</Button>
        <OnboardingTour tour={[{ id: 'a', target: '#outside', title: 'Precedence' }]} started>
          <Button data-onboarding-tour-id="a">Child</Button>
        </OnboardingTour>
      </>
    );
    await waitFor(() => expect(dialog()).toHaveTextContent('Precedence'));
    expect(screen.getByRole('button', { name: 'Outside' })).toHaveAttribute(
      'data-onboarding-tour-focus-reveal-focused',
      'true'
    );
    expect(screen.getByRole('button', { name: 'Child' })).not.toHaveAttribute(
      'data-onboarding-tour-focus-reveal-focused'
    );
    expect(document.querySelectorAll('.mantine-Popover-dropdown')).toHaveLength(1);
  });

  it('applies focus effects and blocked interaction to the element, and takes them off on the next step', async () => {
    render(
      <>
        <Button id="outside" style={{ pointerEvents: 'auto' }}>
          Outside
        </Button>
        <OnboardingTour
          tour={[
            {
              id: 'a',
              target: '#outside',
              title: 'Effects',
              focusRevealProps: { focusedMode: 'glow', disableTargetInteraction: true },
            },
            { id: 'b', title: 'Next' },
          ]}
          started
        >
          <Button data-onboarding-tour-id="b">B</Button>
        </OnboardingTour>
      </>
    );
    await waitFor(() => expect(dialog()).toHaveTextContent('Effects'));
    const outside = screen.getByRole('button', { name: 'Outside' });
    expect(outside).toHaveAttribute('data-onboarding-tour-focus-reveal-mode', 'glow');
    expect(outside.style.pointerEvents).toBe('none');

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(dialog()).toHaveTextContent('Next'));
    expect(outside).not.toHaveAttribute('data-onboarding-tour-focus-reveal-focused');
    expect(outside).not.toHaveAttribute('data-onboarding-tour-focus-reveal-mode');
    expect(outside.style.pointerEvents).toBe('auto');
  });
});

// ─── Step transition (#62) ──────────────────────────────────────────────────

describe('stepTransitionDuration', () => {
  const rects: Record<string, [number, number, number, number]> = {
    Welcome: [0, 0, 100, 40],
    Features: [400, 300, 100, 40],
  };
  let restore: () => void;

  beforeEach(() => {
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function getRect(this: HTMLElement) {
      const key = this.matches('.mantine-Popover-dropdown')
        ? this.textContent?.includes('Features')
          ? 'Features'
          : 'Welcome'
        : (this.textContent ?? '');
      const [x, y, width, height] = rects[key] ?? [0, 0, 0, 0];
      // A dropdown sits under its target
      const dy = this.matches('.mantine-Popover-dropdown') ? 60 : 0;
      return {
        x,
        y: y + dy,
        left: x,
        top: y + dy,
        width,
        height,
        right: x + width,
        bottom: y + dy + height,
        toJSON: () => ({}),
      } as DOMRect;
    };
    restore = () => {
      HTMLElement.prototype.getBoundingClientRect = original;
    };
  });
  afterEach(() => restore());

  const steps: OnboardingTourStep[] = [
    { id: 'welcome', title: 'Welcome' },
    { id: 'features', title: 'Features', focusRevealProps: { focusedMode: 'glow' } },
  ];
  const overlay = () => document.querySelector<HTMLElement>('[data-onboarding-tour-overlay]')!;
  const dropdown = () => document.querySelector<HTMLElement>('.mantine-Popover-dropdown');

  function renderTour(duration: number) {
    return render(
      <OnboardingTour tour={steps} started stepTransitionDuration={duration}>
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Button data-onboarding-tour-id="features">Features</Button>
      </OnboardingTour>
    );
  }

  it('glides the cutout and the popover to the next step', async () => {
    renderTour(240);
    await waitFor(() => expect(overlay().style.clipPath).toContain('M0,-8 '));
    const startPath = overlay().style.clipPath;

    fireEvent.keyDown(window, { key: 'ArrowRight' });

    // Mid-way: the popover is offset, and the hole is painted strictly between the two targets
    // (x 0 → 400), not an empty clip-path
    const between: number[] = [];
    const translates: string[] = [];
    await waitFor(
      () => {
        const x = /Z M(-?[\d.]+),/.exec(overlay().style.clipPath)?.[1];
        if (x !== undefined) {
          between.push(Number(x));
        }
        const node = dropdown();
        if (node?.textContent?.includes('Features') && node.style.translate) {
          translates.push(node.style.translate);
        }
        expect(translates.length).toBeGreaterThan(0);
        expect(between.some((value) => value > 0 && value < 400)).toBe(true);
      },
      { interval: 10 }
    );
    expect(startPath).not.toBe('');
    // The incoming target's focus effect waits for the end of the move
    expect(screen.getByRole('button', { name: 'Features' })).toHaveAttribute(
      'data-onboarding-tour-focus-reveal-mode',
      'none'
    );

    // At rest: on the new target, no offset left, the effect on
    await waitFor(() => expect(overlay().style.clipPath).toContain('M400,292 '), { timeout: 1000 });
    await waitFor(() => expect(dropdown()?.style.translate).toBe(''));
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Features' })).toHaveAttribute(
        'data-onboarding-tour-focus-reveal-mode',
        'glow'
      )
    );
  });

  it('glides the popover into a centered step, which keeps its centering', async () => {
    render(
      <OnboardingTour
        tour={[...steps, { id: 'nowhere', title: 'Nowhere' }]}
        started
        defaultStep={1}
        stepTransitionDuration={240}
      >
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Button data-onboarding-tour-id="features">Features</Button>
      </OnboardingTour>
    );
    await waitFor(() => expect(dropdown()).toHaveTextContent('Features'));
    fireEvent.keyDown(window, { key: 'ArrowRight' });

    const centered = () => document.querySelector<HTMLElement>('[data-onboarding-tour-centered]');
    const translates: string[] = [];
    await waitFor(
      () => {
        const node = centered();
        if (node?.style.translate) {
          translates.push(node.style.translate);
        }
        expect(translates.length).toBeGreaterThan(0);
      },
      { interval: 10 }
    );
    expect(translates[0]).toMatch(/^calc\(-50% \+ /);
    await waitFor(() => expect(centered()?.style.translate).toBe(''), { timeout: 1000 });
  });

  it('jumps with the default duration of 0', async () => {
    renderTour(0);
    await waitFor(() => expect(dropdown()).toHaveTextContent('Welcome'));
    fireEvent.keyDown(window, { key: 'ArrowRight' });

    const translates: string[] = [];
    await waitFor(
      () => {
        translates.push(dropdown()?.style.translate ?? '');
        expect(dropdown()).toHaveTextContent('Features');
      },
      { interval: 5 }
    );
    expect(translates.every((t) => t === '')).toBe(true);
    expect(screen.getByRole('button', { name: 'Features' })).toHaveAttribute(
      'data-onboarding-tour-focus-reveal-mode',
      'glow'
    );
  });

  it('jumps with prefers-reduced-motion', async () => {
    const matchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));
    try {
      renderTour(240);
      await waitFor(() => expect(dropdown()).toHaveTextContent('Welcome'));
      fireEvent.keyDown(window, { key: 'ArrowRight' });
      const translates: string[] = [];
      await waitFor(
        () => {
          translates.push(dropdown()?.style.translate ?? '');
          expect(dropdown()).toHaveTextContent('Features');
        },
        { interval: 5 }
      );
      expect(translates.every((t) => t === '')).toBe(true);
    } finally {
      window.matchMedia = matchMedia;
    }
  });
});

it('accepts an OnboardingTour.Target among its direct children', async () => {
  render(
    <OnboardingTour tour={[{ id: 'direct', title: 'Direct' }]} started>
      <OnboardingTour.Target id="direct">
        <Button>Direct</Button>
      </OnboardingTour.Target>
    </OnboardingTour>
  );
  expect(await screen.findByRole('dialog')).toHaveTextContent('Direct');
  expect(document.querySelector('[data-onboarding-tour-centered]')).toBeNull();
});

// ─── Beacon mode (#59) ──────────────────────────────────────────────────────

describe('mode="beacon"', () => {
  const beaconSteps: OnboardingTourStep[] = [
    { id: 'welcome', title: 'Welcome', content: 'Hello' },
    { id: 'features', title: 'Features' },
    { id: 'nowhere', title: 'Nowhere' },
  ];
  const beacons = () =>
    Array.from(document.querySelectorAll<HTMLElement>('[data-onboarding-tour-beacon]'));
  const overlay = () => document.querySelector('[data-onboarding-tour-overlay]');

  function renderBeacons(props: Partial<React.ComponentProps<typeof OnboardingTour>> = {}) {
    return render(
      <OnboardingTour tour={beaconSteps} started mode="beacon" {...props}>
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <OnboardingTour.Target id="features">
          <Button>Features</Button>
        </OnboardingTour.Target>
        <Button>Outside</Button>
      </OnboardingTour>
    );
  }

  it('shows a beacon on each target, and no overlay nor popover', async () => {
    renderBeacons();
    await waitFor(() => expect(beacons()).toHaveLength(2));
    expect(beacons().map((b) => b.getAttribute('aria-label'))).toEqual([
      'Open tour step: Welcome',
      'Open tour step: Features',
    ]);
    expect(overlay()).toBeNull();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('reports a controlled beacon step once', async () => {
    const onOnboardingTourChange = jest.fn();
    function Controlled() {
      const [step, setStep] = React.useState(0);
      return (
        <OnboardingTour
          tour={beaconSteps}
          started
          mode="beacon"
          step={step}
          onStepChange={setStep}
          onOnboardingTourChange={onOnboardingTourChange}
        >
          <Button data-onboarding-tour-id="welcome">Welcome</Button>
          <Button data-onboarding-tour-id="features">Features</Button>
        </OnboardingTour>
      );
    }
    render(<Controlled />);
    await waitFor(() => expect(beacons()).toHaveLength(2));
    onOnboardingTourChange.mockClear();
    fireEvent.click(beacons()[1]);
    expect(await screen.findByRole('dialog')).toHaveTextContent('Features');
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(onOnboardingTourChange).toHaveBeenCalledTimes(1);
    expect(onOnboardingTourChange).toHaveBeenCalledWith(beaconSteps[1]);
  });

  it('puts a beacon on an OnboardingTour.Target inside a portal', async () => {
    render(
      <OnboardingTour tour={beaconSteps} started mode="beacon">
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Portal>
          <OnboardingTour.Target id="features">
            <Button>Features</Button>
          </OnboardingTour.Target>
        </Portal>
      </OnboardingTour>
    );
    await waitFor(() => expect(beacons()).toHaveLength(2));
    expect(beacons()[1]).toHaveAttribute('aria-label', 'Open tour step: Features');
  });

  it('leaves the targets as they are while the beacons show: no remount, nothing of ours', async () => {
    const { setProps } = renderWithProps(
      { tour: beaconSteps, mode: 'beacon', started: false },
      <>
        <input data-onboarding-tour-id="welcome" aria-label="Search" />
        <OnboardingTour.Target id="features">
          <input aria-label="Filter" />
        </OnboardingTour.Target>
      </>
    );
    const search = screen.getByRole('textbox', { name: 'Search' });
    const filter = screen.getByRole('textbox', { name: 'Filter' });
    fireEvent.change(search, { target: { value: 'typed' } });

    setProps({ tour: beaconSteps, mode: 'beacon', started: true });
    await waitFor(() => expect(beacons()).toHaveLength(2));
    expect(screen.getByRole('textbox', { name: 'Search' })).toBe(search);
    expect(screen.getByRole('textbox', { name: 'Filter' })).toBe(filter);
    for (const element of [search, filter]) {
      expect(element).not.toHaveAttribute('aria-haspopup');
      expect(element).not.toHaveAttribute('style');
    }

    // A step opens on the element itself, and takes its marks away when it closes
    fireEvent.click(beacons()[0]);
    expect(await screen.findByRole('dialog')).toHaveTextContent('Welcome');
    expect(search).toHaveAttribute('data-onboarding-tour-focus-reveal-focused');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(search).not.toHaveAttribute('data-onboarding-tour-focus-reveal-focused');

    setProps({ tour: beaconSteps, mode: 'beacon', started: false });
    await waitFor(() => expect(beacons()).toHaveLength(0));
    expect(screen.getByRole('textbox', { name: 'Search' })).toBe(search);
    expect(search).toHaveValue('typed');
  });

  it('opens a beacon step on an OnboardingTour.Target inside a portal', async () => {
    render(
      <OnboardingTour tour={beaconSteps} started mode="beacon">
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Portal>
          <OnboardingTour.Target id="features">
            <Button>Features</Button>
          </OnboardingTour.Target>
        </Portal>
      </OnboardingTour>
    );
    await waitFor(() => expect(beacons()).toHaveLength(2));
    fireEvent.click(beacons()[1]);
    expect(await screen.findByRole('dialog')).toHaveTextContent('Features');
    expect(screen.getByRole('button', { name: 'Features' })).toHaveAttribute(
      'data-onboarding-tour-focus-reveal-focused'
    );
  });

  it('restarts from the controller with every beacon back and no step open', async () => {
    let controller: OnboardingTourController | undefined;
    render(
      <OnboardingTour
        tour={[
          {
            id: 'welcome',
            title: 'Welcome',
            content: (tour) => {
              controller = tour;
              return 'Hello';
            },
          },
          { id: 'features', title: 'Features' },
        ]}
        started
        mode="beacon"
      >
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Button data-onboarding-tour-id="features">Features</Button>
      </OnboardingTour>
    );
    await waitFor(() => expect(beacons()).toHaveLength(2));
    fireEvent.click(beacons()[0]);
    await screen.findByRole('dialog');
    act(() => controller!.endTour());
    await waitFor(() => expect(beacons()).toHaveLength(0));

    act(() => controller!.startTour());
    await waitFor(() => expect(beacons()).toHaveLength(2));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the step of a clicked beacon, with one button that closes it', async () => {
    const onBeaconOpen = jest.fn();
    const onOnboardingTourChange = jest.fn();
    renderBeacons({ onBeaconOpen, onOnboardingTourChange });
    await waitFor(() => expect(beacons()).toHaveLength(2));

    fireEvent.click(beacons()[1]);

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveTextContent('Features');
    expect(overlay()).toHaveAttribute('data-beacon-mode');
    expect(onBeaconOpen).toHaveBeenCalledWith(1);
    expect(onOnboardingTourChange).toHaveBeenCalledWith(beaconSteps[1]);
    expect(Array.from(dialog.querySelectorAll('button')).map((b) => b.textContent)).toEqual([
      'Close',
    ]);
    beacons().forEach((beacon) => expect(beacon).toHaveAttribute('data-hidden'));
  });

  it('closes back to the beacons, the closed one visited and focused', async () => {
    const onOnboardingTourEnd = jest.fn();
    const onOnboardingTourSkip = jest.fn();
    renderBeacons({ onOnboardingTourEnd, onOnboardingTourSkip });
    await waitFor(() => expect(beacons()).toHaveLength(2));

    fireEvent.click(beacons()[0]);
    fireEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(overlay()).toBeNull();
    expect(beacons()[0]).toHaveAttribute('data-visited');
    expect(beacons()[0]).not.toHaveAttribute('data-hidden');
    expect(beacons()[0]).toHaveAttribute('aria-label', 'Open tour step: Welcome (visited)');
    await waitFor(() => expect(document.activeElement).toBe(beacons()[0]));
    expect(onOnboardingTourEnd).not.toHaveBeenCalled();
    expect(onOnboardingTourSkip).not.toHaveBeenCalled();
  });

  it('closes the step on Escape and on an overlay click, not the tour', async () => {
    const onOnboardingTourEnd = jest.fn();
    renderBeacons({ onOnboardingTourEnd, closeOnOverlayClick: true });
    await waitFor(() => expect(beacons()).toHaveLength(2));

    // With no step open, Escape does nothing
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(beacons()).toHaveLength(2);

    fireEvent.click(beacons()[0]);
    await screen.findByRole('dialog');
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());

    fireEvent.click(beacons()[1]);
    await screen.findByRole('dialog');
    fireEvent.click(overlay()!);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());

    await waitFor(() => expect(beacons()).toHaveLength(2));
    expect(onOnboardingTourEnd).not.toHaveBeenCalled();
  });

  it.each([
    ['does not scroll the page to open a step', undefined, false],
    ['scrolls it again with withReveal', { withReveal: true }, true],
  ])('%s', async (_, focusRevealProps, scrolls) => {
    const writes: number[] = [];
    const scroller = (document.scrollingElement ?? document.documentElement) as HTMLElement;
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      get: () => 0,
      set: (value: number) => {
        writes.push(value);
      },
    });
    try {
      renderBeacons({ focusRevealProps });
      await waitFor(() => expect(beacons()).toHaveLength(2));
      fireEvent.click(beacons()[0]);
      await screen.findByRole('dialog');
      await new Promise((resolve) => setTimeout(resolve, 100));
      expect(writes.length > 0).toBe(scrolls);
    } finally {
      delete (scroller as unknown as Record<string, unknown>).scrollTop;
    }
  });

  it('ignores the arrow keys', async () => {
    renderBeacons();
    await waitFor(() => expect(beacons()).toHaveLength(2));
    fireEvent.click(beacons()[0]);
    await screen.findByRole('dialog');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByRole('dialog')).toHaveTextContent('Welcome');
  });

  it('completes once every beacon has been opened and the last step closed', async () => {
    const onOnboardingTourComplete = jest.fn();
    renderBeacons({ onOnboardingTourComplete });
    await waitFor(() => expect(beacons()).toHaveLength(2));

    fireEvent.click(beacons()[0]);
    fireEvent.click(await screen.findByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(onOnboardingTourComplete).not.toHaveBeenCalled();

    // `nowhere` has no element, so it has no beacon to wait for
    fireEvent.click(beacons()[1]);
    await screen.findByRole('dialog');
    // The last step stays readable: a parent may stop the tour on completion
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(onOnboardingTourComplete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(onOnboardingTourComplete).toHaveBeenCalledTimes(1));
  });

  it('hides visited beacons and ends once none is left', async () => {
    const onOnboardingTourEnd = jest.fn();
    renderBeacons({ hideVisitedBeacons: true, onOnboardingTourEnd });
    await waitFor(() => expect(beacons()).toHaveLength(2));

    fireEvent.click(beacons()[0]);
    fireEvent.click(await screen.findByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(beacons()[0]).toHaveAttribute('data-hidden');
    expect(beacons()[1]).not.toHaveAttribute('data-hidden');
    // The hidden beacon's focus goes to its focusable target
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Welcome' }))
    );

    fireEvent.click(beacons()[1]);
    fireEvent.click(await screen.findByRole('button', { name: 'Close' }));
    await waitFor(() => expect(onOnboardingTourEnd).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(beacons()).toHaveLength(0));
    // The last one too: its target keeps the focus, not <body>
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Features' }))
    );
  });

  it('ends when hideVisitedBeacons turns on after every beacon was visited', async () => {
    const onOnboardingTourEnd = jest.fn();
    const { setProps } = renderWithProps(
      { tour: beaconSteps, mode: 'beacon', onOnboardingTourEnd },
      <>
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
        <Button data-onboarding-tour-id="features">Features</Button>
      </>
    );
    await waitFor(() => expect(beacons()).toHaveLength(2));
    for (const index of [0, 1]) {
      fireEvent.click(beacons()[index]);
      fireEvent.click(await screen.findByRole('button', { name: 'Close' }));
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    }
    expect(onOnboardingTourEnd).not.toHaveBeenCalled();
    setProps({ tour: beaconSteps, mode: 'beacon', onOnboardingTourEnd, hideVisitedBeacons: true });
    await waitFor(() => expect(onOnboardingTourEnd).toHaveBeenCalledTimes(1));
  });

  it('takes a responsive beacon position or offset without a base value', async () => {
    renderBeacons({ beaconPosition: { sm: 'bottom-end' }, beaconOffset: { sm: 8 } });
    await waitFor(() => expect(beacons()).toHaveLength(2));
    beacons().forEach((beacon) => {
      expect(Number.isNaN(parseFloat(beacon.style.left))).toBe(false);
      expect(Number.isNaN(parseFloat(beacon.style.top))).toBe(false);
    });
  });

  it('puts a beacon on a step target given by selector', async () => {
    render(
      <>
        <OnboardingTour
          tour={[{ id: 'far', title: 'Far', target: '#far-away' }]}
          started
          mode="beacon"
        >
          <span />
        </OnboardingTour>
        <Button id="far-away">Far away</Button>
      </>
    );
    await waitFor(() => expect(beacons()).toHaveLength(1));
    fireEvent.click(beacons()[0]);
    expect(await screen.findByRole('dialog')).toHaveTextContent('Far');
  });

  it('takes the beacons away when started turns false', async () => {
    function Harness() {
      const [started, setStarted] = React.useState(true);
      return (
        <>
          <OnboardingTour tour={beaconSteps} started={started} mode="beacon">
            <Button data-onboarding-tour-id="welcome">Welcome</Button>
          </OnboardingTour>
          <Button onClick={() => setStarted(false)}>Stop</Button>
        </>
      );
    }
    render(<Harness />);
    await waitFor(() => expect(beacons()).toHaveLength(1));
    fireEvent.click(screen.getByRole('button', { name: 'Stop' }));
    await waitFor(() => expect(beacons()).toHaveLength(0));
  });

  it('leaves a guided tour without beacons', async () => {
    render(
      <OnboardingTour tour={beaconSteps} started>
        <Button data-onboarding-tour-id="welcome">Welcome</Button>
      </OnboardingTour>
    );
    await screen.findByRole('dialog');
    expect(beacons()).toHaveLength(0);
  });
});
