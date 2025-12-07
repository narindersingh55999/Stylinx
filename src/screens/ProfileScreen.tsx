import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { logout } from '../redux/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- Constants for Colors ---
const COLORS = {
  background: '#141416', // Slightly darker to match image
  cardBg: '#141416',     // Standard dark mode card color
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0A0',
  iconColor: '#E1E1E1',  // Light grey for icons
};

// --- Menu Item Component ---
const MenuItem = ({ iconImage, title, onPress, isLast }) => {
  return (
    <TouchableOpacity 
      style={[styles.menuItem, isLast && styles.menuItemNoBorder]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuIconContainer}>
        <Image 
          source={iconImage} 
          style={styles.menuIcon} 
          resizeMode='contain' 
        />
      </View>

      <Text style={styles.menuTitle}>{title}</Text>

      <Image
        source={require('../assets/images/Stroke.png')}
        style={styles.chevron}
        resizeMode='contain'
      />
    </TouchableOpacity>
  );
};

// --- Main Profile Screen Component ---
const ProfileScreen = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handlePress = (title) => {
    if (title === 'Log out') {
        handleLogout();
    } else {
        console.log(`${title} pressed`);
    }
  };

  const menuItems = [
    {
      id: 1,
      title: 'Address',
      iconImage: require('../assets/images/Location.png'),
    },
    {
      id: 2,
      title: 'Payment method',
      iconImage: require('../assets/images/Wallet.png'),
    },
    {
      id: 3,
      title: 'Voucher',
      iconImage: require('../assets/images/Ticket.png'),
    },
    {
      id: 4,
      title: 'My Wishlist',
      iconImage: require('../assets/images/Favorite_fill.png'),
    },
    {
      id: 5,
      title: 'Rate this app',
      iconImage: require('../assets/images/Star_fill.png'),
    },
    {
      id: 6,
      title: 'Log out',
      iconImage: require('../assets/images/Logout.png'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* --- Header Section --- */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/profileImage.jpg")}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.name || "Manisha Saini"}</Text>
          <Text style={styles.userEmail}>{user?.email || "manisha@gmail.com"}</Text>
        </View>
      </View>

      {/* --- Menu List Section --- */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <MenuItem
            key={item.id}
            iconImage={item.iconImage}
            title={item.title}
            onPress={() => handlePress(item.title)}
            isLast={index === menuItems.length - 1}
          />
        ))}
      </View>
    </SafeAreaView>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 70,
    paddingLeft:20
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 20,
  },
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: 19,
    fontWeight: '700', // Bolder to match image
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '400',
  },
  menuContainer: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth:1,
    borderColor:"#262626"
    // Add simple shadow/elevation if desired, though the image is quite flat
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24, // More breathing room
  },
  menuItemNoBorder: {
    borderBottomWidth: 0,
  },
  menuIconContainer: {
    width: 30, // Fixed width ensures text aligns perfectly vertically
    alignItems: 'flex-start',
    marginRight: 15,
  },
  menuIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.iconColor, // Ensures icons match the theme (Grey/White)
  },
  menuTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  chevron: {
    width: 16,
    height: 16,
    tintColor: COLORS.iconColor,
  },
});

export default ProfileScreen;