// src_temp/src/components/Button/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Pressable } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  active?: boolean;
  disabled?: boolean;
}

const Button = ({ title, onPress, active = false, disabled = false }: ButtonProps) => {
  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={[
        styles.button,
        active && styles.activeButton,
        disabled && styles.disabledButton,
      ]}
    >
      <Text style={[styles.buttonText, active && styles.activeText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007aff',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginVertical: 4,
  },
  activeButton: {
    backgroundColor: '#0056b3',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  activeText: {
    color: '#fff',
  },
});

export default Button;