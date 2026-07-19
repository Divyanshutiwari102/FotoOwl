// src_temp/src/components/SearchBar/SearchBar.tsx
import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
}

const SearchBar = ({
  placeholder = 'Search',
  value,
  onChangeText,
  onClear,
}: SearchBarProps) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        clearTextMode="always"
        autoCapitalize="none"
        keyboardType="default"
        returnKeyType="search"
      />
      {value.length > 0 && onClear ? (
        <TouchableOpacity style={styles.clearButton} onPress={onClear}>
          <Entypo name="cross" size={20} color="#999" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    margin: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 6,
  },
});

export default SearchBar;