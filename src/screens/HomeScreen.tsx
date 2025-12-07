import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// --- Colors based on the "Stylinx" dark theme ---
const COLORS = {
  background: '#44565C', // Deep Dark Blue-Grey
  cardBg: '#1E232B',     // Card Background
  textPrimary: '#FCFCFD',
  textSecondary: '#8E94A4', // Muted Grey
  accent: '#FCFCFD',     // Active Circle Background
  activeIcon: '#000000', // Color of icon inside white circle
};

const App = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Main Scroll Container */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* 1. Header Section */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.openDrawer()}>
            <Image
              source={require('../assets/images/Group.png')}
              style={styles.headerIcon}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Stylinx</Text>

          <TouchableOpacity style={styles.bellContainer}>
            <Image
              source={require('../assets/images/Subtract.png')}
              style={styles.headerIcon}
            />
            <View style={styles.redDot} /> 
          </TouchableOpacity>
        </View>

        {/* 2. Categories Section */}
        <View style={styles.categoryContainer}>
          {/* Active: Women */}
          <View style={styles.categoryItem}>
            <View style={styles.activeCategoryCircle}>
              <Image 
                source={require('../assets/images/women.png')} 
                style={[styles.categoryIcon]} 
              />
            </View>
            <Text style={styles.categoryTextActive}>Women</Text>
          </View>

          {/* Inactive: Men */}
          <View style={styles.categoryItem}>
            <View style={styles.inactiveCategoryCircle}>
              <Image 
                source={require('../assets/images/Men.png')} 
                style={[styles.categoryIcon]} 
              />
            </View>
            <Text style={styles.categoryText}>Men</Text>
          </View>

          {/* Inactive: Accessories */}
          <View style={styles.categoryItem}>
            <View style={styles.inactiveCategoryCircle}>
              <Image 
                source={require('../assets/images/Accessories.png')} 
                style={[styles.categoryIcon]} 
              />
            </View>
            <Text style={styles.categoryText}>Accessories</Text>
          </View>

          {/* Inactive: Beauty */}
          <View style={styles.categoryItem}>
            <View style={styles.inactiveCategoryCircle}>
              <Image 
                source={require('../assets/images/Beauty.png')} 
                style={[styles.categoryIcon]} 
              />
            </View>
            <Text style={styles.categoryText}>Beauty</Text>
          </View>
        </View>

        {/* 3. Main Hero Banner */}
        <View style={styles.heroBannerContainer}>
          <Image
            source={require('../assets/images/banner_autumn.png')}
            style={styles.heroImage}
            resizeMode="stretch"
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Autumn{'\n'}Collection{'\n'}2021</Text>
          </View>
          
          <View style={styles.paginationContainer}>
            <View style={[styles.pageDot, { backgroundColor: '#FFF' }]} />
            <View style={[styles.pageDot, { backgroundColor: 'rgba(255,255,255,0.4)' }]} />
            <View style={[styles.pageDot, { backgroundColor: 'rgba(255,255,255,0.4)' }]} />
          </View>
        </View>

        {/* 4. Feature Products Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Feature Products</Text>
          <Text style={styles.showAllText}>Show all</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          <View style={styles.productCard}>
            <Image source={require('../assets/images/prod_sweater.png')} style={styles.productImage} />
            <Text style={styles.productName} numberOfLines={1}>Turtleneck Sweater</Text>
            <Text style={styles.productPrice}>$ 39.99</Text>
          </View>

          <View style={styles.productCard}>
            <Image source={require('../assets/images/prod_dress.png')} style={styles.productImage} />
            <Text style={styles.productName} numberOfLines={1}>Long Sleeve Dress</Text>
            <Text style={styles.productPrice}>$ 45.00</Text>
          </View>

          <View style={styles.productCard}>
            <Image source={require('../assets/images/prod_sport.png')} style={styles.productImage} />
            <Text style={styles.productName} numberOfLines={1}>Sportswear</Text>
            <Text style={styles.productPrice}>$ 80.00</Text>
          </View>
        </ScrollView>

        {/* 5. Middle Banner (Hang Out & Party) */}
        <View style={styles.middleBanner}>
          <View style={styles.middleBannerTextContainer}>
            <Text style={styles.tagText}>| NEW COLLECTION</Text>
            <Text style={styles.bannerTitle}>HANG OUT{'\n'}& PARTY</Text>
          </View>
          <View style={styles.circleImageContainer}>
             <Image
               source={require('../assets/images/banner_party.png')}
               style={styles.circleImage}
             />
          </View>
        </View>

        {/* 6. Recommended Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended</Text>
          <Text style={styles.showAllText}>Show all</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          <View style={styles.recCard}>
            <Image source={require('../assets/images/rec_hoodie.png')} style={styles.recImage} />
            <View style={styles.recInfo}>
              <Text style={styles.recName}>White fashion hoodie</Text>
              <Text style={styles.recPrice}>$ 29.00</Text>
            </View>
          </View>

          <View style={styles.recCard}>
            <Image source={require('../assets/images/rec_shirt.png')} style={styles.recImage} />
            <View style={styles.recInfo}>
              <Text style={styles.recName}>Cotton T-Shirt</Text>
              <Text style={styles.recPrice}>$ 30.00</Text>
            </View>
          </View>
        </ScrollView>

        {/* 7. Top Collection Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Collection</Text>
          <Text style={styles.showAllText}>Show all</Text>
        </View>

        {/* Large Banner 1 */}
        <View style={styles.largeBannerCard}>
           <View style={styles.largeBannerText}>
             <Text style={styles.tagText}>| Sale up to 40%</Text>
             <Text style={styles.bannerTitle}>FOR SLIM{'\n'}& BEAUTY</Text>
           </View>
           <Image source={require('../assets/images/banner_slim.png')} style={styles.largeBannerImage} resizeMode="contain" />
        </View>

        {/* Large Banner 2 */}
        <View style={styles.largeBannerCard}>
           <View style={styles.largeBannerText}>
             <Text style={styles.tagText}>| Summer Collection 2021</Text>
             <Text style={styles.bannerTitle}>Most sexy{'\n'}& fabulous{'\n'}design</Text>
           </View>
           <Image source={require('../assets/images/banner_summer.png')} style={styles.largeBannerImage} resizeMode="contain" />
        </View>

        {/* 8. Split Row (Office Life & Elegant Design) */}
        <View style={styles.splitRow}>
          
          {/* Left Card: Text Right, Image Left (anchored bottom left) */}
          <View style={styles.splitCard}>
            <View style={[styles.splitTextContainer, { alignItems: 'flex-end', right: 27 }]}>
              <Text style={styles.splitTag}>T-Shirts</Text>
              <Text style={[styles.splitTitle, { textAlign: 'right' }]}>The{'\n'}Office{'\n'}Life</Text>
            </View>
            <Image 
              source={require('../assets/images/card_office.png')} 
              style={[styles.splitImage, { left: -10 }]} // Push slightly left
              resizeMode="contain" 
            />
          </View>

          {/* Right Card: Text Left, Image Right (anchored bottom right) */}
          <TouchableOpacity onPress={() => navigation?.navigate("DressesScreen")} style={styles.splitCard}>
             <View style={[styles.splitTextContainer, { alignItems: 'flex-start', left: 27 }]}>
              <Text style={styles.splitTag}>Dresses</Text>
              <Text style={[styles.splitTitle, { textAlign: 'left' }]}>Elegant{'\n'}Design</Text>
            </View>
            <Image 
              source={require('../assets/images/card_elegant.png')} 
              style={[styles.splitImage, { right: -10 }]} 
              resizeMode="contain" 
            />
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  // --- Header ---
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    tintColor: '#FFF',
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bellContainer: {
    position: 'relative',
    padding: 5,
  },
  redDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4D4D', // CSS Color for red dot
    borderWidth: 1,
    borderColor: COLORS.background,
  },

  // --- Categories ---
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    marginVertical: 20,
  },
  categoryItem: {
    alignItems: 'center',
  },
  activeCategoryCircle: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: "#000",
    borderWidth:2,
    borderColor:"#23262F",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  inactiveCategoryCircle: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    borderWidth: 1,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor:'#23262F'
  },
  categoryIcon: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  categoryTextActive: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  categoryText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },

  // --- Hero Banner ---
  heroBannerContainer: {
    marginHorizontal: 20,
    height: 190,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 30,
    marginTop: 10,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 35,
    right: 25,
  },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'left',
    lineHeight: 32,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 15,
    left: 20, // Aligned left or center as per pref. Image looks centered.
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  pageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  // --- Section Headers ---
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  showAllText: {
    color: COLORS.textPrimary,
    fontSize: 12,
    paddingRight:20
  },
  horizontalScroll: {
    paddingLeft: 20,
    marginBottom: 25,
  },

  // --- Feature Products ---
  productCard: {
    width: 140,
    marginRight: 30,
  },
  productImage: {
    width: 140,
    height: 190,
    borderRadius: 15,
    marginBottom: 10,
    backgroundColor: COLORS.cardBg,
  },
  productName: {
    color: COLORS.textPrimary,
    fontSize: 13,
    marginBottom: 4,
  },
  productPrice: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },

  // --- Middle Banner ---
  middleBanner: {
    // marginHorizontal: 20,
    backgroundColor: '#23262F',
    // borderRadius: 18,
    height: 150,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 25,
    alignItems: 'center',
    paddingLeft: 20,
    justifyContent: 'space-between'
  },
  middleBannerTextContainer: {
    justifyContent: 'center',
    paddingLeft:30,
    gap:10
  },
  tagText: {
    color: COLORS.textSecondary,
    fontSize: 10,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  bannerTitle: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '400', // Light/Regular font weight style
    lineHeight: 28,
  },
  circleImageContainer: {
    width: 140,
    height: 150,
    borderTopLeftRadius: 65,
    borderBottomLeftRadius: 65,
    overflow: 'hidden',
    marginRight: 0,
  },
  circleImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  // --- Recommended ---
  recCard: {
    flexDirection: 'row',
    backgroundColor: '#1E232B',
    borderRadius: 12,
    width: 240,
    height:70,
    // padding: 12,
    alignItems: 'center',
    marginRight: 15,
  },
  recImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 15,
    backgroundColor: '#2A2E36',
  },
  recInfo: {
    flex: 1,
  },
  recName: {
    color: COLORS.textPrimary,
    fontSize: 13,
    marginBottom: 5,
  },
  recPrice: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },

  // --- Large Banners ---
  largeBannerCard: {
    marginHorizontal: 20,
    backgroundColor: '#1E232B',
    borderRadius: 18,
    height: 160,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    alignItems: 'center',
    paddingLeft: 20,
  },
  largeBannerText: {
    flex: 1,
    zIndex: 1,
    gap:10,
    paddingLeft:20
  },
  largeBannerImage: {
    width: 160,
    height: 180,
    marginTop: 20,
    marginRight: -10,
  },

  // --- Split Row ---
  splitRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    justifyContent: 'space-between',
  },
  splitCard: {
    width: (width - 55) / 2,
    backgroundColor: '#1E232B',
    borderRadius: 18,
    height: 220,
    overflow: 'hidden',
    position: 'relative',
  },
  splitTextContainer: {
    position: 'absolute',
    top: 55,
    zIndex: 10,
    gap:16
  },
  splitTag: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginBottom: 5,
  },
  splitTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '400',
  },
  splitImage: {
    width: 130,
    height: 219,
    position: 'absolute',
    bottom: 0,
  }
});

export default App;