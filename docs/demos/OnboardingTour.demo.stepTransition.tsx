import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Paper, SimpleGrid, Slider, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  {
    id: 'revenue',
    title: 'Revenue',
    content: 'The cutout and the popover glide to the next step.',
  },
  { id: 'orders', title: 'Orders', content: 'Same curve as Mantine core Tour.' },
  {
    id: 'summary',
    title: 'Halfway',
    content: 'A step with no target: the hole closes on its centre.',
  },
  { id: 'customers', title: 'Customers', content: 'And opens again on the next target.' },
];

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [duration, setDuration] = useState(300);

  return (
    <OnboardingTour
      tour={steps}
      started={started}
      onOnboardingTourEnd={close}
      stepTransitionDuration={duration}
      withStepper={false}
      withStepCounter
    >
      <Stack>
        <Group justify="space-between">
          <Button onClick={open}>Start the tour</Button>
          <Stack gap={4} w={220}>
            <Text size="xs" c="dimmed">
              stepTransitionDuration: {duration}ms
            </Text>
            <Slider min={0} max={1000} step={50} value={duration} onChange={setDuration} />
          </Stack>
        </Group>
        <SimpleGrid cols={3}>
          <Paper data-onboarding-tour-id="revenue" withBorder p="md">
            <Text size="xs" c="dimmed">
              Revenue
            </Text>
            <Text fw={700}>$48,210</Text>
          </Paper>
          <div />
          <Paper data-onboarding-tour-id="orders" withBorder p="md">
            <Text size="xs" c="dimmed">
              Orders
            </Text>
            <Text fw={700}>1,284</Text>
          </Paper>
        </SimpleGrid>
        <Paper data-onboarding-tour-id="customers" withBorder p="md" w="50%">
          <Text size="xs" c="dimmed">
            Customers
          </Text>
          <Text fw={700}>312 new this month</Text>
        </Paper>
      </Stack>
    </OnboardingTour>
  );
}

const code = `
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Paper, SimpleGrid, Slider, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'revenue', title: 'Revenue', content: 'The cutout and the popover glide to the next step.' },
  { id: 'orders', title: 'Orders', content: 'Same curve as Mantine core Tour.' },
  { id: 'summary', title: 'Halfway', content: 'A step with no target: the hole closes on its centre.' },
  { id: 'customers', title: 'Customers', content: 'And opens again on the next target.' },
];

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [duration, setDuration] = useState(300);

  return (
    <OnboardingTour
      tour={steps}
      started={started}
      onOnboardingTourEnd={close}
      stepTransitionDuration={duration}
      withStepper={false}
      withStepCounter
    >
      <Stack>
        <Group justify="space-between">
          <Button onClick={open}>Start the tour</Button>
          <Stack gap={4} w={220}>
            <Text size="xs" c="dimmed">
              stepTransitionDuration: {duration}ms
            </Text>
            <Slider min={0} max={1000} step={50} value={duration} onChange={setDuration} />
          </Stack>
        </Group>
        <SimpleGrid cols={3}>
          <Paper data-onboarding-tour-id="revenue" withBorder p="md">
            <Text size="xs" c="dimmed">Revenue</Text>
            <Text fw={700}>$48,210</Text>
          </Paper>
          <div />
          <Paper data-onboarding-tour-id="orders" withBorder p="md">
            <Text size="xs" c="dimmed">Orders</Text>
            <Text fw={700}>1,284</Text>
          </Paper>
        </SimpleGrid>
        <Paper data-onboarding-tour-id="customers" withBorder p="md" w="50%">
          <Text size="xs" c="dimmed">Customers</Text>
          <Text fw={700}>312 new this month</Text>
        </Paper>
      </Stack>
    </OnboardingTour>
  );
}
`;

export const stepTransition: MantineDemo = {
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
