import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Image, SafeAreaView, Modal, TouchableOpacity, Linking, Alert } from 'react-native';
import catalog from '../data/hangar-france.json';

const WISHLIST_KEY = 'hangar-france:wishlist:v1';

function readWishlist() {
  try {
    const saved = JSON.parse(globalThis.localStorage.getItem(WISHLIST_KEY));
    return Array.isArray(saved) ? saved.filter(id => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [search, setSearch] = useState('');
  const [selectedAircraft, setSelectedAircraft] = useState(null);
  const [wishlist, setWishlist] = useState(readWishlist);
  const [storageError, setStorageError] = useState(false);
  const [viewMode, setViewMode] = useState('catalog'); // 'catalog' or 'wishlist'
  const toggleWishlist = (id) => {
    const next = wishlist.includes(id)
      ? wishlist.filter(savedId => savedId !== id)
      : [...wishlist, id];
    try {
      globalThis.localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
      setWishlist(next);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  };

  const filteredData = catalog.aircraft.filter(item =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.id?.toLowerCase().includes(search.toLowerCase())
  );

  const wishlistData = catalog.aircraft.filter(item => wishlist.includes(item.id));

  const formatPrice = (silverLions) => {
    if (silverLions == null) return 'Sans tarif SL';
    if (silverLions === 0) return 'Gratuit';
    return `${silverLions.toLocaleString('fr-FR').replace(/\s/g, ' ')} SL`;
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setSelectedAircraft(item)}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>{formatPrice(item.purchase?.silverLions)}</Text>
      </View>
    </TouchableOpacity>
  );

  const totalSL = wishlistData.reduce((acc, item) => {
    const sl = item.purchase?.silverLions;
    return (sl && sl > 0) ? acc + sl : acc;
  }, 0);

  const handleOpenSource = async () => {
    if (selectedAircraft?.source?.url) {
      await Linking.openURL(selectedAircraft.source.url);
    } else {
      Alert.alert("Erreur", "Aucune URL source disponible.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{viewMode === 'catalog' ? 'Hangar France' : 'Ma Wishlist'}</Text>
        <View style={styles.headerActions}>
          {viewMode === 'catalog' ? (
            <TouchableOpacity
              style={styles.searchBtn}
              onPress={() => setViewMode('wishlist')}
            >
              <Text style={styles.headerActionText}>Wishlist</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.searchBtn}
              onPress={() => setViewMode('catalog')}
            >
              <Text style={styles.headerActionText}>Catalogue</Text>
            </TouchableOpacity>
          )}
        </View>
        {viewMode === 'catalog' && (
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher par nom ou ID..."
            value={search}
            onChangeText={setSearch}
            placeholderTextColor="#666"
          />
        )}
      </View>

      <FlatList
        data={viewMode === 'catalog' ? filteredData : wishlistData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        listEmptyComponent={
          <Text style={styles.emptyText}>
            {viewMode === 'catalog' ? 'Aucun résultat' : 'Votre wishlist est vide'}
          </Text>
        }
      />

      {viewMode === 'wishlist' && (
        <View style={styles.wishlistSummary}>
          <Text style={styles.summaryTitle}>Total wishlist · {totalSL === 0 ? '0 SL' : formatPrice(totalSL)}</Text>
          <Text>{wishlistData.filter(item => item.purchase?.silverLions == null).length} sans tarif SL</Text>
        </View>
      )}

      <Modal
        visible={!!selectedAircraft}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedAircraft(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedAircraft && (
              <>
                <View style={styles.modalImageContainer}>
                  <Image source={{ uri: selectedAircraft.imageUrl }} style={styles.modalImage} />
                </View>
                <View style={styles.modalBody}>
                  <Text style={styles.modalName}>{selectedAircraft.name}</Text>
                  <Text style={styles.modalRank}>Rang: {selectedAircraft.rank}</Text>

                  <View style={styles.modalStats}>
                    <Text style={styles.modalStatLabel}>Ratings:</Text>
                    <Text style={styles.modalStatValue}>
                      {selectedAircraft.airBattleRating?.ab || '-'}{' | '}
                      {selectedAircraft.airBattleRating?.rb || '-'}{' | '}
                      {selectedAircraft.airBattleRating?.sb || '-'}
                    </Text>
                  </View>

                  <Text style={styles.modalStat}>Points de recherche: {selectedAircraft.researchPoints}</Text>
                  <Text style={styles.modalStat}>Prix: {formatPrice(selectedAircraft.purchase?.silverLions)}</Text>
                  <Text style={styles.modalSource}>Vérifié le : {selectedAircraft.source?.checkedOn}</Text>
                  {storageError && <Text accessibilityRole="alert">La wishlist n’a pas pu être enregistrée.</Text>}

                  <TouchableOpacity
                    style={[
                      styles.modalButton,
                      wishlist.includes(selectedAircraft.id) && styles.wishlistButtonActive
                    ]}
                    onPress={() => toggleWishlist(selectedAircraft.id)}
                  >
                    <Text style={styles.modalButtonText}>
                      {wishlist.includes(selectedAircraft.id) ? 'Retirer de la Wishlist' : 'Ajouter à la Wishlist'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalButtonSecondary}
                    onPress={handleOpenSource}
                  >
                    <Text style={styles.modalButtonTextSecondary}>Voir la source</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setSelectedAircraft(null)}
            >
              <Text style={styles.modalCloseText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  headerActions: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  searchBtn: {
    backgroundColor: '#A63C1D',
    padding: 8,
    borderRadius: 5,
  },
  headerActionText: {
    color: '#fff',
    fontWeight: 'bold',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '90%',
    maxHeight: '80%',
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
  },
  modalImageContainer: {
    width: '100%',
    height: 200,
    backgroundColor: '#102338',
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  modalImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  modalBody: {
    paddingHorizontal: 10,
  },
  modalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#102338',
    marginBottom: 5,
  },
  modalRank: {
    fontSize: 18,
    color: '#A63C1D',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  modalStats: {
    backgroundColor: '#F4F1E8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  modalStatLabel: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  modalStatValue: {
    fontSize: 16,
    color: '#333',
  },
  modalStat: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  modalSource: {
    fontSize: 12,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButton: {
    backgroundColor: '#102338',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  wishlistButtonActive: {
    backgroundColor: '#A63C1D',
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalButtonSecondary: {
    backgroundColor: '#E0E0E0',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalButtonTextSecondary: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalClose: {
    marginTop: 15,
    alignSelf: 'center',
  },
  modalCloseText: {
    color: '#666',
    textDecorationLine: 'underline',
  },
  wishlistSummary: {
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 2,
    borderTopColor: '#A63C1D',
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#102338',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
