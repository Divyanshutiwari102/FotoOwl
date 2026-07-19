// src_temp/src/components/EmptyState/EmptyState.tsx
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const EmptyState = ({ message, imageSource }: { message: string; imageSource?: any }) => {
  return (
    <View style={styles.container}>
      {imageSource ? <Image source={imageSource} style={styles.image} /> : null}
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  message: {
    fontSize: 18,
    textAlign: 'center',
    color: '#666',
  },
});

export default EmptyState;