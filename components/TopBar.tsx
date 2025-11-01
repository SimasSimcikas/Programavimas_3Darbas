import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { EditListingModal } from './EditListingModal';
import { useListings } from '../context/Provider';
import { THEME } from '../styles/colors';
import type { Listing } from '../context/Provider';

export const TopBar = () => {
  const { addListing } = useListings();
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.header}>
      <Text style={styles.title}>Skelbimai</Text>

      <TouchableOpacity style={styles.btn} onPress={() => setOpen(true)}>
        <Text style={styles.btnText}>+ Naujas</Text>
      </TouchableOpacity>

      <EditListingModal
        visible={open}
        onClose={() => setOpen(false)}
        onSubmit={(payload) => {
          addListing(payload as Omit<Listing, 'id' | 'createdAt' | 'images'>);
          setOpen(false);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  title: { fontSize: 28, fontWeight: '800', color: THEME.text },
  btn: { backgroundColor: THEME.primary, borderRadius: 12, padding: 10 },
  btnText: { color: '#001018', fontWeight: '700' },
});
