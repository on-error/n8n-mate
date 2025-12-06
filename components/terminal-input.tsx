import { TerminalColors } from '@/constants/theme';
import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { ThemedText } from './themed-text';
import { IconSymbol } from './ui/icon-symbol';

interface TerminalInputProps extends TextInputProps {
  label: string;
  placeholder?: string;
  helperText?: string;
  secureTextEntry?: boolean;
  value: string;
  onChangeText: (text: string) => void;
}

export function TerminalInput({
  label,
  placeholder,
  helperText,
  secureTextEntry = false,
  value,
  onChangeText,
  ...textInputProps
}: TerminalInputProps) {
  const [showSecureTextEntry, setShowSecureTextEntry] =
    useState(secureTextEntry);

  return (
    <View style={styles.container}>
      <ThemedText
        style={styles.label}
        lightColor={TerminalColors.textComment}
        darkColor={TerminalColors.textComment}
      >
        {label}
      </ThemedText>
      <View style={styles.inputContainer}>
        <IconSymbol
          name="arrow.right"
          size={20}
          color={TerminalColors.orange}
          style={styles.arrowIcon}
        />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={TerminalColors.textGray}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={showSecureTextEntry}
          autoCapitalize="none"
          autoCorrect={false}
          {...textInputProps}
        />
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setShowSecureTextEntry(!showSecureTextEntry)}
          >
            {showSecureTextEntry ? (
              <IconSymbol
                type="antdesign"
                name="lock"
                size={20}
                color={TerminalColors.textLight}
                style={styles.lockIcon}
              />
            ) : (
              <IconSymbol
                type="antdesign"
                name="unlock"
                size={20}
                color={TerminalColors.textLight}
                style={styles.lockIcon}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
      {helperText && (
        <ThemedText
          style={styles.helperText}
          lightColor={TerminalColors.textComment}
          darkColor={TerminalColors.textComment}
        >
          {helperText}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
    paddingBottom: 8,
  },
  arrowIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: TerminalColors.textLight,
    fontSize: 16,
    fontFamily: 'monospace',
    paddingVertical: 4,
  },
  lockIcon: {
    marginLeft: 8,
  },
  helperText: {
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'monospace',
  },
});
