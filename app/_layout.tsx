import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import 'react-native-reanimated';

import { TerminalColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

export const unstable_settings = {
  initialRouteName: 'system-log',
};

// Custom dark theme with black background to match terminal aesthetic
const CustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: TerminalColors.darkBackground,
    card: TerminalColors.darkBackground,
    text: TerminalColors.textLight,
    border: '#2A2A2A',
    notification: TerminalColors.orange,
  },
};

// Single QueryClient instance for the whole app
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 30,
    },
  },
});

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(TerminalColors.darkBackground);
  }, []);

  return (
    <View style={styles.container}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={CustomDarkTheme}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: TerminalColors.darkBackground },
              animation: 'fade',
              animationDuration: 150,
              animationTypeForReplace: 'push',
            }}
            initialRouteName="system-log">
            <Stack.Screen
              name="connect-instance"
              options={{
                headerShown: false,
                contentStyle: { backgroundColor: TerminalColors.darkBackground },
                animation: 'fade',
              }}
            />
            <Stack.Screen
              name="system-log"
              options={{
                headerShown: false,
                contentStyle: { backgroundColor: TerminalColors.darkBackground },
                animation: 'fade',
              }}
            />
            <Stack.Screen
              name="execution-log"
              options={{
                headerShown: false,
                contentStyle: { backgroundColor: TerminalColors.darkBackground },
                animation: 'fade',
              }}
            />
            <Stack.Screen
              name="error-details"
              options={{
                headerShown: false,
                contentStyle: { backgroundColor: TerminalColors.darkBackground },
                animation: 'fade',
              }}
            />
            <Stack.Screen
              name="(tabs)"
              options={{
                headerShown: false,
                contentStyle: { backgroundColor: TerminalColors.darkBackground },
                animation: 'fade',
              }}
            />
            <Stack.Screen
              name="modal"
              options={{
                presentation: 'modal',
                title: 'Modal',
                contentStyle: { backgroundColor: TerminalColors.darkBackground },
              }}
            />
          </Stack>
          <StatusBar
            style="light"
            backgroundColor={TerminalColors.darkBackground}
          />
        </ThemeProvider>
      </QueryClientProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TerminalColors.darkBackground,
  },
});
