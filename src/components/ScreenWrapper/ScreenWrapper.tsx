// src/components/ScreenWrapper/ScreenWrapper.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: any;
  safeArea?: boolean;
  padding?: boolean;
  paddingHorizontal?: number;
  paddingVertical?: number;
  backgroundColor?: string;
}

const ScreenWrapper = ({
  children,
  style,
  safeArea = true,
  padding = true,
  paddingHorizontal = 20,
  paddingVertical = 20,
  backgroundColor,
  ...rest
}: ScreenWrapperProps) => {
  const insets = useSafeAreaInsets();

  const containerStyle = [
    styles.container,
    {
      paddingTop: safeArea ? insets.top : 0,
      paddingBottom: safeArea ? insets.bottom : 0,
      paddingLeft: padding ? paddingHorizontal : 0,
      paddingRight: padding ? paddingHorizontal : 0,
      paddingTop: padding ? paddingVertical + (safeArea ? insets.top : 0) : (safeArea ? insets.top : 0),
      paddingBottom: padding ? paddingVertical + (safeArea ? insets.bottom : 0) : (safeArea ? insets.bottom : 0),
      backgroundColor,
    },
    style,
  ];

  return safeArea ? (
    <SafeAreaView style={{ flex: 1, backgroundColor }} {...rest}>
      <View style={containerStyle}>{children}</View>
    </SafeAreaView>
  ) : (
    <View style={[styles.container, { backgroundColor }, style]} {...rest}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ScreenWrapper;