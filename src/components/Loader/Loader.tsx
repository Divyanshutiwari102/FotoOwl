// src_temp/src/components/Loader/Loader.tsx
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

const Loader = ({ size = 'large', color = '#007aff' }: { size?: 'small' | 'large'; color?: string }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color} style={{ margin: 10 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Loader;