import { ExecutionLogItem, ExecutionLogItem as ExecutionLogItemType } from '@/components/execution-log-item';
import { TerminalHeader } from '@/components/terminal-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { TerminalColors } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type FilterType = 'all' | 'errors';

export default function ExecutionLogScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const instanceId = params.instanceId as string;
  const [filter, setFilter] = useState<FilterType>('all');
  const [refreshing, setRefreshing] = useState(false);

  // Mock execution log data - in real app, this would come from API
  const [executions] = useState<ExecutionLogItemType[]>([
    {
      id: '1',
      title: 'Webhook Trigger',
      status: 'OK',
      instanceName: 'n8n-prod-01',
      workflowId: 'wkfl_xyz123',
      timestamp: '2023-10-27 10:30:05 UTC',
    },
    {
      id: '2',
      title: 'send_welcome_email',
      status: 'ERR',
      instanceName: 'n8n-staging',
      workflowId: 'wkfl_abc789',
      timestamp: '2023-10-27 10:28:15 UTC',
      errorDetails: {
        message: "Connection timeout: Unable to connect to SMTP server at smtp.example.com:587",
        code: "ECONNRESET",
        node: {
          name: "Send Email",
          type: "n8n-nodes-base.emailSend",
        },
      },
    },
    {
      id: '3',
      title: 'Update Google Sheet',
      status: 'OK',
      instanceName: 'n8n-prod-01',
      workflowId: 'wkfl_def456',
      timestamp: '2023-10-27 10:25:40 UTC',
    },
  ]);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleRetry = (execution: ExecutionLogItemType) => {
    console.log('Retry execution:', execution);
    // TODO: Implement retry logic
  };

  const filteredExecutions = filter === 'errors' 
    ? executions.filter(e => e.status === 'ERR')
    : executions;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView
        style={styles.content}
        lightColor={TerminalColors.darkBackground}
        darkColor={TerminalColors.darkBackground}>
        
        <TerminalHeader title="WORKFLOWS" />

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
            <IconSymbol name="refresh" size={18} color={TerminalColors.textLight} />
            <ThemedText style={styles.refreshText} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
              pull_to_refresh()
            </ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.filterContainer}>
          <ThemedText style={styles.filterLabel} lightColor={TerminalColors.textGray} darkColor={TerminalColors.textGray}>
            filter:
          </ThemedText>
          <TouchableOpacity onPress={() => setFilter('all')}>
            <ThemedText 
              style={[styles.filterOption, filter === 'all' && styles.filterOptionActive]} 
              lightColor={filter === 'all' ? TerminalColors.orange : TerminalColors.textGray} 
              darkColor={filter === 'all' ? TerminalColors.orange : TerminalColors.textGray}>
              --all
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setFilter('errors')}>
            <ThemedText 
              style={[styles.filterOption, filter === 'errors' && styles.filterOptionActive]} 
              lightColor={filter === 'errors' ? TerminalColors.orange : TerminalColors.textGray} 
              darkColor={filter === 'errors' ? TerminalColors.orange : TerminalColors.textGray}>
              --errors
            </ThemedText>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredExecutions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ExecutionLogItem execution={item} onRetry={handleRetry} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={TerminalColors.orange}
            />
          }
        />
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
  headerContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: 24,
    flex: 1,
    justifyContent: 'center',
  },
  tab: {
    paddingBottom: 4,
  },
  tabTextActive: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
  headerIcon: {
    padding: 4,
  },
  actionsContainer: {
    display: 'flex',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  refreshText: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
    gap: 12,
  },
  filterLabel: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
  filterOption: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
  filterOptionActive: {
    fontWeight: '600',
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
});

