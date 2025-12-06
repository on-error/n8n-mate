import { Fonts, TerminalColors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface CodeBlockProps {
  comment: string;
  command: string;
  commandColor?: string;
  onPress?: () => void;
}

export function CodeBlock({ comment, command, commandColor = TerminalColors.orange, onPress }: CodeBlockProps) {
  const content = (
    <>
      <ThemedText style={styles.comment} lightColor={TerminalColors.textComment} darkColor={TerminalColors.textComment}>
        {comment}
      </ThemedText>
      <View style={styles.commandRow}>
        <ThemedText style={styles.prompt} lightColor={TerminalColors.textLight} darkColor={TerminalColors.textLight}>
          $&gt;
        </ThemedText>
        <ThemedText style={[styles.command, { color: commandColor }]}>
          {command}
        </ThemedText>
      </View>
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <ThemedView
          style={styles.container}
          lightColor={TerminalColors.codeBlockBackground}
          darkColor={TerminalColors.codeBlockBackground}>
          {content}
        </ThemedView>
      </TouchableOpacity>
    );
  }

  return (
    <ThemedView
      style={styles.container}
      lightColor={TerminalColors.codeBlockBackground}
      darkColor={TerminalColors.codeBlockBackground}>
      {content}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
  },
  comment: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: Fonts.mono,
  },
  commandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  prompt: {
    fontSize: 16,
    fontFamily: Fonts.mono,
  },
  command: {
    fontSize: 16,
    fontFamily: Fonts.mono,
  },
});

