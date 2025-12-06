import { TerminalColors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { IconSymbol } from './ui/icon-symbol';

interface TerminalHeaderProps {
  title: string;
  onEnvelopePress?: () => void;
}

export function TerminalHeader({
  title,
  onEnvelopePress,
}: TerminalHeaderProps) {
  return (
    <ThemedView
      style={styles.header}
      lightColor={TerminalColors.darkBackground}
      darkColor={TerminalColors.darkBackground}
    >
      <View style={styles.headerContent}>
        <ThemedText
          style={styles.logo}
          lightColor={TerminalColors.orange}
          darkColor={TerminalColors.orange}
        >
          n8n
        </ThemedText>
        <ThemedText
          style={styles.title}
          lightColor={TerminalColors.textLight}
          darkColor={TerminalColors.textLight}
        >
          {title}
        </ThemedText>
        <View style={{ visibility: 'hidden' }}></View>
      </View>
      {onEnvelopePress && (
        <TouchableOpacity onPress={onEnvelopePress} style={styles.iconButton}>
          <IconSymbol
            name="envelope"
            size={24}
            color={TerminalColors.textLight}
          />
        </TouchableOpacity>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    gap: 12,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  iconButton: {
    padding: 4,
  },
});
