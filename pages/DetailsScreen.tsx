import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { THEME } from '../styles/colors';

export default function DetailsScreen() {
  const route = useRoute<RouteProp<{ params: { item: any } }, 'params'>>();
  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.images[0] }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>{item.price} €</Text>
        <Text style={styles.desc}>{item.description}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.meta}>📂 Kategorija: <Text style={styles.metaHighlight}>{item.category}</Text></Text>
          <Text style={styles.meta}>📞 Kontaktai: <Text style={styles.metaHighlight}>{item.contact}</Text></Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  image: { width: '100%', height: 260 },
  content: { padding: 20 },
  title: { color: THEME.text, fontSize: 22, fontWeight: '700' },
  price: { color: THEME.success, fontSize: 18, fontWeight: '700', marginVertical: 6 },
  desc: { color: THEME.textDim, fontSize: 16, marginTop: 8, lineHeight: 22 },
  infoBox: { marginTop: 20, borderTopWidth: 1, borderColor: THEME.border, paddingTop: 10 },
  meta: { color: THEME.text, marginBottom: 6, fontSize: 15 },
  metaHighlight: { color: THEME.primary },
});
