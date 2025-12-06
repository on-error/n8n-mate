import { CodeBlock } from '@/components/code-block';
import { TerminalHeader } from '@/components/terminal-header';
import { TerminalInput } from '@/components/terminal-input';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { TerminalColors } from '@/constants/theme';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ConnectInstanceScreen() {
  const [instanceUrl, setInstanceUrl] = useState('');
  const [apiKey, setApiKey] = useState('');

  const handleConnect = () => {
    // Handle connection logic here
    console.log('Connecting to:', instanceUrl);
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
            <View style={styles.exampleUrlContainer}>
              <ThemedText style={styles.label} lightColor={TerminalColors.textComment} darkColor={TerminalColors.textComment}>
                // Instance URL
              </ThemedText>
              <View style={styles.exampleUrlRow}>
                <IconSymbol name="arrow.right" size={20} color={TerminalColors.orange} style={styles.arrowIcon} />
                <ThemedText style={styles.exampleUrl} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
                  your-n8n.cloud.n8n.io
                </ThemedText>
              </View>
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

