import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  StatusBar,
  Modal,
  Dimensions,
  Animated,
  Easing
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.85; // Drawer takes 85% of screen width

const CategoryScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [isFilterVisible, setFilterVisible] = useState(false);
  
  // Animation Value: Starts off-screen to the right
  const slideAnim = useRef(new Animated.Value(width)).current;

  // --- Filter States ---
  const [selectedColor, setSelectedColor] = useState('orange');
  const [selectedStar, setSelectedStar] = useState(5);
  const [selectedCategory, setSelectedCategory] = useState('Crop Tops');
  const [selectedDiscount, setSelectedDiscount] = useState('50% off');

  // --- Animation Logic ---
  const openFilter = () => {
    setFilterVisible(true);
    Animated.timing(slideAnim, {
      toValue: width - DRAWER_WIDTH, // Slide to visible position
      duration: 300,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start();
  };

  const closeFilter = () => {
    Animated.timing(slideAnim, {
      toValue: width, // Slide back off-screen
      duration: 250,
      useNativeDriver: true,
      easing: Easing.in(Easing.ease),
    }).start(() => {
      setFilterVisible(false); // Hide Modal after animation
    });
  };

  // Mock data
  const [recentSearches, setRecentSearches] = useState(['Sunglasses', 'Sweater', 'Hoodie']);
const CATEGORIES = [
    {
      id: 1,
      title: 'CLOTHING',
      image: require('../assets/images/cat_clothing.png'), 
      color: '#AAB3A5' // Sage Green
    },
    {
      id: 2,
      title: 'ACCESSORIES',
      image: require('../assets/images/cat_accessories.png'), 
      color: '#8D8684' // Taupe/Brownish Grey
    },
    {
      id: 3,
      title: 'SHOES',
      image: require('../assets/images/cat_shoes.png'), 
      color: '#4F636F' // Dark Slate Blue
    },
  ];

  // --- Filter Drawer Component ---
  const FilterDrawer = () => (
    <Modal
      transparent={true}
      visible={isFilterVisible}
      onRequestClose={closeFilter}
    >
      <View style={filterStyles.modalContainer}>
        {/* Transparent Overlay (Tap to close) */}
        <TouchableOpacity style={filterStyles.overlay} onPress={closeFilter} activeOpacity={1} />

        {/* Sliding Drawer */}
        <Animated.View 
            style={[
                filterStyles.drawer, 
                { transform: [{ translateX: slideAnim }] }
            ]}
        >
          <SafeAreaView style={{ flex: 1 }}>
            
            {/* Header */}
            <View style={filterStyles.headerRow}>
                <TouchableOpacity onPress={closeFilter} style={filterStyles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#A0A0A0" />
                </TouchableOpacity>
                <Text style={filterStyles.modalTitle}>Filter</Text>
                <TouchableOpacity>
                    <Ionicons name="options-outline" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                
                {/* Price Section */}
                <Text style={filterStyles.sectionLabel}>Price</Text>
                <View style={filterStyles.sliderContainer}>
                    {/* Visual Fake Slider matching image */}
                    <View style={filterStyles.sliderTrackBg}>
                        <View style={filterStyles.sliderTrackActive} />
                    </View>
                    <View style={[filterStyles.thumb, { left: '0%' }]} />
                    <View style={[filterStyles.thumb, { left: '60%' }]} />
                </View>
                <View style={filterStyles.priceLabels}>
                    <Text style={filterStyles.priceText}>$10</Text>
                    <Text style={filterStyles.priceText}>$80</Text>
                </View>

                {/* Color Section */}
                <Text style={filterStyles.sectionLabel}>Color</Text>
                <View style={filterStyles.colorsRow}>
                    {['#D39E36', '#D64646', '#1A1C25', '#3E555C', '#E6E6E6', '#6C5046', '#EFA8A8'].map((color, idx) => (
                        <TouchableOpacity 
                            key={idx} 
                            style={[
                                filterStyles.colorCircle, 
                                { backgroundColor: color },
                                selectedColor === color && filterStyles.colorCircleActive
                            ]}
                            onPress={() => setSelectedColor(color)}
                        >
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Star Rating */}
                <Text style={filterStyles.sectionLabel}>Star Rating</Text>
                <View style={filterStyles.starsRow}>
                    {[1, 2, 3, 4, 5].map((star) => {
                        const isSelected = selectedStar === star;
                        return (
                            <TouchableOpacity 
                                key={star} 
                                style={[filterStyles.starBtn, isSelected && filterStyles.starBtnActive]}
                                onPress={() => setSelectedStar(star)}
                            >
                                <Ionicons name="star" size={14} color={isSelected ? '#000' : '#FFF'} />
                                <Text style={[filterStyles.starText, isSelected && filterStyles.starTextActive]}> {star}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Category Dropdown */}
                <Text style={filterStyles.sectionLabel}>Category</Text>
                <TouchableOpacity style={filterStyles.dropdownBtn}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name="shirt-outline" size={20} color="#FFF" style={{ marginRight: 12 }} />
                        <Text style={filterStyles.dropdownText}>{selectedCategory}</Text>
                    </View>
                    <Ionicons name="caret-down" size={16} color="#FFF" />
                </TouchableOpacity>

                {/* Discount Section */}
                <Text style={filterStyles.sectionLabel}>Discount</Text>
                <View style={filterStyles.discountRow}>
                    {['50% off', '40% off', '30% off', '25% off'].map((disc) => {
                        const isSelected = selectedDiscount === disc;
                        return (
                            <TouchableOpacity 
                                key={disc} 
                                style={[filterStyles.discountChip, isSelected && filterStyles.discountChipActive]}
                                onPress={() => setSelectedDiscount(disc)}
                            >
                                <Text style={filterStyles.discountText}>{disc}</Text>
                                <Ionicons name="close" size={16} color="#FFF" style={{ marginLeft: 8 }} />
                            </TouchableOpacity>
                        );
                    })}
                </View>

            </ScrollView>

            {/* Apply Button Footer */}
            <View style={filterStyles.footer}>
                <TouchableOpacity style={filterStyles.applyButton} onPress={closeFilter}>
                    <Text style={filterStyles.applyButtonText}>Apply</Text>
                </TouchableOpacity>
            </View>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
 <FilterDrawer />
      {/* 1. HEADER (Updated title to 'Discover' to match image) */}
<View style={styles.header}>
             {/* Menu Icon Image */}
             <TouchableOpacity onPress={()=>navigation.openDrawer()}>
               <Image 
                 source={require('../assets/images/Group.png')} 
                 style={styles.headerIcon} 
               />
             </TouchableOpacity>
   
             <Text style={styles.headerTitle}>Stylinx</Text>
   
             {/* Bell Icon with Red Dot Image */}
             <TouchableOpacity style={styles.bellContainer}>
               <Image 
                 source={require('../assets/images/Subtract.png')} 
                 style={styles.headerIcon} 
               />
               {/* Red Dot as an Image */}
               <Image 
                 source={require('../assets/images/Ellipse.png')} 
                 style={styles.redDot} 
               />
             </TouchableOpacity>
           </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>

        {/* 2. SEARCH BAR & FILTER BUTTON */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Image 
                source={require('../assets/images/icon_search.png')} 
                style={styles.searchIcon} 
            />
            <TextInput
              style={styles.input}
              placeholder="Search"
              placeholderTextColor="#8e8e93"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={openFilter}
          >
             <Image 
                source={require('../assets/images/icon_filter.png')} 
                style={styles.filterIcon} 
            />
          </TouchableOpacity>
        </View>

        {/* 3. RECENT SEARCHES */}
    {recentSearches?.length>0 &&    <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Searches</Text>
          <TouchableOpacity onPress={() => setRecentSearches([])}>
            <Image 
                source={require('../assets/images/icon_trash.png')} 
                style={styles.trashIcon} 
            />
          </TouchableOpacity>
        </View>}

        <View style={styles.chipContainer}>
          {recentSearches.map((item, index) => (
            <TouchableOpacity key={index} style={styles.chip} onPress={() => removeSearch(item)}>
              <Text style={styles.chipText}>{item}</Text>
              <Image 
                source={require('../assets/images/icon_close.png')} 
                style={styles.closeIcon} 
            />
            </TouchableOpacity>
          ))}
        </View>

        {/* 4. CATEGORY CARDS */}
        <View style={styles.cardsContainer}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.card, { backgroundColor: cat.color }]}
              onPress={() => console.log(cat.title)}
            >
              {/* Left Side Text */}
              <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{cat.title}</Text>
              </View>

              {/* Right Side Image with Circle Background */}
              <View style={styles.imageContainer}>
                  <View style={styles.circleBg} />
                  <Image source={cat.image} style={styles.cardImage} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, marginBottom: 10 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  bellContainer: { position: 'relative' },
  redDot: { position: 'absolute', top: 0, right: 2, width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF4C4C' },
  searchRow: { flexDirection: 'row', marginBottom: 30 },
  searchContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#262A35', borderRadius: 15, paddingHorizontal: 15, height: 55, marginRight: 15 },
  input: { flex: 1, color: '#fff', fontSize: 16 },
  filterBtn: { width: 55, height: 55, backgroundColor: '#262A35', justifyContent: 'center', alignItems: 'center', borderRadius: 15 },
  recentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '500' },
  chipContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  chip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#262A35', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, marginRight: 12, marginBottom: 10 },
  chipText: { color: '#fff', fontSize: 14, marginRight: 8 },
  cardsContainer: { marginTop: 10 },
  card: { height: 150, borderRadius: 16, marginBottom: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 25, overflow: 'hidden' },
  cardContent: { flex: 1, justifyContent: 'center' },
  cardTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase' },
  imageContainer: { width: 140, height: '100%', justifyContent: 'center', alignItems: 'center', position: 'relative' },
  circleBg: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.15)', right: -10 },
  cardImage: { width: 130, height: 140, resizeMode: 'contain', zIndex: 1, right: -10 }
});

// --- Filter Drawer Styles ---
const filterStyles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)', // Dimmed background
    },
    drawer: {
        width: DRAWER_WIDTH,
        height: '100%',
        backgroundColor: '#111111', // Deep Black/Grey
        borderTopLeftRadius: 35,
        borderBottomLeftRadius: 35,
        paddingHorizontal: 25,
        paddingTop: 20,
        position: 'absolute',
        right: 0,
        // Shadow for depth
        shadowColor: "#000",
        shadowOffset: { width: -2, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
    },
    sectionLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFF',
        marginTop: 20,
        marginBottom: 15,
    },
    // Visual Slider
    sliderContainer: {
        height: 30,
        justifyContent: 'center',
        position: 'relative',
        marginHorizontal: 0,
    },
    sliderTrackBg: {
        height: 2,
        backgroundColor: '#333',
        width: '100%',
        borderRadius: 1,
    },
    sliderTrackActive: {
        position: 'absolute',
        height: 2,
        backgroundColor: '#FFF',
        width: '60%', 
        left: '0%',
    },
    thumb: {
        position: 'absolute',
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFF',
        top: 3, 
        borderWidth: 0,
    },
    priceLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 5,
        marginBottom: 10,
    },
    priceText: {
        color: '#A0A0A0',
        fontSize: 14,
    },
    // Colors
    colorsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Distribute evenly
        marginBottom: 10,
    },
    colorCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    colorCircleActive: {
        borderWidth: 2,
        borderColor: '#FFF',
    },
    // Stars
    starsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    starBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    starBtnActive: {
        backgroundColor: '#FFF',
        borderColor: '#FFF',
    },
    starText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 2,
    },
    starTextActive: {
        color: '#000',
    },
    // Dropdown
    dropdownBtn: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1C1C1E',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 30,
        marginBottom: 10,
    },
    dropdownText: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: '500',
    },
    // Discount
    discountRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 20,
    },
    discountChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: '#333',
        marginRight: 10,
        marginBottom: 12,
    },
    discountChipActive: {
        borderColor: '#FFF', // Highlight selected
    },
    discountText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '500',
    },
    // Footer
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 25,
        right: 25,
    },
    applyButton: {
        backgroundColor: '#FFF',
        paddingVertical: 18,
        borderRadius: 30,
        alignItems: 'center',
        width: '100%',
    },
    applyButtonText: {
        color: '#000',
        fontSize: 16,
        fontWeight: 'bold',
    },
    
});

export default CategoryScreen;