import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Image, SafeAreaView } from 'react-native';
import catalog from '../data/hangar-france.json';

export default function App() {
  const [search, setSearch] = useState('');

  const filteredData = catalog.aircraft.filter(item =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.id?.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrice = (silverLions) => {
    if (silverLions === null) return 'Sans tarif SL';
    if (silverLions === 0) return 'Gratuit';
    return `${silverLions.toLocaleString('fr-FR').replace(/\s/g, ' ')} SL`;
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>{formatPrice(item.purchase?.silverLions)}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hangar France</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher par nom ou ID..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#666"
        />
      </View>
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        listEmptyComponent={<Text style={styles.emptyText}>Aucun résultat</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1E8',
  },
  header: {
    padding: 20,
    backgroundColor: '#102338',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#F4F1E8',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    width: '90%',
    color: '#000',
    fontSize: 16,
  },
  listContent: {
    padding: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    flex: 1,
    margin: 8,
    padding: 10,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    backgroundColor: '#102338',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  info: {
    alignItems: 'center',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#102338',
    textAlign: 'center',
  },
  price: {
    color: '#A63C1D',
    fontWeight: 'bold',
    marginTop: 5,
    fontSize: 14,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  },
});
