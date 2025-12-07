import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ActivityIndicator, // Added for loading state
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Get screen width to calculate card size dynamically
const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2; // 48 = padding horizontal (16*2) + gap between columns (16)

// Helper component to render stars (Unchanged)
const RatingStars = ({ rating, reviews }) => {
  return (
    <View style={styles.ratingContainer}>
      {[1, 2, 3, 4, 5].map((star, index) => (
        <Ionicons
          key={index}
          name={star <= rating ? 'star' : 'star-outline'}
          size={14}
          color={star <= rating ? '#00C853' : '#888'} 
          style={{ marginRight: 2 }}
        />
      ))}
      <Text style={styles.reviewCount}>({reviews})</Text>
    </View>
  );
};

// The main Product Card Component (Unchanged)
const ProductCard = ({ item }) => {
  return (
    <View style={styles.cardContainer}>
      {/* Image and Heart Icon */}
      <View style={styles.imageBackground}>
        <Image source={{ uri: item.image }} style={styles.productImage} resizeMode="contain" />
        <TouchableOpacity style={styles.favoriteIcon}>
          <Ionicons
            name={item.isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={item.isFavorite ? '#FF3D00' : '#888'}
          />
        </TouchableOpacity>
      </View>

      {/* Product Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.currentPrice}>$ {item.price.toFixed(2)}</Text>
          {item.originalPrice && (
            <Text style={styles.originalPrice}>$ {item.originalPrice.toFixed(2)}</Text>
          )}
        </View>

        <RatingStars rating={item.rating} reviews={item.reviews} />
      </View>
    </View>
  );
};

const DressesScreen = ({navigation}) => {
  // 1. STATE VARIABLES
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. FETCH DATA EFFECT
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      // REPLACE THIS URL WITH YOUR ACTUAL API ENDPOINT
      const response = await fetch('https://fakestoreapi.com/products/category/women\'s clothing'); 
      const json = await response.json();

      // 3. MAP DATA TO MATCH YOUR DESIGN FIELDS
      // APIs return different field names. We map them here so your UI design doesn't break.
      const formattedData = json.map(item => ({
        id: item.id.toString(),
        title: item.title, 
        price: item.price,
        originalPrice: item.price + 20, // Example: Mocking an original price
        rating: Math.round(item.rating?.rate || 4),
        reviews: item.rating?.count || 0,
        isFavorite: false, // Default value if API doesn't provide it
        image: item.image, // URL string from API
      }));

      setProducts(formattedData);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.safeArea, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FFF" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.container}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={()=>navigation.goBack()}>
             <Ionicons name="chevron-back" size={28} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Dresses</Text>
          <View style={{ width: 28 }} /> 
        </View>

        {/* Sub-Header & Filter */}
        <View style={styles.subHeader}>
          <View>
            <Text style={styles.foundLabel}>Found</Text>
            {/* Dynamic Result Count */}
            <Text style={styles.resultsCount}>{products.length} Results</Text>
          </View>
          
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Filter</Text>
            <Ionicons name="caret-down-sharp" size={16} color="#FFF" style={{marginLeft: 8}}/>
          </TouchableOpacity>
        </View>

        {/* Product Grid */}
        <FlatList
          data={products} // CONNECTED TO STATE
          renderItem={({ item }) => <ProductCard item={item} />}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1A1A1A', 
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  // Sub-Header Styles
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  foundLabel: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsCount: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  filterButton: {
    flexDirection: 'row',
    backgroundColor: '#333',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
  },
  filterText: {
    color: '#FFF',
    fontWeight: '600',
  },
  // Grid Styles
  listContent: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 24, 
  },
  // Product Card Styles
  cardContainer: {
    width: cardWidth,
  },
  imageBackground: {
    backgroundColor: '#F0F0F0', 
    borderRadius: 16,
    height: 220, 
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 12,
  },
  productImage: {
    width: '90%',
    height: '90%',
  },
  favoriteIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFF',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  detailsContainer: {
    paddingHorizontal: 4,
  },
  productTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  currentPrice: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  originalPrice: {
    color: '#888',
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewCount: {
    color: '#888',
    fontSize: 12,
    marginLeft: 4,
  },
});

export default DressesScreen;