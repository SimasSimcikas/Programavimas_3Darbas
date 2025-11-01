import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { THEME } from '../styles/colors';
import { useListings } from '../context/Provider';
import type { Listing } from '../context/Provider';
import { useNavigation } from '@react-navigation/native';

type Props = { item: Listing };

export const ListingItem = ({ item }: Props) => {
  const { deleteListing } = useListings();
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('Details', { item })}
    >
      {item.images?.length > 0 ? (
        typeof item.images[0] === 'number' ? (
          <Image source={item.images[0]} style={styles.image} />
        ) : (
          <Image source={{ uri: item.images[0] }} style={styles.image} />
        )
      ) : (
        <View style={[styles.image, styles.noImage]}>
          <Text style={{ color: THEME.text, opacity: 0.5 }}>Be nuotraukos</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>{item.price} €</Text>
        <Text style={styles.desc}>{item.description}</Text>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => deleteListing(item.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.deleteText}>Trinti</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.card2,
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
  },
  image: { width: '100%', height: 180, borderTopLeftRadius: 14, borderTopRightRadius: 14 },
  noImage: { justifyContent: 'center', alignItems: 'center', backgroundColor: THEME.card },
  content: { padding: 12 },
  title: { fontWeight: '700', color: THEME.text, fontSize: 16, marginBottom: 4 },
  price: { color: THEME.success, fontWeight: '700', fontSize: 15 },
  desc: { color: THEME.text, opacity: 0.8, fontSize: 13, marginTop: 2 },

  footer: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10 },
  deleteBtn: {
    backgroundColor: THEME.danger,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteText: { color: '#fff', fontWeight: '700' },
});
