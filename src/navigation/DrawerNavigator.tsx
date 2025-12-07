import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import CustomDrawer from '../components/CustomDrawer';
import FilterScreen from '../screens/FilterScreen';
import ProductDetailsScreen from '../screens/ProductDetailScreen';
import MultiStepCheckoutScreen from '../screens/CheckoutScreen';
import CategoryScreen from '../screens/CategoryScreen';
import DressesScreen from '../screens/DressesScreen';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false, // Hide default drawer header (screens have their own or custom)
        drawerType: 'slide',
        drawerStyle: {
          backgroundColor: '#181920',
          width: '80%',
        },
        overlayColor: 'rgba(0,0,0,0.7)',
      }}
    >
      {/* The Main App is just the Tab Navigator */}
      <Drawer.Screen name="HomeTabs" component={TabNavigator} />
      <Drawer.Screen name="Filter" component={FilterScreen} />
      <Drawer.Screen name="DressesScreen" component={DressesScreen} />
      <Drawer.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Drawer.Screen name="CheckoutScreen" component={MultiStepCheckoutScreen} />
      <Drawer.Screen name="CategoryScreen" component={CategoryScreen} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;