// src/screens/DiscoverScreen.js
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  StatusBar,
  Modal,
  Dimensions,
  Animated,
  Easing,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useDispatch, useSelector } from "react-redux";
import { fetchFilteredProducts, fetchCategories, fetchProducts } from "../redux/slices/productsSlice";

const { width } = Dimensions.get("window");
const DRAWER_WIDTH = width * 0.95;

const DiscoverScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { items: products, categories, loading, error } = useSelector((state) => state.products);

  // local UI
  const [searchText, setSearchText] = useState("");
  const [isFilterVisible, setFilterVisible] = useState(false);

  const slideAnim = useRef(new Animated.Value(width)).current;
  const [recentSearches, setRecentSearches] = useState(["Sunglasses", "Sweater", "Hoodie"]);

  // Filter state (will be passed as query params to API)
  const [categoryId, setCategoryId] = useState(null);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [selectedStar, setSelectedStar] = useState(null);

  // wishlist local state (you can lift this to redux if required)
  const [wishlist, setWishlist] = useState({});

  useEffect(() => {
    // load categories & initial products
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const removeSearch = (itemToRemove) =>
    setRecentSearches((prev) => prev.filter((i) => i !== itemToRemove));

  // Animation for filter drawer
  const openFilter = () => {
    setFilterVisible(true);
    Animated.timing(slideAnim, {
      toValue: width - DRAWER_WIDTH,
      duration: 300,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start();
  };

  const closeFilter = () => {
    Animated.timing(slideAnim, {
      toValue: width,
      duration: 250,
      useNativeDriver: true,
      easing: Easing.in(Easing.ease),
    }).start(() => setFilterVisible(false));
  };

  // Apply filters — we dispatch fetchFilteredProducts with params object
  const applyFilters = () => {
    const params = {};
    if (searchText?.trim()) params.title = searchText.trim();
    if (categoryId) params.categoryId = categoryId;
    if (priceMin) params.price_min = priceMin;
    if (priceMax) params.price_max = priceMax;
    // API supports 'price' single-value filter as well; if both provided, using range
    dispatch(fetchFilteredProducts(params));
    closeFilter();
  };

  // Quick search (dispatch)
  const handleSearchSubmit = () => {
    const params = {};
    if (searchText?.trim()) params.title = searchText.trim();
    dispatch(fetchFilteredProducts(params));
  };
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

  // Render product card (matches screenshot)
  const renderProduct = ({ item }) => {
    // product fields from API: id, title, price, images (array)
    const id = item.id || item?.productId || Math.random().toString();
    const title = item.title || item.name || "";
    const price = item.price ?? item?.price ?? 0;
    const oldPrice = (price * 1.15).toFixed(2); // faux old price for UI
    const imageUri = item.images && item.images.length ? item.images[0] : item.image || null;
    const rating = item.rating || 4.5; // fallback

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.cardWrapper}
        onPress={() => navigation.navigate("ProductDetails", { productId: id })}
      >
        <View style={styles.card}>
          {/* Heart (top-right) */}
          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => toggleWishlist(id)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={wishlist[id] ? "heart" : "heart-outline"}
              size={18}
              color={wishlist[id] ? "#FF4C4C" : "#888"}
            />
          </TouchableOpacity>

          {/* Image */}
          <View style={styles.imageWrap}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.productImage} />
            ) : (
              <View style={[styles.productImage, { justifyContent: "center", alignItems: "center" }]}>
                <Text style={{ color: "#aaa" }}>No Image</Text>
              </View>
            )}
          </View>

          {/* Info */}
          <View style={styles.info}>
            <Text numberOfLines={2} style={styles.title}>
              {title}
            </Text>

            <View style={styles.priceRow}>
              <Text style={styles.priceText}>${price.toFixed(2)}</Text>
              <Text style={styles.oldPrice}>${oldPrice}</Text>
            </View>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={12} color="#FFD700" />
              <Text style={styles.ratingText}>
                {" "}
                {rating} <Text style={styles.ratingCount}>(123)</Text>
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />

      {/* Filter Drawer */}
      <Modal transparent visible={isFilterVisible} onRequestClose={closeFilter}>
        <View style={filterStyles.modalContainer}>
          <TouchableOpacity style={filterStyles.overlay} onPress={closeFilter} activeOpacity={1} />
          <Animated.View style={[filterStyles.drawer, { transform: [{ translateX: slideAnim }] }]}>
            <SafeAreaView style={{ flex: 1 }}>
              <View style={filterStyles.headerRow}>
                <TouchableOpacity onPress={closeFilter} style={filterStyles.backButton}>
                  <Ionicons name="chevron-back" size={24} color="#A0A0A0" />
                </TouchableOpacity>
                <Text style={filterStyles.modalTitle}>Filter</Text>
                <TouchableOpacity onPress={() => { setCategoryId(null); setPriceMin(""); setPriceMax(""); setSelectedStar(null); }}>
                  <Text style={{ color: "#fff" }}>Reset</Text>
                </TouchableOpacity>
              </View>

              {/* Filters */}
              <View style={{ paddingHorizontal: 10 }}>
                <Text style={filterStyles.sectionLabel}>Category</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 12 }}>
                  {(categories || []).map((c) => (
                    <TouchableOpacity
                      key={c.id}
                      onPress={() => setCategoryId(c.id)}
                      style={[
                        filterStyles.catChip,
                        categoryId === c.id && filterStyles.catChipActive,
                      ]}
                    >
                      <Text style={{ color: categoryId === c.id ? "#000" : "#fff", fontSize: 13 }}>
                        {c.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={filterStyles.sectionLabel}>Price Range</Text>
                <View style={{ flexDirection: "row", gap: 10, marginBottom: 12 }}>
                  <TextInput
                    placeholder="Min"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={priceMin}
                    onChangeText={setPriceMin}
                    style={filterStyles.inputSmall}
                  />
                  <TextInput
                    placeholder="Max"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={priceMax}
                    onChangeText={setPriceMax}
                    style={filterStyles.inputSmall}
                  />
                </View>

                <Text style={filterStyles.sectionLabel}>Star Rating (min)</Text>
                <View style={{ flexDirection: "row", marginBottom: 12 }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <TouchableOpacity
                      key={s}
                      onPress={() => setSelectedStar(s === selectedStar ? null : s)}
                      style={[
                        filterStyles.starBtn,
                        selectedStar === s && filterStyles.starBtnActive,
                      ]}
                    >
                      <Ionicons name="star" size={14} color={selectedStar === s ? "#000" : "#FFF"} />
                      <Text style={[filterStyles.starText, selectedStar === s && filterStyles.starTextActive]}>{s}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={filterStyles.footer}>
                <TouchableOpacity style={filterStyles.applyButton} onPress={applyFilters}>
                  <Text style={filterStyles.applyButtonText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </Animated.View>
        </View>
      </Modal>

      {/* Header (search + bell etc.) */}
      <View style={styles.header}>
       <TouchableOpacity onPress={()=>navigation.openDrawer()}>
          <Image source={require("../assets/images/Group.png")} style={styles.headerIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Stylinx</Text>
        <TouchableOpacity style={styles.bellContainer}>
          <Image source={require("../assets/images/Subtract.png")} style={styles.headerIcon} />
          <View style={styles.redDot} />
        </TouchableOpacity>
      </View>

      {/* Search & filter row */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color="#8e8e93" style={{ marginRight: 10 }} />
          <TextInput
            style={styles.input}
            placeholder="Search products"
            placeholderTextColor="#8e8e93"
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearchSubmit}
          />
        </View>

        <TouchableOpacity style={styles.filterBtn} onPress={openFilter}>
          <Ionicons name="options" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Recent chips */}
     {recentSearches?.length>0 && <View style={styles.recentHeader}>
        <Text style={styles.sectionTitle}>Recent Searches</Text>
        <TouchableOpacity onPress={() => setRecentSearches([])}>
          <Ionicons name="trash" size={18} color="#fff" />
        </TouchableOpacity>
      </View>}

      <View style={styles.chipContainer}>
        {recentSearches.map((item, i) => (
          <TouchableOpacity key={i} style={styles.chip} onPress={() => { setSearchText(item); dispatch(fetchFilteredProducts({ title: item })); }}>
            <Text style={styles.chipText}>{item}</Text>
            <Ionicons name="close" size={12} color="#8e8e93" style={{ marginLeft: 8 }} onPress={() => removeSearch(item)} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Products grid */}
      <View style={{ flex: 1, paddingHorizontal: 4 }}>
        {loading ? (
          <View style={{ padding: 24, alignItems: "center" }}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        ) : error ? (
          <View style={{ padding: 24 }}>
            <Text style={{ color: "red" }}>{error}</Text>
          </View>
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderProduct}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 15 }}
            contentContainerStyle={{ paddingVertical: 12 }}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<Text style={{ color: "#fff", textAlign: "center", marginTop: 20 }}>No products found</Text>}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default DiscoverScreen;

/* ----------------------------
   Styles (matching screenshot)
   ---------------------------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerIcon: { width: 24, height: 24, resizeMode: "contain", tintColor: "#FFF" },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  bellContainer: { position: "relative" },
  redDot: { position: "absolute", top: 0, right: 2, width: 8, height: 8, borderRadius: 4, backgroundColor: "#FF4C4C" },

  searchRow: { flexDirection: "row", paddingHorizontal: 20, marginBottom: 12, alignItems: "center" },
  searchContainer: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#262A35", borderRadius: 12, paddingHorizontal: 12, height: 50, marginRight: 12 },
  input: { flex: 1, color: "#fff", fontSize: 15 },
  filterBtn: { width: 50, height: 50, borderRadius: 12, backgroundColor: "#262A35", justifyContent: "center", alignItems: "center" },

  recentHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginTop: 6 },
  sectionTitle: { color: "#fff", fontSize: 16, fontWeight: "600", paddingVertical: 10 },
  chipContainer: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 20, gap: 8 },
  chip: { flexDirection: "row", alignItems: "center", backgroundColor: "#262A35", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, marginRight: 10, marginBottom: 8 },
  chipText: { color: "#fff", fontSize: 13 },

  /* Product card */
cardWrapper: { width: (width / 2) - 10, paddingHorizontal: 25 },
  card: {
    backgroundColor: "#141416",
    borderRadius: 12,
    height:310,
    overflow: "hidden",
    position: "relative",
  },
  heartBtn: {
    position: "absolute",
    right: 8,
    top: 8,
    zIndex: 5,
    backgroundColor: "#fff",
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  imageWrap: { width: "100%", height: 180, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", borderRadius: 12 },
  productImage: { width: "100%", height: 180, resizeMode: "cover",borderRadius:12 },
  info: { padding: 10 },
  title: { color: "#fff", fontSize: 14, fontWeight: "600", marginBottom: 8, minHeight: 40 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  priceText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  oldPrice: { color: "#8e8e93", fontSize: 12, textDecorationLine: "line-through", marginLeft: 8 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  ratingText: { color: "#A0A0A0", fontSize: 12 },
  ratingCount: { color: "#6C6C6C", fontSize: 11 },

});

/* ------------- Filter Drawer Styles -------------- */
const filterStyles = StyleSheet.create({
  modalContainer: { flex: 1, flexDirection: "row" },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  drawer: {
    width: DRAWER_WIDTH,
    height: "100%",
    backgroundColor: "#111111",
    borderTopLeftRadius: 35,
    borderBottomLeftRadius: 35,
    paddingHorizontal: 20,
    paddingTop: 20,
    position: "absolute",
    right: 0,
  },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  backButton: { width: 40, height: 40, justifyContent: "center" },
  modalTitle: { fontSize: 20, fontWeight: "700", color: "#fff" },
  sectionLabel: { fontSize: 16, fontWeight: "600", color: "#fff", marginTop: 12, marginBottom: 8 },
  catChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: "#262A35", marginRight: 8, marginBottom: 8 },
  catChipActive: { backgroundColor: "#fff" },
  inputSmall: { backgroundColor: "#262A35", color: "#fff", paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, width: 110, marginRight: 8 },
  starBtn: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: "#333", justifyContent: "center", alignItems: "center", marginRight: 8 },
  starBtnActive: { backgroundColor: "#fff", borderColor: "#fff" },
  starText: { color: "#fff", fontSize: 14, marginLeft: 6 },
  starTextActive: { color: "#000" },
  footer: { position: "absolute", bottom: 30, left: 20, right: 20 },
  applyButton: { backgroundColor: "#fff", paddingVertical: 16, borderRadius: 30, alignItems: "center" },
  applyButtonText: { color: "#000", fontSize: 16, fontWeight: "700" },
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
