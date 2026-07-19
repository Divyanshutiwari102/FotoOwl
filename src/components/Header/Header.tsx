// src/components/Header/Header.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface HeaderProps {
  title: string;
  leftIcon?: string;
  rightIcon?: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  titleStyle?: any;
  containerStyle?: any;
}

const Header = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  titleStyle,
  containerStyle,
}: HeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }, containerStyle]}>
      {leftIcon ? (
        <Pressable onPress={onLeftPress} style={styles.iconButton}>
          <MaterialIcons name={leftIcon} size={24} color="#333" />
        </Pressable>
      ) : null}

      <Text style={[styles.title, titleStyle]}>{title}</Text>

      {rightIcon ? (
        <Pressable onPress={onRightPress} style={styles.iconButton}>
          <MaterialIcons name={rightIcon} size={24} color="#333" />
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: 'white',
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    flex: 1,
    textAlign: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Header;