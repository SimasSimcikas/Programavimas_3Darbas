import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useListings } from '../context/Provider';
import { THEME } from '../styles/colors';

const categories = [
  { id: 'all',         label: 'Visos' },
  { id: 'playstation', label: 'PlayStation' },
  { id: 'xbox',        label: 'Xbox' },
  { id: 'phones',      label: 'Telefonai' },
];

export const CategoryFilter = () => {
  const { filter, setFilter } = useListings();

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {categories.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={[styles.chip, filter === c.id && styles.activeChip]}
            onPress={() => setFilter(c.id)}
            activeOpacity={0.85}
          >
            <Text style={[styles.text, filter === c.id && styles.activeText]}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: 10, marginTop: 10, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: { flex: 1, marginHorizontal: 4, backgroundColor: THEME.card2, borderRadius: 30, paddingVertical: 8, alignItems: 'center' },
  text: { color: THEME.text, fontWeight: '600', textAlign: 'center' },
  activeChip: { backgroundColor: THEME.primary },
  activeText: { color: '#001018', fontWeight: '800' },
});
