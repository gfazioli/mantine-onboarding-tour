import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Group, Stack, Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'inbox', title: 'Inbox', content: 'Skip the tour here and resume it later.' },
  { id: 'drafts', title: 'Drafts', content: 'The step lives in your own state.' },
  { id: 'sent', title: 'Sent', content: 'Store it anywhere: a server, localStorage, the URL.' },
];

function Demo() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);

  return (
    <Stack align="flex-start">
      <OnboardingTour
        tour={steps}
        started={started}
        step={step}
        onStepChange={setStep}
        onOnboardingTourEnd={() => setStarted(false)}
        onOnboardingTourComplete={() => {
          setFinished(true);
          setStep(0);
        }}
      >
        <Group>
          <Badge data-onboarding-tour-id="inbox" size="lg" variant="light">
            Inbox
          </Badge>
          <Badge data-onboarding-tour-id="drafts" size="lg" variant="light" color="orange">
            Drafts
          </Badge>
          <Badge data-onboarding-tour-id="sent" size="lg" variant="light" color="teal">
            Sent
          </Badge>
        </Group>
      </OnboardingTour>

      <Group>
        <Button
          onClick={() => {
            setFinished(false);
            setStarted(true);
          }}
        >
          {step > 0 ? `Resume at step ${step + 1}` : 'Start the tour'}
        </Button>
        <Button
          variant="default"
          disabled={started}
          onClick={() => {
            setFinished(false);
            setStep(steps.length - 1);
            setStarted(true);
          }}
        >
          Start at the last step
        </Button>
      </Group>
      <Text size="sm" c="dimmed">
        {finished ? 'Tour completed.' : `Current step (your state): ${step + 1}`}
      </Text>
    </Stack>
  );
}

const code = `
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'inbox', title: 'Inbox', content: 'Skip the tour here and resume it later.' },
  { id: 'drafts', title: 'Drafts', content: 'The step lives in your own state.' },
  { id: 'sent', title: 'Sent', content: 'Store it anywhere: a server, localStorage, the URL.' },
];

function Demo() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);

  return (
    <Stack align="flex-start">
      <OnboardingTour
        tour={steps}
        started={started}
        step={step}
        onStepChange={setStep}
        onOnboardingTourEnd={() => setStarted(false)}
        onOnboardingTourComplete={() => {
          setFinished(true);
          setStep(0);
        }}
      >
        <Group>
          <Badge data-onboarding-tour-id="inbox" size="lg" variant="light">
            Inbox
          </Badge>
          <Badge data-onboarding-tour-id="drafts" size="lg" variant="light" color="orange">
            Drafts
          </Badge>
          <Badge data-onboarding-tour-id="sent" size="lg" variant="light" color="teal">
            Sent
          </Badge>
        </Group>
      </OnboardingTour>

      <Group>
        <Button
          onClick={() => {
            setFinished(false);
            setStarted(true);
          }}
        >
          {step > 0 ? \`Resume at step \${step + 1}\` : 'Start the tour'}
        </Button>
        <Button
          variant="default"
          disabled={started}
          onClick={() => {
            setFinished(false);
            setStep(steps.length - 1);
            setStarted(true);
          }}
        >
          Start at the last step
        </Button>
      </Group>
      <Text size="sm" c="dimmed">
        {finished ? 'Tour completed.' : \`Current step (your state): \${step + 1}\`}
      </Text>
    </Stack>
  );
}
`;

export const controlledStep: MantineDemo = {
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
