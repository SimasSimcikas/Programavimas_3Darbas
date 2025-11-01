import React from 'react';
import { View, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { TopBar } from '../components/TopBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { ListingItem } from '../components/ListingItems';
import { useListings } from '../context/Provider';
import { THEME } from '../styles/colors';

export default function Screen() {
  const { listings, filter } = useListings();
  const filtered = filter === 'all' ? listings : listings.filter((a: any) => a.category === filter);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TopBar />
        <CategoryFilter />
        <FlatList
          data={filtered}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <ListingItem item={item} />}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: THEME.bg },
  container: {
    flex: 1,
    padding: 10,
  },
});
