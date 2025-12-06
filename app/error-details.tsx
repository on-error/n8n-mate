import { CodeBlock } from '@/components/code-block';
import { TerminalHeader } from '@/components/terminal-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TerminalColors } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ErrorDetails {
  workflowName: string;
  error: {
    message: string;
    code: string;
    node: {
      name: string;
      type: string;
    };
    timestamp: string;
  };
}

export default function ErrorDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  // In a real app, this would come from the route params or API
  const errorDetails: ErrorDetails = {
    workflowName: params.workflowName as string || 'send_welcome_email',
    error: {
      message: params.errorMessage as string || "Connection timeout: Unable to connect to SMTP server at smtp.example.com:587",
      code: params.errorCode as string || "ECONNRESET",
      node: {
        name: params.nodeName as string || "Send Email",
        type: params.nodeType as string || "n8n-nodes-base.emailSend",
      },
      timestamp: params.timestamp as string || "2023-10-27T10:30:00.123Z",
    },
  };

  const handleRetry = () => {
    console.log('Retry workflow:', errorDetails.workflowName);
    // TODO: Implement retry logic
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView
        style={styles.content}
        lightColor={TerminalColors.darkBackground}
        darkColor={TerminalColors.darkBackground}>
        <TerminalHeader title="ERROR DETAILS" />
        
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.workflowHeader}>
            <ThemedText style={styles.workflowCommand} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
              &gt; {errorDetails.workflowName}
            </ThemedText>
            <ThemedText style={styles.failedStatus} lightColor="#EF4444" darkColor="#EF4444">
              [FAILED]
            </ThemedText>
          </View>

          <View style={styles.errorContainer}>
            <ThemedText style={styles.jsonText} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
              {`error {
  "message": "${errorDetails.error.message}",
  "code": "${errorDetails.error.code}",
  "node": {
    "name": "${errorDetails.error.node.name}",
    "type": "${errorDetails.error.node.type}"
  },
  "timestamp": "${errorDetails.error.timestamp}"
}`}
            </ThemedText>
          </View>

          <View style={styles.commandContainer}>
            <CodeBlock
              comment=""
              command="execute_workflow --retry"
              commandColor={TerminalColors.orange}
              onPress={handleRetry}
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
    padding: 20,
    paddingBottom: 40,
  },
  workflowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  workflowCommand: {
    fontSize: 16,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  failedStatus: {
    fontSize: 14,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: TerminalColors.codeBlockBackground,
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  jsonText: {
    fontSize: 14,
    fontFamily: 'monospace',
    lineHeight: 20,
  },
  commandContainer: {
    marginTop: 'auto',
  },
});

