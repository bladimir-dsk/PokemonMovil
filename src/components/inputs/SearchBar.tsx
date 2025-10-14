import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import colors from '../../theme/colors';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchBar({ value, onChangeText }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color={colors.black} />
      <TextInput
        style={styles.input}
        placeholder="Buscar Pokémon..."
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginLeft: 8,
  },
});
