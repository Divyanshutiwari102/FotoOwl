// src/components/Avatar/Avatar.tsx
import React from 'react';
import { View, Image, Text, StyleSheet, ImageProps } from 'react-native';

interface AvatarProps extends ImageProps {
  size?: number;
  borderWidth?: number;
  borderColor?: string;
  backgroundColor?: string;
  label?: string;
  initials?: boolean;
}

const Avatar = ({
  source,
  size = 40,
  borderWidth = 0,
  borderColor = '#fff',
  backgroundColor = '#ccc',
  label,
  initials = false,
  style,
  ...rest
}: AvatarProps) => {
  // Generate initials from label if needed
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <View style={[styles.container, { width: size, height: size, borderWidth, borderColor, backgroundColor }, style]}>
      {source ? (
        <Image
          source={source}
          style={styles.image}
          resizeMode="cover"
          {...rest}
        />
      ) : label ? (
        <Text style={styles.text}>
          {initials ? getInitials(label) : label}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 999, // makes it circular
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
});

export default Avatar;