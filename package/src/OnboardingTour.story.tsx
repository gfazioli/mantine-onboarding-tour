import {
  ActionIcon,
  Avatar,
  BackgroundImage,
  Badge,
  Box,
  Button,
  Center,
  Container,
  Divider,
  Flex,
  Group,
  Menu,
  NavLink,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconActivity,
  IconBrandMantine,
  IconChevronRight,
  IconCircleOff,
  IconGauge,
  IconHome2,
} from '@tabler/icons-react';
import React from 'react';
import { Testimonials } from '../../docs/demos/Testimonials';
import {
  OnboardingTourController,
  OnboardingTourStep,
} from './hooks/use-onboarding-tour/use-onboarding-tour';
import { OnboardingTour, OnboardingTourProps } from './OnboardingTour';
import classes from './Story.module.css';

export default {
  title: 'OnboardingTourProvider',
  args: {
    loop: false,
    withPrevButton: true,
    withNextButton: true,
    withStepper: true,
    nextStepNavigation: 'Next',
    prevStepNavigation: 'Prev',
    skipNavigation: 'Finish',
  },
  argTypes: {
    loop: { control: 'boolean' },
    withPrevButton: { control: 'boolean' },
    withNextButton: { control: 'boolean' },

    withStepper: { control: 'boolean' },
    nextStepNavigation: { control: 'text' },
    prevStepNavigation: { control: 'text' },
    skipNavigation: { control: 'text' },
  },
};

const onboardingSteps: OnboardingTourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Mantine',
    content: 'Mantine is a react components library with focus on usability and accessibility',
    focusRevealProps: {
      popoverProps: {
        position: 'bottom',
      },
    },
  },
  {
    id: 'login',
    title: 'Focus',
    content: 'Focus Reveal component allows to highlight important parts of the page',
  },
  {
    id: 'disabled',
    title: 'Onboarding',
    content: 'Use Focus Reveal to create onboarding experience for your users',
  },
  {
    id: 'ask-help',
    title: 'Finish',
    content: 'You are ready to use Mantine',
  },
];

function SubComponent() {
  return (
    <Stack w={300}>
      <h2>Sub Component</h2>
      <OnboardingTour.Target id="welcome">
        <Button>Next</Button>
      </OnboardingTour.Target>
    </Stack>
  );
}

export function SimpleUsage() {
  return (
    <OnboardingTour
      started
      tour={onboardingSteps}
      withSkipButton={false}
      nextStepNavigation="Next Step"
    >
      <SubComponent />
      <Button data-onboarding-tour-id="login">Login</Button>
      <Button data-onboarding-tour-id="ask-help">Ask Help</Button>
      <Button data-onboarding-tour-id="disabled" disabled>
        Disabled
      </Button>
    </OnboardingTour>
  );
}

// Escape inside an open Menu closes the menu first; the next Escape skips the tour (#87)
export function MenuInsideAStep() {
  const [started, setStarted] = React.useState(false);
  return (
    <OnboardingTour
      started={started}
      onOnboardingTourEnd={() => setStarted(false)}
      tour={[
        {
          id: 'menu',
          title: 'A menu inside a step',
          content: 'Open the menu and press Escape: it closes the menu. Press it again to skip.',
        },
      ]}
    >
      <Stack align="flex-start">
        <Button onClick={() => setStarted(true)}>Start the tour</Button>
        {/* The id goes on a wrapper: Menu.Target needs its own child to anchor the menu */}
        <Box data-onboarding-tour-id="menu" p={4}>
          <Menu shadow="md" width={200}>
            <Menu.Target>
              <Button variant="light">Actions</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item>Rename</Menu.Item>
              <Menu.Item>Duplicate</Menu.Item>
              <Menu.Sub>
                <Menu.Sub.Target>
                  <Menu.Sub.Item>Move to</Menu.Sub.Item>
                </Menu.Sub.Target>
                <Menu.Sub.Dropdown>
                  <Menu.Item>Inbox</Menu.Item>
                  <Menu.Item>Archive</Menu.Item>
                </Menu.Sub.Dropdown>
              </Menu.Sub>
            </Menu.Dropdown>
          </Menu>
        </Box>
      </Stack>
    </OnboardingTour>
  );
}

export function BeaconMode() {
  const [started, setStarted] = React.useState(true);
  return (
    <OnboardingTour
      started={started}
      mode="beacon"
      onOnboardingTourEnd={() => setStarted(false)}
      tour={[
        { id: 'search', title: 'Search', content: 'Find anything from here.' },
        { id: 'avatar', title: 'Your profile', content: 'Settings and sign out.' },
        { id: 'help', title: 'Help', content: 'Docs, shortcuts and support.' },
      ]}
    >
      <Group p="xl" gap="xl">
        <Button data-onboarding-tour-id="search" variant="default">
          Search
        </Button>
        <Avatar data-onboarding-tour-id="avatar" radius="xl" color="blue">
          GF
        </Avatar>
        <ActionIcon data-onboarding-tour-id="help" variant="light" size="sm" aria-label="Help">
          ?
        </ActionIcon>
        <Button variant="subtle" onClick={() => setStarted((value) => !value)}>
          {started ? 'Hide the beacons' : 'Show the beacons'}
        </Button>
      </Group>
    </OnboardingTour>
  );
}

