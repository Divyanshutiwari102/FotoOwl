// src/components/Modal/Modal.tsx
import React from 'react';
import { Modal, View, Text, TouchableWithoutFeedback, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

interface ModalProps {
  visible: boolean;
  onRequestClose: () => void;
  children: React.ReactNode;
  transparent?: boolean;
  animationType?: 'fade' | 'slide' | 'none';
}

const ModalComponent = ({
  visible,
  onRequestClose,
  children,
  transparent = true,
  animationType = 'fade',
  ...props
}: ModalProps) => {
  return (
    <Modal
      transparent={transparent}
      animationType={animationType}
      visible={visible}
      onRequestClose={onRequestClose}
      {...props}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : null}
      >
        <View style={styles.content}>
          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    maxWidth: 400,
  },
});

export default ModalComponent;