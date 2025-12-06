import { CodeBlock } from '@/components/code-block';
import { Instance, InstanceCard } from '@/components/instance-card';
import { SearchBar } from '@/components/search-bar';
import { TerminalHeader } from '@/components/terminal-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { TerminalColors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CREDENTIALS_KEY = 'n8n-mate-credentials';

export default function SystemLogScreen() {
  const router = useRouter();
  const [instances, setInstances] = useState<Instance[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInstances();
  }, []);

  const loadInstances = async () => {
    try {
      const data = await SecureStore.getItemAsync(CREDENTIALS_KEY);
      if (data) {
        const parsedInstances = JSON.parse(data);
        // Transform stored data to Instance format with mock data for display
        const formattedInstances: Instance[] = Array.isArray(parsedInstances)
          ? parsedInstances.map((inst: any, index: number) => ({
              id: inst.id || inst.name || `inst-${String(index + 1).padStart(3, '0')}`,
              name: inst.name || inst.id,
              url: inst.url,
              status: inst.status || (index % 3 === 0 ? 'ERROR' : index % 3 === 1 ? 'IDLE' : 'ACTIVE'),
              uptime: inst.uptime || `${Math.floor(Math.random() * 24)}h${String(Math.floor(Math.random() * 60)).padStart(2, '0')}m`,
              workflows: inst.workflows || Math.floor(Math.random() * 10) + 1,
              lastError: inst.status === 'ERROR' ? `Workflow 'Payments' failed` : undefined,
              lastActivity: inst.status === 'IDLE' ? `${Math.floor(Math.random() * 5) + 1}h ago` : undefined,
            }))
          : [];
        setInstances(formattedInstances);
      }
    } catch (error) {
      console.error('Error loading instances:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddInstance = () => {
    router.push('/connect-instance');
  };

  const handlePlay = (instance: Instance) => {
    console.log('Play instance:', instance);
    // TODO: Implement play action
  };

  const handleInfo = (instance: Instance) => {
    router.push({
      pathname: '/execution-log',
      params: { instanceId: instance.id, instanceName: instance.name },
    });
  };

  const handleRefresh = (instance: Instance) => {
    console.log('Refresh instance:', instance);
    // TODO: Implement refresh action
  };

  const filteredInstances = instances.filter(
    (instance) =>
      instance.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      instance.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      instance.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Show empty state if no instances
  if (!loading && instances.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ThemedView
          style={styles.content}
          lightColor={TerminalColors.darkBackground}
          darkColor={TerminalColors.darkBackground}>
          <TerminalHeader title="SYSTEM LOG" />
          <View style={styles.emptyContainer}>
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
                onPress={handleAddInstance}
              />
            </View>
          </View>
        </ThemedView>
      </SafeAreaView>
    );
  }

  // Show dashboard if instances exist
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView
        style={styles.content}
        lightColor={TerminalColors.darkBackground}
        darkColor={TerminalColors.darkBackground}>
        <TerminalHeader title="SYSTEM LOG" />
        <View style={styles.dashboardContent}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          <FlatList
            data={filteredInstances}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <InstanceCard
                instance={item}
                onPlay={handlePlay}
                onInfo={handleInfo}
                onRefresh={handleRefresh}
              />
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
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
  emptyContainer: {
    flex: 1,
    padding: 20,
  },
  dashboardContent: {
    flex: 1,
    padding: 20,
  },
  listContent: {
    paddingBottom: 20,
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
