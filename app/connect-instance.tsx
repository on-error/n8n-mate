import { CodeBlock } from '@/components/code-block';
import { TerminalHeader } from '@/components/terminal-header';
import { TerminalInput } from '@/components/terminal-input';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TerminalColors } from '@/constants/theme';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CREDENTIALS_KEY = 'n8n-mate-credentials';

export default function ConnectInstanceScreen() {
  const [instanceUrl, setInstanceUrl] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [instanceName, setInstanceName] = useState('');

  const handleConnect = async () => {
    try {
      // Handle connection logic here
      console.log('Connecting to:', instanceUrl);
      
      if (!instanceUrl || !apiKey) {
        console.warn('Please fill in both URL and API Key');
        return;
      }
      // Generate instance ID if name is provided, otherwise use timestamp
      const instanceId = instanceName || `inst-${Date.now().toString().slice(-3)}`;
      
      const newInstance = {
        id: instanceId,
        name: instanceName || instanceId,
        url: instanceUrl,
        apiKey: apiKey
      };
      
      // Get existing instances
      const existingData = await SecureStore.getItemAsync(CREDENTIALS_KEY);
      const existingInstances = existingData ? JSON.parse(existingData) : [];
      console.log('existingInstances', existingInstances);
      // Add new instance to array
      const updatedInstances = [...existingInstances, newInstance];
      
      // Save to secure store
      await SecureStore.setItemAsync(CREDENTIALS_KEY, JSON.stringify(updatedInstances));
      
      router.push('/system-log');
    } catch (error) {
      console.error('Error saving credentials:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView
        style={styles.content}
        lightColor={TerminalColors.darkBackground}
        darkColor={TerminalColors.darkBackground}>
        <TerminalHeader title="CONNECT INSTANCE" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.inputsContainer}>
            <TerminalInput
              label="// Instance name"
              placeholder="Enter your instance name"
              // secureTextEntry
              value={instanceName}
              onChangeText={setInstanceName}
            />
            <View style={styles.exampleUrlContainer}>
              {/* <ThemedText style={styles.label} lightColor={TerminalColors.textComment} darkColor={TerminalColors.textComment}>
                // Instance URL
              </ThemedText> */}
              <TerminalInput
                label="// Instance URL"
                placeholder="you-n8n.cloud.n8n.io"
                // secureTextEntry
                value={instanceUrl}
                onChangeText={setInstanceUrl}
              />
              <ThemedText style={styles.helperText} lightColor={TerminalColors.textComment} darkColor={TerminalColors.textComment}>
                Supports n8n Cloud and Self-Hosted instances
              </ThemedText>
            </View>
            <TerminalInput
              label="// API Key"
              placeholder="Enter your API key"
              secureTextEntry
              value={apiKey}
              onChangeText={setApiKey}
            />
          </View>
          <View style={styles.codeBlockContainer}>
            <CodeBlock
              comment="// Execute command to connect to n8n"
              command="connect_instance()"
              onPress={handleConnect}
            />
          </View>
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  inputsContainer: {
    marginTop: 20,
  },
  codeBlockContainer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
  exampleUrlContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  exampleUrlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  arrowIcon: {
    marginRight: 8,
  },
  exampleUrl: {
    fontSize: 16,
    fontFamily: 'monospace',
  },
  helperText: {
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'monospace',
  },
});

