import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Code, Group, Paper, Stack, ThemeIcon } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { MantineDemo } from '@mantinex/demo';
import { IconCloud, IconFolder, IconStar } from '@tabler/icons-react';
import { useState } from 'react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [log, setLog] = useState<string[]>([]);
  const write = (line: string) => setLog((lines) => [...lines.slice(-5), line]);

  const steps: OnboardingTourStep[] = [
    { id: 'files', title: 'Files', content: 'Every step reports when it opens and closes.' },
    {
      id: 'starred',
      title: 'Starred',
      content: 'This step has its own callbacks too.',
      onStepOpen: () => write('step "starred" says hello'),
      onStepClose: () => write('step "starred" says goodbye'),
    },
    { id: 'cloud', title: 'Cloud', content: 'Close the tour: the last step closes as well.' },
  ];

  return (
    <Stack>
      <OnboardingTour
        tour={steps}
        started={started}
        onOnboardingTourEnd={close}
        onStepOpen={(index) => write(`onStepOpen(${index})`)}
        onStepClose={(index) => write(`onStepClose(${index})`)}
      >
        <Group>
          <Button onClick={open}>Start the tour</Button>
          <ThemeIcon data-onboarding-tour-id="files" variant="light" size="xl">
            <IconFolder />
          </ThemeIcon>
          <ThemeIcon data-onboarding-tour-id="starred" variant="light" size="xl" color="yellow">
            <IconStar />
          </ThemeIcon>
          <ThemeIcon data-onboarding-tour-id="cloud" variant="light" size="xl" color="cyan">
            <IconCloud />
          </ThemeIcon>
        </Group>
      </OnboardingTour>
      <Paper withBorder p="xs" mih={150}>
        <Code block>{log.join('\n') || 'Start the tour to see the callbacks'}</Code>
      </Paper>
    </Stack>
  );
}

const code = `
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Code, Group, Paper, Stack, ThemeIcon } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconCloud, IconFolder, IconStar } from '@tabler/icons-react';
import { useState } from 'react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [log, setLog] = useState<string[]>([]);
  const write = (line: string) => setLog((lines) => [...lines.slice(-5), line]);

  const steps: OnboardingTourStep[] = [
    { id: 'files', title: 'Files', content: 'Every step reports when it opens and closes.' },
    {
      id: 'starred',
      title: 'Starred',
      content: 'This step has its own callbacks too.',
      onStepOpen: () => write('step "starred" says hello'),
      onStepClose: () => write('step "starred" says goodbye'),
    },
    { id: 'cloud', title: 'Cloud', content: 'Close the tour: the last step closes as well.' },
  ];

  return (
    <Stack>
      <OnboardingTour
        tour={steps}
        started={started}
        onOnboardingTourEnd={close}
        onStepOpen={(index) => write(\`onStepOpen(\${index})\`)}
        onStepClose={(index) => write(\`onStepClose(\${index})\`)}
      >
        <Group>
          <Button onClick={open}>Start the tour</Button>
          <ThemeIcon data-onboarding-tour-id="files" variant="light" size="xl">
            <IconFolder />
          </ThemeIcon>
          <ThemeIcon data-onboarding-tour-id="starred" variant="light" size="xl" color="yellow">
            <IconStar />
          </ThemeIcon>
          <ThemeIcon data-onboarding-tour-id="cloud" variant="light" size="xl" color="cyan">
            <IconCloud />
          </ThemeIcon>
        </Group>
      </OnboardingTour>
      <Paper withBorder p="xs" mih={150}>
        <Code block>{log.join('\\n') || 'Start the tour to see the callbacks'}</Code>
      </Paper>
    </Stack>
  );
}
`;

export const stepCallbacks: MantineDemo = {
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
