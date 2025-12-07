import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector, useDispatch } from 'react-redux';
import { decreaseQty, increaseQty, removeFromCart } from '../redux/slices/cartSlice';

const COLORS = {
  background: '#181A20',
  cardBg: '#141416',
  footerBg: '#141416',
  textPrimary: '#E6E8EC',
  textSecondary: '#A0A0A0',
  buttonBg: '#FFFFFF',
  buttonText: '#000000',
  accent: '#4DB6AC',
  divider: '#2A2A2A',
  qtyBorder: '#35383F',
};

const CartScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [subtotal, setSubtotal] = useState(0);

  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setSubtotal(total);
  }, [cartItems]);

  const handleQuantity = (id, type) => {
    if (type === 'increase') dispatch(increaseQty(id));
    else dispatch(decreaseQty(id));
  };

  const handleRemove = (id, title) => {
    dispatch(removeFromCart(id));
    Alert.alert('Removed', `${title} has been removed from your cart.`);
  };

  const renderItem = ({ item }) => (
    <View style={styles.cartItemContainer}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.images[0] }} style={styles.productImage} />
      </View>

      <View style={styles.productDetails}>
        <TouchableOpacity style={{position:'absolute',top:10,right:20}} onPress={() => handleRemove(item.id, item.title)}>
            <Ionicons name="trash" size={24} color={COLORS.accent} />
          </TouchableOpacity>
        <View style={styles.topRow}>
          <Text numberOfLines={1} style={styles.productTitle}>{item.title}</Text>
          
        </View>

        <Text style={styles.productPrice}>$ {item.price.toFixed(2)}</Text>
        <Text style={styles.productTitle}>$ {"Size: L  |  Color: Cream"}</Text>

        <View style={styles.quantityWrapper}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              onPress={() => handleQuantity(item.id, 'decrease')}
              style={styles.qtyButton}
            >
              <Ionicons name="remove" size={16} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <Text style={styles.qtyText}>{item.quantity}</Text>

            <TouchableOpacity
              onPress={() => handleQuantity(item.id, 'increase')}
              style={styles.qtyButton}
            >
              <Ionicons name="add" size={16} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart</Text>
        <View style={{ width: 40 }} />
      </View>

      {cartItems.length === 0 ? (
        // --- Empty Cart UI ---
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color={COLORS.textSecondary} />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <Text style={styles.emptySubText}>Add some items to get started!</Text>
        </View>
      ) : (
        <>
          {/* Cart List */}
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          {/* Footer */}
          <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Product price</Text>
              <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={styles.summaryValue}>Freeship</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.subtotalLabel}>Subtotal</Text>
              <Text style={styles.subtotalValue}>${subtotal.toFixed(2)}</Text>
            </View>

            <TouchableOpacity style={styles.checkoutButton} onPress={()=>navigation.navigate("CheckoutScreen")} >
              <Text style={styles.checkoutButtonText}>Proceed to checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.cardBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },

  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 20, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: 10 },
  emptySubText: { fontSize: 16, color: COLORS.textSecondary, marginTop: 4, textAlign: 'center' },

  listContent: { padding: 20 },
  cartItemContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: 24,
    // padding: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  imageContainer: { backgroundColor: '#F0F0F0', borderTopLeftRadius: 20,borderBottomLeftRadius:20, overflow: 'hidden' },
  productImage: { width: 100, height: 110, resizeMode: 'cover' },
  productDetails: { flex: 1, marginLeft: 16, height: 110, justifyContent: 'space-between',paddingVertical:15 },
  topRow: { flexDirection: 'row',flexWrap:'wrap', width:'70%', justifyContent: 'space-between', alignItems: 'flex-start' },
  productTitle: { fontSize: 13, fontWeight: 'bold', color: COLORS.textPrimary },
  productPrice: { fontSize: 15, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: 4 },
  quantityWrapper: { position:'absolute',bottom:10,right:20 },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 3,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  qtyButton: { paddingHorizontal: 5 },
  qtyText: { color: COLORS.textPrimary, fontSize: 14, fontWeight: '600', marginHorizontal: 10 },

  summaryContainer: {
    padding: 24,
    paddingTop: 44,
    paddingBottom: 34,
    backgroundColor: COLORS.footerBg,
    borderTopWidth: 1,
    borderTopLeftRadius:30,
    borderTopEndRadius:30
    // borderTopColor: COLORS.divider,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  summaryLabel: { color: COLORS.textPrimary, fontSize: 16 },
  summaryValue: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: COLORS.divider, marginVertical: 15 },
  subtotalLabel: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '600' },
  subtotalValue: { color: COLORS.textPrimary, fontSize: 24, fontWeight: 'bold' },
  checkoutButton: { backgroundColor: COLORS.buttonBg, borderRadius: 30, paddingVertical: 18, alignItems: 'center', marginTop: 25 },
  checkoutButtonText: { color: COLORS.buttonText, fontSize: 16, fontWeight: 'bold' },
});

export default CartScreen;
