import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Paper, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { MantineDemo } from '@mantinex/demo';
import { useRef, useState } from 'react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [showReport, setShowReport] = useState(false);
  const planRef = useRef<HTMLDivElement>(null);
  // The report mounts 800 ms after its step opens, unless the step closes first
  const reportTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const steps: OnboardingTourStep[] = [
    {
      id: 'billing',
      title: 'By selector',
      content: 'This card is not a child of the tour: the step points at it by CSS selector.',
      target: '#target-demo-billing',
    },
    {
      id: 'plan',
      title: 'By ref',
      content: 'And this one through a React ref.',
      target: planRef,
    },
    {
      id: 'report',
      title: 'Mounted later',
      content: 'The report renders a moment after the step opens: the tour waits for it.',
      target: '#target-demo-report',
      onStepOpen: () => {
        reportTimer.current = setTimeout(() => setShowReport(true), 800);
      },
      onStepClose: () => clearTimeout(reportTimer.current),
    },
  ];

  return (
    <Stack>
      <OnboardingTour
        tour={steps}
        started={started}
        onOnboardingTourEnd={() => {
          close();
          setShowReport(false);
        }}
        withStepper={false}
      >
        <Button onClick={open} w="fit-content">
          Start the tour
        </Button>
      </OnboardingTour>

      {/* Outside the OnboardingTour children */}
      <Group grow align="stretch">
        <Paper id="target-demo-billing" withBorder p="md">
          <Text fw={600}>Billing</Text>
          <Text size="sm" c="dimmed">
            Visa ending in 4242
          </Text>
        </Paper>
        <Paper ref={planRef} withBorder p="md">
          <Text fw={600}>Plan</Text>
          <Text size="sm" c="dimmed">
            Pro, billed yearly
          </Text>
        </Paper>
        {showReport ? (
          <Paper id="target-demo-report" withBorder p="md">
            <Text fw={600}>Report</Text>
            <Text size="sm" c="dimmed">
              Ready
            </Text>
          </Paper>
        ) : (
          <Paper withBorder p="md" style={{ borderStyle: 'dashed' }}>
            <Text size="sm" c="dimmed">
              The report is not here yet
            </Text>
          </Paper>
        )}
      </Group>
    </Stack>
  );
}

const code = `
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Paper, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useRef, useState } from 'react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [showReport, setShowReport] = useState(false);
  const planRef = useRef<HTMLDivElement>(null);
  // The report mounts 800 ms after its step opens, unless the step closes first
  const reportTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const steps: OnboardingTourStep[] = [
    {
      id: 'billing',
      title: 'By selector',
      content: 'This card is not a child of the tour: the step points at it by CSS selector.',
      target: '#target-demo-billing',
    },
    {
      id: 'plan',
      title: 'By ref',
      content: 'And this one through a React ref.',
      target: planRef,
    },
    {
      id: 'report',
      title: 'Mounted later',
      content: 'The report renders a moment after the step opens: the tour waits for it.',
      target: '#target-demo-report',
      onStepOpen: () => {
        reportTimer.current = setTimeout(() => setShowReport(true), 800);
      },
      onStepClose: () => clearTimeout(reportTimer.current),
    },
  ];

  return (
    <Stack>
      <OnboardingTour
        tour={steps}
        started={started}
        onOnboardingTourEnd={() => {
          close();
          setShowReport(false);
        }}
        withStepper={false}
      >
        <Button onClick={open} w="fit-content">
          Start the tour
        </Button>
      </OnboardingTour>

      {/* Outside the OnboardingTour children */}
      <Group grow align="stretch">
        <Paper id="target-demo-billing" withBorder p="md">
          <Text fw={600}>Billing</Text>
          <Text size="sm" c="dimmed">Visa ending in 4242</Text>
        </Paper>
        <Paper ref={planRef} withBorder p="md">
          <Text fw={600}>Plan</Text>
          <Text size="sm" c="dimmed">Pro, billed yearly</Text>
        </Paper>
        {showReport ? (
          <Paper id="target-demo-report" withBorder p="md">
            <Text fw={600}>Report</Text>
            <Text size="sm" c="dimmed">Ready</Text>
          </Paper>
        ) : (
          <Paper withBorder p="md" style={{ borderStyle: 'dashed' }}>
            <Text size="sm" c="dimmed">The report is not here yet</Text>
          </Paper>
        )}
      </Group>
    </Stack>
  );
}
`;

export const targetSelector: MantineDemo = {
  type: 'code',
  component: Demo,
  defaultExpanded: false,
  code: [
    {
      fileName: 'Demo.tsx',
      code,
      language: 'tsx',
    },
  ],
};