export function StepTransition() {
  const [started, setStarted] = React.useState(false);
  return (
    <OnboardingTour
      started={started}
      stepTransitionDuration={300}
      onOnboardingTourEnd={() => setStarted(false)}
      tour={[
        { id: 'one', title: 'First', content: 'The cutout glides to the next target.' },
        { id: 'two', title: 'Second', content: 'Far away, the scroll and the glide run together.' },
        { id: 'middle', title: 'No target', content: 'Into the middle, the hole closes.' },
        { id: 'three', title: 'Third', content: 'And opens again on the next one.' },
      ]}
    >
      <Stack align="flex-start" p="xl">
        <Button onClick={() => setStarted(true)}>Start the tour</Button>
        <Button data-onboarding-tour-id="one" variant="light">
          One
        </Button>
        <Box h={1200} />
        <Group w="100%" justify="flex-end">
          <Button data-onboarding-tour-id="two" variant="light">
            Two
          </Button>
        </Group>
        <Button data-onboarding-tour-id="three" variant="light">
          Three
        </Button>
      </Stack>
    </OnboardingTour>
  );
}

export function TourWithPositioning() {
  const steps: OnboardingTourStep[] = [
    {
      id: 'welcome',
      title: 'Welcome to Mantine',
      content: 'Mantine is a react components',
      focusRevealProps: {
        popoverProps: {
          position: 'top',
        },
      },
    },
    {
      id: 'login',
      title: 'Focus',
      content: 'Focus Reveal component',
    },
    {
      id: 'disabled',
      title: 'Onboarding',
      content: 'Use Focus Reveal',
      focusRevealProps: {
        overlayProps: {
          color: 'rgba(255, 0, 0, 0.5)',
        },
        popoverProps: {
          position: 'bottom',
        },
      },
    },
    {
      id: 'ask-help',
      title: 'Finish',
      content: 'You are ready to use Mantine',
    },
  ];

  return (
    <Center p={256} h="100vh">
      <OnboardingTour started tour={steps} withSkipButton={false} nextStepNavigation="Prossimo">
        <SubComponent />
        <Button data-onboarding-tour-id="login">Login</Button>
        <Button data-onboarding-tour-id="ask-help">Ask Help</Button>
        <Button data-onboarding-tour-id="disabled" disabled>
          Disabled
        </Button>
      </OnboardingTour>
    </Center>
  );
}

