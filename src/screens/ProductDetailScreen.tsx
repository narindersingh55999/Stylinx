// src/screens/ProductDetailsScreen.js
import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../redux/slices/productsSlice";
import { addToCart } from "../redux/slices/cartSlice";

const { width } = Dimensions.get("window");

const COLORS = {
  background: "#121212",
  cardBg: "#1E1E1E",
  textPrimary: "#FFFFFF",
  textSecondary: "#A0A0A0",
  accent: "#FFFFFF",
  price: "#FFFFFF",
  star: "#00C853",
  redHeart: "#FF3D00",
  divider: "#333333",
};

const RatingStars = ({ rating, size = 16, color = COLORS.star }) => {
  return (
    <View style={{ flexDirection: "row" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={
            star <= Math.floor(rating)
              ? "star"
              : star === Math.ceil(rating)
              ? "star-half"
              : "star-outline"
          }
          size={size}
          color={star <= rating ? color : COLORS.divider}
          style={{ marginRight: 2 }}
        />
      ))}
    </View>
  );
};

const Accordion = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <View style={styles.accordionContainer}>
      <TouchableOpacity
        style={styles.accordionHeader}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.8}
      >
        <Text style={styles.accordionTitle}>{title}</Text>
        <Ionicons
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={24}
          color={COLORS.textSecondary}
        />
      </TouchableOpacity>
      {isOpen && <View style={styles.accordionContent}>{children}</View>}
    </View>
  );
};

const ProductDetailsScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { productId } = route.params;
const { selectedProduct } = useSelector((state) => state.products);

const handleAddToCart = () => {
  dispatch(
    addToCart({
      id: selectedProduct.id,
      title: selectedProduct.title,
      price: selectedProduct.price,
      images: selectedProduct.images,
      quantity: 1,
    })
  );
    Alert.alert(
    "Item Added",
    `${selectedProduct.title} has been added to your cart!`,
    [{ text: "OK" }]
  );
};

  const { selectedProduct: product, loading, error } = useSelector(
    (state) => state.products
  );

  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    dispatch(fetchProductById(productId));
  }, [dispatch, productId]);

  if (loading) {
    return (
      <View style={[styles.mainContainer, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={[styles.mainContainer, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: "#fff" }}>Failed to load product details.</Text>
      </View>
    );
  }

  // Extract data
  const imageUri = product.images && product.images.length ? product.images[0] : null;
  const title = product.title;
  const price = product.price;
  const oldPrice = (price * 1.15).toFixed(2); // optional
  const rating = product.rating || 4.5;

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.imageContainer}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.productImage} resizeMode="cover" />
          ) : (
            <View style={[styles.productImage, { justifyContent: "center", alignItems: "center", backgroundColor: "#333" }]}>
              <Text style={{ color: "#aaa" }}>No Image</Text>
            </View>
          )}

          <SafeAreaView style={styles.headerOverlay}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={28} color="black" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setIsFavorite(!isFavorite)}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={28}
                color={isFavorite ? COLORS.redHeart : "black"}
              />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.bodyContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.productTitle}>{title}</Text>
            <Text style={styles.productPrice}>$ {price.toFixed(2)}</Text>
          </View>

          <View style={styles.ratingSummaryRow}>
            <RatingStars rating={rating} size={18} />
            <Text style={styles.reviewCountText}>( {product.id} reviews )</Text>
          </View>

          {/* You can implement color/size selectors if your API has those */}
          {/* For now skipping since API doesn’t provide */}
          
          <Accordion title="Description">
            <Text style={styles.descriptionText}>
              {product.description}
            </Text>
          </Accordion>

          {/* Optionally reviews / similar products — you can fetch separately */}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      <View style={styles.addToCartContainer}>
        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart} >
          <Ionicons name="bag-handle" size={20} color="black" style={{ marginRight: 10 }} />
          <Text style={styles.addToCartText}>Add To Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  imageContainer: {
    height: width,
    width: width,
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#f0f0f0",
  },
  headerOverlay: {
    position: "absolute",
    top: StatusBar.currentHeight || 40,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  bodyContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -25,
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  productTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 10,
  },
  productPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.price,
  },
  ratingSummaryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  reviewCountText: {
    color: COLORS.textSecondary,
    marginLeft: 8,
    fontSize: 14,
  },
  accordionContainer: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    paddingBottom: 15,
  },
  accordionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  accordionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  accordionContent: {
    marginTop: 10,
  },
  descriptionText: {
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  addToCartContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.background,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  addToCartButton: {
    backgroundColor: COLORS.accent,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 56,
    borderRadius: 28,
  },
  addToCartText: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default ProductDetailsScreen;
