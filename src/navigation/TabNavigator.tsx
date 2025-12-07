import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, View } from 'react-native';

// Import Screens
import HomeScreen from '../screens/HomeScreen';
import DiscoverScreen from '../screens/DiscoverScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// --- Colors matching your dark theme ---
const THEME_COLORS = {
  background: '#121212',
  activeIcon: '#FFFFFF',
  inactiveIcon: '#666666', // Greyed out
};

// --- Import your images ---
const icons = {
  Home: {
    focused: require('../assets/images/home-focused.png'),
    unfocused: require('../assets/images/home.png'),
  },
  Discover: {
    focused: require('../assets/images/discover-focused.png'), // Ensure you have a search icon here
    unfocused: require('../assets/images/discover.png'),
  },
  Cart: {
    focused: require('../assets/images/cart.png'), // Usually bag icon
    unfocused: require('../assets/images/cart.png'),
  },
  Profile: {
    focused: require('../assets/images/profile-focused.png'),
    unfocused: require('../assets/images/profile.png'),
  },
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false, // Hides text labels as per design
        
        // --- Tab Bar Styling ---
        tabBarStyle: {
          height: 80, // Taller to match the design spacing
          backgroundColor: THEME_COLORS.background,
          borderTopWidth: 0, // Remove top border for seamless look
          elevation: 0, // Remove shadow on Android
          paddingTop: 15,
          paddingBottom: 30, // Pushes icons up slightly for safe area
          // borderTopRightRadius:20,
          // borderTopLeftRadius:20
        },
        
        // --- Icon Configuration ---
        tabBarIcon: ({ focused }) => {
          const { focused: focusedIcon, unfocused: unfocusedIcon } = icons[route.name];
          
          return (
            <View style={styles.iconContainer}>
                <Image
                source={focused ? focusedIcon : unfocusedIcon}
                style={[
                    styles.icon,
                    // Apply tint color to match the white/grey theme exactly
                    { tintColor: focused ? THEME_COLORS.activeIcon : THEME_COLORS.inactiveIcon }
                ]}
                resizeMode="contain"
                />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      {/* "Discover" usually maps to the Search icon in your image */}
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  icon: {
    width: 24, // Size from your design (looks like 24px-28px)
    height: 24,
  },
});

export default TabNavigator;