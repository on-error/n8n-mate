import { TerminalColors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export interface ExecutionLogItem {
  id: string;
  title: string;
  status: 'OK' | 'ERR';
  instanceName: string;
  workflowId: string;
  timestamp: string;
  errorDetails?: {
    message: string;
    code: string;
    node: {
      name: string;
      type: string;
    };
  };
}

interface ExecutionLogItemProps {
  execution: ExecutionLogItem;
  onRetry?: (execution: ExecutionLogItem) => void;
}

export function ExecutionLogItem({ execution, onRetry }: ExecutionLogItemProps) {
  const router = useRouter();
  const isError = execution.status === 'ERR';
  const statusColor = isError ? '#EF4444' : '#10B981';

  const handleCardPress = () => {
    if (isError && execution.errorDetails) {
      router.push({
        pathname: '/error-details',
        params: {
          workflowName: execution.title,
          errorMessage: execution.errorDetails.message,
          errorCode: execution.errorDetails.code,
          nodeName: execution.errorDetails.node.name,
          nodeType: execution.errorDetails.node.type,
          timestamp: execution.timestamp,
        },
      });
    }
  };

  return (
    <TouchableOpacity onPress={handleCardPress} activeOpacity={isError ? 0.7 : 1}>
      <ThemedView
        style={[styles.card, isError && styles.errorCard]}
        lightColor={TerminalColors.codeBlockBackground}
        darkColor={TerminalColors.codeBlockBackground}>
        <View style={styles.cardHeader}>
          <ThemedText style={styles.title} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
            {execution.title}
          </ThemedText>
          <ThemedText style={[styles.status, { color: statusColor }]}>
            [{execution.status}]
          </ThemedText>
        </View>

        <ThemedText style={styles.details} lightColor={TerminalColors.textGray} darkColor={TerminalColors.textGray}>
          Instance: {execution.instanceName} / ID: {execution.workflowId}
        </ThemedText>

        <ThemedText style={styles.timestamp} lightColor={TerminalColors.textGray} darkColor={TerminalColors.textGray}>
          {execution.timestamp}
        </ThemedText>

        {isError && onRetry && (
          <View style={styles.retryContainer}>
            <TouchableOpacity onPress={() => onRetry(execution)}>
              <ThemedText style={styles.retryCommand} lightColor={TerminalColors.orange} darkColor={TerminalColors.orange}>
                $&gt; retry_execution()
              </ThemedText>
            </TouchableOpacity>
          </View>
        )}
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    marginBottom: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  errorCard: {
    borderLeftColor: '#EF4444',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    flex: 1,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'monospace',
    marginLeft: 8,
  },
  details: {
    fontSize: 14,
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
    fontFamily: 'monospace',
    marginBottom: 8,
  },
  retryContainer: {
    marginTop: 8,
  },
  retryCommand: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
});