export function OnboardingTourProvider(props: OnboardingTourProps) {
  const [started, { open, close }] = useDisclosure(false);

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      maw={400}
      {...props}
    >
      <Container>
        <Group align="center" justify="space-between">
          <IconBrandMantine size={48} color="violet" />
          <Group>
            <Button variant="light" onClick={open}>
              Start Tour
            </Button>
            <Button data-onboarding-tour-id="login">Login</Button>
            <Button data-onboarding-tour-id="ask-help">Ask Help</Button>
          </Group>
        </Group>

        <Divider my={16} />

        <Flex gap={32}>
          <Box w={300}>
            <NavLink
              href="#required-for-focus"
              label="With icon"
              leftSection={<IconHome2 size={16} stroke={1.5} />}
            />
            <NavLink
              href="#required-for-focus"
              label="With right section"
              leftSection={<IconGauge size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
            />

            <NavLink
              data-onboarding-tour-id="disabled"
              href="#required-for-focus"
              label="Disabled"
              leftSection={<IconCircleOff size={16} stroke={1.5} />}
              disabled
            />

            <NavLink
              href="#required-for-focus"
              label="With description"
              description="Additional information"
              leftSection={
                <Badge size="xs" color="red" circle>
                  3
                </Badge>
              }
            />
            <NavLink
              href="#required-for-focus"
              label="Active subtle"
              leftSection={<IconActivity size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
              variant="subtle"
              active
            />
            <NavLink
              data-onboarding-tour-id="active-light"
              href="#required-for-focus"
              label="Active light"
              leftSection={<IconActivity size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
              active
            />
            <NavLink
              href="#required-for-focus"
              label="Active filled"
              leftSection={<IconActivity size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
              variant="filled"
              active
            />
          </Box>

          <Divider my={16} orientation="vertical" />

          <Center w="100%">
            <Testimonials data-onboarding-tour-id="welcome" testimonial={0} />
          </Center>
        </Flex>
      </Container>
    </OnboardingTour>
  );
}

export function FocusRevealProps(props: OnboardingTourProps) {
  const [started, { open, close }] = useDisclosure(false);

  const customPopoverContent = (controller: OnboardingTourController) => {
    if (!controller.currentStep) {
      return null;
    }

    const { title, description } = controller.currentStep as OnboardingTourStep;

    return (
      <>
        <BackgroundImage
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-6.png"
          radius="md"
        >
          <Stack m={32}>
            <Group justify="right">
              <Button size="xs" onClick={controller.nextStep}>
                Next
              </Button>
            </Group>
            <Title order={4}>{title as string}</Title>
            <Text>{description as string}</Text>
          </Stack>
        </BackgroundImage>
      </>
    );
  };

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      content={customPopoverContent}
      focusRevealProps={{
        popoverProps: {
          styles: {
            dropdown: {
              padding: 0,
            },
          },
        },
      }}
      maw={400}
      {...props}
    >
      <Container>
        <Group align="center" justify="space-between">
          <IconBrandMantine size={48} color="violet" />
          <Group>
            <Button variant="light" onClick={open}>
              Start Tour
            </Button>
            <Button data-onboarding-tour-id="login">Login</Button>
            <Button data-onboarding-tour-id="ask-help">Ask Help</Button>
          </Group>
        </Group>

        <Divider my={16} />

        <Flex gap={32}>
          <Box w={300}>
            <NavLink
              href="#required-for-focus"
              label="With icon"
              leftSection={<IconHome2 size={16} stroke={1.5} />}
            />
            <NavLink
              href="#required-for-focus"
              label="With right section"
              leftSection={<IconGauge size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
            />

            <NavLink
              data-onboarding-tour-id="disabled"
              href="#required-for-focus"
              label="Disabled"
              leftSection={<IconCircleOff size={16} stroke={1.5} />}
              disabled
            />

            <NavLink
              href="#required-for-focus"
              label="With description"
              description="Additional information"
              leftSection={
                <Badge size="xs" color="red" circle>
                  3
                </Badge>
              }
            />
            <NavLink
              href="#required-for-focus"
              label="Active subtle"
              leftSection={<IconActivity size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
              variant="subtle"
              active
            />
            <NavLink
              data-onboarding-tour-id="active-light"
              href="#required-for-focus"
              label="Active light"
              leftSection={<IconActivity size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
              active
            />
            <NavLink
              href="#required-for-focus"
              label="Active filled"
              leftSection={<IconActivity size={16} stroke={1.5} />}
              rightSection={
                <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
              }
              variant="filled"
              active
            />
          </Box>

          <Divider my={16} orientation="vertical" />

          <Center w="100%">
            <Testimonials data-onboarding-tour-id="welcome" testimonial={0} />
          </Center>
        </Flex>
      </Container>
    </OnboardingTour>
  );
}

export function OnboardingTourProviderClasses(props: OnboardingTourProps) {
  const [started, { open, close }] = useDisclosure(false);

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      classNames={classes}
      maw={400}
      {...props}
    >
      <Container>
        <Group align="center" justify="space-between">
          <IconBrandMantine size={48} color="violet" />
          <Group>
            <Button variant="light" onClick={open}>
              Start Tour
            </Button>
            <Button data-onboarding-tour-id="login">Login</Button>
            <Button data-onboarding-tour-id="ask-help">Ask Help</Button>
          </Group>
        </Group>

        <Divider my={16} />

        <Flex gap={32}>
          <Center w="100%">
            <Testimonials data-onboarding-tour-id="welcome" testimonial={0} />
          </Center>
        </Flex>
      </Container>
    </OnboardingTour>
  );
}

export function ResponsiveOnboardingTour(props: OnboardingTourProps) {
  const [started, { open, close }] = useDisclosure(false);

  const responsiveSteps: OnboardingTourStep[] = [
    {
      id: 'welcome',
      title: 'Responsive Onboarding Tour',
      content:
        'This tour adapts to mobile devices! Resize your browser window to see the responsive behavior in action.',
    },
    {
      id: 'top-button',
      title: 'Mobile Positioning',
      content:
        'On mobile devices, the guide automatically positions itself at the top or bottom of the screen.',
    },
    {
      id: 'left-button',
      title: 'Smart Scrolling',
      content:
        'Elements are automatically scrolled into view with appropriate alignment based on the guide position.',
    },
    {
      id: 'right-button',
      title: 'Full-Width Layout',
      content: 'On mobile, the guide uses a full-width layout with proper spacing for better UX.',
    },
  ];

  return (
    <OnboardingTour
      tour={responsiveSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      maw={400}
      {...props}
    >
      <Container>
        <Group align="center" justify="space-between">
          <IconBrandMantine size={48} color="violet" />
          <Group>
            <Button variant="light" onClick={open}>
              Start Tour
            </Button>
            <Button data-onboarding-tour-id="top-button">Top Button</Button>
            <Button data-onboarding-tour-id="left-button">Left Button</Button>
            <Button data-onboarding-tour-id="right-button">Right Button</Button>
          </Group>
        </Group>

        <Divider my={16} />

        <Flex gap={32}>
          <Center w="100%">
            <Testimonials data-onboarding-tour-id="welcome" testimonial={0} />
          </Center>
        </Flex>
      </Container>
    </OnboardingTour>
  );
}
