import { CodeBlock } from '@/components/code-block';
import { TerminalHeader } from '@/components/terminal-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { TerminalColors } from '@/constants/theme';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SystemLogScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView
        style={styles.content}
        lightColor={TerminalColors.darkBackground}
        darkColor={TerminalColors.darkBackground}>
        <TerminalHeader title="SYSTEM LOG" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.mainContent}>
            <View style={styles.iconContainer}>
              <IconSymbol name="server.rack" size={80} color={TerminalColors.textLight} />
            </View>
            <ThemedText
              style={styles.noInstancesText}
              lightColor={TerminalColors.textLight}
              darkColor={TerminalColors.textLight}>
              NO INSTANCES. DECLARE NEW N8N ENTITY.
            </ThemedText>
          </View>
          <View style={styles.codeBlockContainer}>
            <CodeBlock
              comment="// Execute command to add a new n8n instance"
              command='add_instance("https://your-n8n.url")'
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
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  iconContainer: {
    marginBottom: 32,
  },
  noInstancesText: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'monospace',
    lineHeight: 32,
  },
  codeBlockContainer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
});

