import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';

const SearchBar = ({ value, onChangeText }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color={COLORS.gray400} />
      <TextInput
        style={styles.input}
        placeholder="Rechercher une destination..."
        placeholderTextColor={COLORS.gray400}
        value={value}
        onChangeText={onChangeText}
      />
      {value ? (
        <Ionicons
          name="close-circle"
          size={20}
          color={COLORS.gray400}
          onPress={() => onChangeText('')}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginTop: -20,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.gray800,
    paddingVertical: 8,
  },
});

export default SearchBar;