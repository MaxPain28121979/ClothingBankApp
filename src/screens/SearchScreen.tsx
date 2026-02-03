import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const CLOTHING_ITEMS = [
  { id: '1', name: 'Winter Jacket', category: 'Outerwear', size: 'M', condition: 'Good' },
  { id: '2', name: 'Blue Jeans', category: 'Pants', size: 'L', condition: 'Excellent' },
  { id: '3', name: 'Kids Hoodie', category: 'Tops', size: 'S', condition: 'Good' },
  { id: '4', name: 'Summer Dress', category: 'Dresses', size: 'M', condition: 'Fair' },
  { id: '5', name: 'Sneakers', category: 'Shoes', size: '9', condition: 'Good' },
  { id: '6', name: 'Wool Scarf', category: 'Accessories', size: 'One Size', condition: 'Excellent' },
  { id: '7', name: 'Work Shirt', category: 'Tops', size: 'XL', condition: 'Good' },
  { id: '8', name: 'Rain Coat', category: 'Outerwear', size: 'L', condition: 'Excellent' },
];

const SearchScreen: React.FC = () => {
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [searchResults, setSearchResults] = useState<typeof CLOTHING_ITEMS>([]);

  const handleSearch = () => {
    const normalized = query.trim().toLowerCase();
    let results = CLOTHING_ITEMS;
    
    if (normalized) {
      results = CLOTHING_ITEMS.filter((item) => {
        const haystack = `${item.name} ${item.category} ${item.size} ${item.condition}`.toLowerCase();
        return haystack.includes(normalized);
      });
    }
    
    setSearchResults(results);
    setHasSearched(true);
  };

  const handleClear = () => {
    setQuery('');
    setSearchResults([]);
    setHasSearched(false);
  };

  const filteredItems = hasSearched ? searchResults : [];

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => (navigation as any).goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Search Clothing</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by name, category, size, or condition"
        value={query}
        onChangeText={setQuery}
      />

      <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearButtonText}>Clear</Text>
      </TouchableOpacity>

      {hasSearched && (
        <Text style={styles.resultsText}>
          {filteredItems.length} result{filteredItems.length === 1 ? '' : 's'}
        </Text>
      )}

      {hasSearched ? (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardDetail}>Category: {item.category}</Text>
              <Text style={styles.cardDetail}>Size: {item.size}</Text>
              <Text style={styles.cardDetail}>Condition: {item.condition}</Text>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No matching clothing found.</Text>
            </View>
          }
        />
      ) : (
        <View style={styles.initialState}>
          <Text style={styles.initialText}>Enter search terms and click the Search button</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    paddingVertical: 6,
    paddingRight: 12,
  },
  backText: {
    fontSize: 16,
    color: '#2a5bd7',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginTop: 10,
    marginBottom: 10,
  },
  searchButton: {
    backgroundColor: '#2a5bd7',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#888',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsText: {
    marginBottom: 10,
    color: '#555',
  },
  listContent: {
    paddingVertical: 10,
  },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  cardDetail: {
    fontSize: 14,
    color: '#555',
  },
  emptyState: {
    marginTop: 30,
    alignItems: 'center',
  },
  emptyText: {
    color: '#777',
  },
  initialState: {
    marginTop: 30,
    alignItems: 'center',
  },
  initialText: {
    color: '#999',
    fontSize: 16,
  },
});

export default SearchScreen;
