
import { useState } from 'react';
import {
  MantineProvider,
  ColorSchemeProvider,
  Paper,
  Text,
  Button,
  Switch,
  Group,
  useMantineTheme,
  AppShell,
  Header,
  Title,
  Box,
  Flex,
} from '@mantine/core';
import { useHotkeys, useLocalStorage } from '@mantine/hooks';

type ColorScheme = 'light' | 'dark';

function MantineShowcase() {
  const [colorScheme, setColorScheme] = useLocalStorage<ColorScheme>({
    key: 'mantine-color-scheme',
    defaultValue: 'light',
    getInitialValueInEffect: true,
  });

  const toggleColorScheme = (value?: ColorScheme) =>
    setColorScheme(value || (colorScheme === 'dark' ? 'light' : 'dark'));

  useHotkeys([['mod+J', () => toggleColorScheme()]]);

  const theme = useMantineTheme();

  return (
    <ColorSchemeProvider
      colorScheme={colorScheme}
      toggleColorScheme={toggleColorScheme}
    >
      <MantineProvider
        theme={{ colorScheme }}
        withGlobalStyles
        withNormalizeCSS
      >
        <AppShell
          padding="md"
          header={
            <Header
              height={60}
              p="xs"
              sx={{
                backgroundColor:
                  colorScheme === 'dark'
                    ? theme.colors.dark[7]
                    : theme.colors.gray[0],
                borderBottom: `1px solid ${
                  colorScheme === 'dark'
                    ? theme.colors.dark[5]
                    : theme.colors.gray[2]
                }`,
              }}
            >
              <Flex align="center" justify="space-between" h="100%">
                <Title order={3}>Mantine Showcase</Title>
                <Switch
                  checked={colorScheme === 'dark'}
                  onChange={() =>
                    toggleColorScheme(
                      colorScheme === 'dark' ? 'light' : 'dark'
                    )
                  }
                  size="lg"
                  onLabel="Dark"
                  offLabel="Light"
                />
              </Flex>
            </Header>
          }
          styles={{
            main: {
              backgroundColor:
                colorScheme === 'dark'
                  ? theme.colors.dark[8]
                  : theme.colors.gray[1],
            },
          }}
        >
          <Box p="lg">
            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
              <Text size="xl" weight={500} mb="md">
                Welcome to the Mantine Showcase!
              </Text>
              <Text mb="lg">
                This page demonstrates a few of the many components available in
                the Mantine library. Use the switch in the header to toggle
                between light and dark modes.
              </Text>
              <Group>
                <Button variant="filled">Primary Button</Button>
                <Button variant="light">Light Button</Button>
                <Button variant="outline">Outline Button</Button>
              </Group>
            </Paper>
          </Box>
        </AppShell>
      </MantineProvider>
    </ColorSchemeProvider>
  );
}

export default MantineShowcase;
