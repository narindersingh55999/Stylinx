import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

const CustomDrawer = (props) => {
  
  // Helper to render items with Images instead of Icons
  const DrawerRow = ({ label, imageSource, isFocused, onPress }) => (
    <DrawerItem
      label={label}
      onPress={onPress}
      focused={isFocused}
      // Replaced Vector Icon with Image
      icon={({ color }) => (
        <Image 
          source={imageSource}
          style={[styles.iconImage, { tintColor: color }]} 
          resizeMode="contain"
        />
      )}
      labelStyle={styles.label}
      style={[styles.drawerItem, isFocused && styles.activeDrawerItem]}
      activeBackgroundColor="#2D303E" // Dark grey highlight for active item
      activeTintColor="#fff"          // White text/icon when active
      inactiveTintColor="#A0A3B1"     // Grey text/icon when inactive
    />
  );
   const { user } = useSelector((state) => state.auth);

  return (
    <SafeAreaView style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContent}>
        
        {/* 1. PROFILE HEADER */}
        <View style={styles.profileSection}>
          <Image 
           source={require("../assets/images/profileImage.jpg")}
            style={styles.avatar} 
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user?.name || "Manisha Saini"}</Text>
            <Text style={styles.email}>{user?.email || "manisha@gmail.com"}</Text>
          </View>
        </View>

        {/* 2. MAIN MENU */}
        <View style={styles.menuSection}>
          <DrawerRow 
            label="Homepage" 
            imageSource={require('../assets/images/home.png')} 
            isFocused={true} 
            onPress={() => props.navigation.navigate('HomeTabs', {
  screen: 'Home', // screen inside CartStack
})} 
          />
          <DrawerRow 
            label="Discover" 
            imageSource={require('../assets/images/discover.png')} 
            onPress={() => props.navigation.navigate('HomeTabs', {
  screen: 'Discover', // screen inside CartStack
})} 
          />
          <DrawerRow 
            label="My Order" 
            imageSource={require('../assets/images/cart.png')} 
            onPress={() => props.navigation.navigate('CategoryScreen')} 
          />
          <DrawerRow 
            label="My profile" 
            imageSource={require('../assets/images/profile.png')} 
            onPress={() => props.navigation.navigate('HomeTabs', {
  screen: 'Profile', // screen inside CartStack
})} 
          />
        </View>

        {/* 3. DIVIDER & OTHER SECTION */}
        <View style={styles.dividerSection}>
          <Text style={styles.sectionTitle}>OTHER</Text>
        </View>

        <View style={styles.menuSection}>
          <DrawerRow 
            label="Setting" 
            imageSource={require('../assets/images/setting.png')} 
            onPress={() => props.navigation.navigate('CategoryScreen')}  
          />
          <DrawerRow 
            label="Support" 
            imageSource={require('../assets/images/mail.png')} 
            onPress={() => props.navigation.navigate('CategoryScreen')}  
          />
          <DrawerRow 
            label="About us" 
            imageSource={require('../assets/images/info.png')} 
            onPress={() => props.navigation.navigate('CategoryScreen')}  
          />
        </View>

      </DrawerContentScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141416', // Dark Background matching image
  },
  scrollContent: {
    paddingTop: 0,
  },
  
  // --- Profile Styles ---
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'center',
    paddingHorizontal: 20,
    paddingTop: 70,
    marginBottom: 70, // INCREASED: Huge gap below profile before menu starts
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 50,
    backgroundColor: '#ccc',
  },
  profileInfo: {
    marginLeft: 15,
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4, // Added slight space between name and email
  },
  email: {
    color: '#8e8e93',
    fontSize: 12,
  },

  // --- Menu Styles ---
  menuSection: {
    paddingHorizontal: 8, // Give the buttons some side padding
  },
  drawerItem: {
    borderRadius: 12,
    // marginVertical: 8, // INCREASED: Adds space between each list item
    paddingVertical: 3, // Adds internal height to the buttons
  },
  activeDrawerItem: {
    backgroundColor: '#23262F',
  },
  iconImage: {
    width: 24, // Slightly larger to match image visual weight
    height: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 15, // CHANGED: Positive value to create the gap between Icon and Text
  },

  // --- Divider Styles ---
  dividerSection: {
    paddingHorizontal: 25,
    marginVertical: 15, // INCREASED: Space below "OTHER"
  },
  sectionTitle: {
    color: '#8e8e93',
    fontSize: 12,
    letterSpacing: 1.5, // Spaced out letters
    fontWeight: '600',
  },
});

export default CustomDrawer;