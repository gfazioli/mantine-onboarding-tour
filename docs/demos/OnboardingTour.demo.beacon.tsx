import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { ActionIcon, Avatar, Button, Group, Stack, Switch, TextInput } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { IconBell, IconSearch } from '@tabler/icons-react';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'search', title: 'Search', content: 'Find any page, setting or person from here.' },
  { id: 'notifications', title: 'Notifications', content: 'Mentions and replies land here.' },
  { id: 'profile', title: 'Your profile', content: 'Settings, theme and sign out.' },
];

function Demo() {
  const [started, setStarted] = useState(false);
  const [hideVisited, setHideVisited] = useState(false);

  return (
    <Stack align="center" gap="xl" py="xl">
      <OnboardingTour
        tour={steps}
        started={started}
        mode="beacon"
        hideVisitedBeacons={hideVisited}
        onOnboardingTourEnd={() => setStarted(false)}
      >
        <Group>
          <TextInput
            data-onboarding-tour-id="search"
            placeholder="Search"
            leftSection={<IconSearch size={16} />}
            w={220}
          />
          <ActionIcon
            data-onboarding-tour-id="notifications"
            variant="default"
            size="lg"
            aria-label="Notifications"
          >
            <IconBell size={18} />
          </ActionIcon>
          <Avatar data-onboarding-tour-id="profile" radius="xl" color="violet">
            GF
          </Avatar>
        </Group>
      </OnboardingTour>

      <Group>
        <Button variant="light" onClick={() => setStarted((value) => !value)}>
          {started ? 'Hide the beacons' : 'Show the beacons'}
        </Button>
        <Switch
          label="Hide visited beacons"
          checked={hideVisited}
          onChange={(event) => setHideVisited(event.currentTarget.checked)}
        />
      </Group>
    </Stack>
  );
}

const code = `
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { ActionIcon, Avatar, Button, Group, Stack, Switch, TextInput } from '@mantine/core';
import { IconBell, IconSearch } from '@tabler/icons-react';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'search', title: 'Search', content: 'Find any page, setting or person from here.' },
  { id: 'notifications', title: 'Notifications', content: 'Mentions and replies land here.' },
  { id: 'profile', title: 'Your profile', content: 'Settings, theme and sign out.' },
];

function Demo() {
  const [started, setStarted] = useState(false);
  const [hideVisited, setHideVisited] = useState(false);

  return (
    <Stack align="center" gap="xl" py="xl">
      <OnboardingTour
        tour={steps}
        started={started}
        mode="beacon"
        hideVisitedBeacons={hideVisited}
        onOnboardingTourEnd={() => setStarted(false)}
      >
        <Group>
          <TextInput
            data-onboarding-tour-id="search"
            placeholder="Search"
            leftSection={<IconSearch size={16} />}
            w={220}
          />
          <ActionIcon
            data-onboarding-tour-id="notifications"
            variant="default"
            size="lg"
            aria-label="Notifications"
          >
            <IconBell size={18} />
          </ActionIcon>
          <Avatar data-onboarding-tour-id="profile" radius="xl" color="violet">
            GF
          </Avatar>
        </Group>
      </OnboardingTour>

      <Group>
        <Button variant="light" onClick={() => setStarted((value) => !value)}>
          {started ? 'Hide the beacons' : 'Show the beacons'}
        </Button>
        <Switch
          label="Hide visited beacons"
          checked={hideVisited}
          onChange={(event) => setHideVisited(event.currentTarget.checked)}
        />
      </Group>
    </Stack>
  );
}
`;

export const beacon: MantineDemo = {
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
