import { TerminalColors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { IconSymbol } from './ui/icon-symbol';

export type InstanceStatus = 'ACTIVE' | 'ERROR' | 'IDLE';

export interface Instance {
  id: string;
  name: string;
  url: string;
  status: InstanceStatus;
  uptime?: string;
  workflows?: number;
  lastError?: string;
  lastActivity?: string;
}

interface InstanceCardProps {
  instance: Instance;
  onPlay?: (instance: Instance) => void;
  onInfo?: (instance: Instance) => void;
  onRefresh?: (instance: Instance) => void;
}

const getStatusColor = (status: InstanceStatus): string => {
  switch (status) {
    case 'ACTIVE':
      return TerminalColors.orange;
    case 'ERROR':
      return '#EF4444';
    case 'IDLE':
      return '#F59E0B';
    default:
      return TerminalColors.textGray;
  }
};

export function InstanceCard({ instance, onPlay, onInfo, onRefresh }: InstanceCardProps) {
  const statusColor = getStatusColor(instance.status);

  return (
    <ThemedView
      style={styles.card}
      lightColor={TerminalColors.codeBlockBackground}
      darkColor={TerminalColors.codeBlockBackground}>
      <View style={styles.topRow}>
        <ThemedText style={styles.instanceId} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
          {instance.id}
        </ThemedText>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <ThemedText style={styles.statusText} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
            {instance.status}
          </ThemedText>
        </View>
      </View>

      <View style={styles.contentRow}>
        <View style={styles.details}>
          {instance.uptime && (
            <ThemedText style={styles.detailText} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
              uptime: {instance.uptime}
            </ThemedText>
          )}
          {instance.workflows !== undefined && (
            <ThemedText style={styles.detailText} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
              workflows: {instance.workflows}
            </ThemedText>
          )}
          {instance.lastError && (
            <ThemedText style={[styles.detailText, styles.errorText]} lightColor="#EF4444" darkColor="#EF4444">
              last error: {instance.lastError}
            </ThemedText>
          )}
          {instance.lastActivity && (
            <ThemedText style={styles.detailText} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
              last activity: {instance.lastActivity}
            </ThemedText>
          )}
        </View>

        <View style={styles.actions}>
          {instance.status === 'ERROR' && onRefresh && (
            <TouchableOpacity style={styles.actionButton} onPress={() => onRefresh(instance)}>
              <IconSymbol name="refresh" size={18} color={TerminalColors.textLight} />
            </TouchableOpacity>
          )}
          {instance.status !== 'ERROR' && onPlay && (
            <TouchableOpacity style={styles.actionButton} onPress={() => onPlay(instance)}>
              <IconSymbol name="play" size={18} color={TerminalColors.textLight} />
            </TouchableOpacity>
          )}
          {onInfo && (
            <TouchableOpacity style={styles.actionButton} onPress={() => onInfo(instance)}>
              <ThemedText style={styles.infoIcon} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
                i
              </ThemedText>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    marginBottom: 12,
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  instanceId: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'monospace',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  contentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  details: {
    flex: 1,
    gap: 4,
  },
  detailText: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
  errorText: {
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginLeft: 16,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 4,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
});

