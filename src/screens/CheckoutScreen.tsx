import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Dimensions,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

// --- Constants & Colors ---
const COLORS = {
  bgMain: '#121212',
  bgCard: '#1E1E1E',
  bgInput: '#121212',
  textWhite: '#FFFFFF',
  textGray: '#A0A0A0',
  textLightGray: '#CCCCCC',
  textError: '#FF4C4C',
  accentGreen: '#4DB6AC',
  accentBlue: '#00AEEF',
  buttonWhite: '#FFFFFF',
  buttonTextDark: '#000000',
  divider: '#2A2A2A',
  inputBorder: '#333333',
  cardGradient1: '#2C3E50',
  cardGradient2: '#4CA1AF',
};

// --- Type Definitions ---
interface ShippingInfo {
  firstName: string;
  lastName: string;
  country: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
}

interface PaymentInfo {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
}

const MultiStepCheckoutScreen = ({ navigation }) => {
  // --- Redux Setup ---
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.items);
  
  // --- State Management ---
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState('free');
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit'); // 'cash' or 'credit'

  // Form states
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    firstName: 'Diam',
    lastName: '',
    country: 'Vietnam',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: '4364 1345 8932 8378',
    cardHolder: 'Sunie Pham',
    expiryDate: '05/24',
    cvv: '',
  });

  const [errors, setErrors] = useState({
    shipping: {} as Record<keyof ShippingInfo, string>,
    payment: {} as Record<keyof PaymentInfo, string>,
  });

  // --- Calculate Cart Total ---
  const calculateSubtotal = () => {
    return cartItems.reduce((total: number, item: any) => 
      total + (item.price * item.quantity), 0);
  };

  const calculateShippingCost = () => {
    switch(shippingMethod) {
      case 'free': return 0;
      case 'standard': return 9.90;
      case 'fast': return 9.90;
      default: return 0;
    }
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShippingCost();
  };

  // --- Validation Functions ---
  const validateShippingStep = () => {
    const newErrors: Record<keyof ShippingInfo, string> = {} as any;
    let isValid = true;

    if (!shippingInfo.firstName.trim()) {
      newErrors.firstName = 'First name is required';
      isValid = false;
    }

    if (!shippingInfo.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
      isValid = false;
    }

    if (!shippingInfo.street.trim()) {
      newErrors.street = 'Street name is required';
      isValid = false;
    }

    if (!shippingInfo.city.trim()) {
      newErrors.city = 'City is required';
      isValid = false;
    }

    if (!shippingInfo.zipCode.trim()) {
      newErrors.zipCode = 'Zip code is required';
      isValid = false;
    }

    if (!shippingInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else if (!/^\d{10,15}$/.test(shippingInfo.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Invalid phone number';
      isValid = false;
    }

    setErrors(prev => ({ ...prev, shipping: newErrors }));
    return isValid;
  };

  const validatePaymentStep = () => {
    const newErrors: Record<keyof PaymentInfo, string> = {} as any;
    let isValid = true;

    if (paymentMethod === 'credit') {
      if (!paymentInfo.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
        isValid = false;
      } else if (!/^\d{16}$/.test(paymentInfo.cardNumber.replace(/\D/g, ''))) {
        newErrors.cardNumber = 'Invalid card number (16 digits required)';
        isValid = false;
      }

      if (!paymentInfo.cardHolder.trim()) {
        newErrors.cardHolder = 'Card holder name is required';
        isValid = false;
      }

      if (!paymentInfo.expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
        isValid = false;
      } else if (!/^\d{2}\/\d{2}$/.test(paymentInfo.expiryDate)) {
        newErrors.expiryDate = 'Invalid format (MM/YY)';
        isValid = false;
      }

      if (!paymentInfo.cvv.trim()) {
        newErrors.cvv = 'CVV is required';
        isValid = false;
      } else if (!/^\d{3,4}$/.test(paymentInfo.cvv)) {
        newErrors.cvv = 'Invalid CVV';
        isValid = false;
      }
    }

    if (!termsAgreed) {
      Alert.alert('Terms Required', 'You must agree to the terms and conditions');
      isValid = false;
    }

    setErrors(prev => ({ ...prev, payment: newErrors }));
    return isValid;
  };

  // --- Handlers ---
  const goToNextStep = () => {
    if (currentStep === 1) {
      if (validateShippingStep()) {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      if (validatePaymentStep()) {
        processOrder();
      }
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigation.goBack();
    }
  };

  const processOrder = async () => {
    if (cartItems.length === 0) {
      Alert.alert('Cart Empty', 'Your cart is empty. Please add items before checking out.');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create order object
      const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: cartItems,
        shippingInfo,
        paymentInfo,
        shippingMethod,
        paymentMethod,
        subtotal: calculateSubtotal(),
        shippingCost: calculateShippingCost(),
        total: calculateTotal(),
        status: 'completed'
      };

      // Simulate successful order
      console.log('Order placed:', order);

      // Clear cart on successful order
      dispatch({ type: 'cart/clearCart' });
      
      // Move to success step
      setCurrentStep(3);
      
    } catch (error) {
      Alert.alert('Order Failed', 'There was an error processing your order. Please try again.');
      console.error('Order processing error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleContinueShopping = () => {
    navigation.navigate('HomeTabs', {
  screen: 'Discover', // screen inside CartStack
});

  };

  // --- Input Handlers ---
  const handleShippingChange = (field: keyof ShippingInfo, value: string) => {
    setShippingInfo(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors.shipping[field]) {
      setErrors(prev => ({
        ...prev,
        shipping: { ...prev.shipping, [field]: '' }
      }));
    }
  };

  const handlePaymentChange = (field: keyof PaymentInfo, value: string) => {
    if (field === 'cardNumber') {
      const cleaned = value.replace(/\D/g, '');
      const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
      value = formatted.slice(0, 19);
    }
    else if (field === 'expiryDate') {
      const cleaned = value.replace(/\D/g, '');
      if (cleaned.length >= 2) {
        value = cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
      } else {
        value = cleaned;
      }
    }

    setPaymentInfo(prev => ({
      ...prev,
      [field]: value
    }));

    if (errors.payment[field]) {
      setErrors(prev => ({
        ...prev,
        payment: { ...prev.payment, [field]: '' }
      }));
    }
  };

  // --- Reusable Components ---
  const Header = () => (
    <View style={styles.headerContainer}>
      <View style={styles.headerTopRow}>
        {currentStep < 3 ? (
          <TouchableOpacity onPress={goToPrevStep} style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color={COLORS.textWhite} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 24 }} />
        )}
        <Text style={styles.headerTitle}>
          {currentStep === 3 ? 'Order Completed' : 'Check out'}
        </Text>
        {currentStep < 3 && (
          <View style={styles.cartCountBadge}>
            <Text style={styles.cartCountText}>{cartItems.length}</Text>
          </View>
        )}
      </View>

      {/* Steps Progress Indicator */}
      {currentStep < 3 && (
        <View style={styles.stepsIndicatorContainer}>
          {/* Step 1 Marker */}
          <View style={[styles.stepCircle, currentStep >= 1 && styles.stepCircleActive]}>
            <Ionicons 
              name="location-sharp" 
              size={18} 
              color={currentStep >= 1 ? COLORS.bgMain : COLORS.textGray} 
            />
          </View>
          
          <View style={[styles.stepLineSeparator, currentStep >= 2 && styles.stepLineActive]} />
          
          {/* Step 2 Marker */}
          <View style={[styles.stepCircle, currentStep >= 2 && styles.stepCircleActive]}>
            <MaterialCommunityIcons 
              name="credit-card" 
              size={18} 
              color={currentStep >= 2 ? COLORS.bgMain : COLORS.textGray} 
            />
          </View>

          <View style={[styles.stepLineSeparator, currentStep === 3 && styles.stepLineActive]} />
          
          {/* Step 3 Marker */}
          <View style={[styles.stepCircle, currentStep === 3 && styles.stepCircleActive]}>
            <Ionicons 
              name="checkmark" 
              size={18} 
              color={currentStep === 3 ? COLORS.bgMain : COLORS.textGray} 
            />
          </View>
        </View>
      )}
    </View>
  );

  // Custom Input Field
  const InputField = React.forwardRef(({ 
    label, 
    value, 
    placeholder, 
    error, 
    required,
    onChangeText,
    keyboardType = 'default',
    maxLength,
    secureTextEntry = false,
    returnKeyType = 'next',
    onSubmitEditing,
    blurOnSubmit = false,
    style
  }, ref) => (
    <View style={[styles.inputContainer, style]}>
      <Text style={styles.inputLabel}>
        {label} {required && <Text style={{ color: COLORS.accentGreen }}>*</Text>}
      </Text>
      <TextInput
        ref={ref}
        style={[styles.inputBox, error && styles.inputBoxError]}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textGray}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        maxLength={maxLength}
        secureTextEntry={secureTextEntry}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        blurOnSubmit={blurOnSubmit}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  ));

  // --- RENDER STEP 1: SHIPPING ---
  const renderShippingStep = () => (
    <View>
      <Text style={styles.stepTitle}>STEP 1</Text>
      <Text style={styles.sectionHeader}>Shipping</Text>

      <View style={styles.nameRow}>
        <View style={styles.halfInput}>
          <InputField 
            label="First name" 
            value={shippingInfo.firstName}
            placeholder="Enter first name"
            onChangeText={(text) => handleShippingChange('firstName', text)}
            error={errors.shipping.firstName}
            required
          />
        </View>
        <View style={[styles.halfInput, { marginLeft: 10 }]}>
          <InputField 
            label="Last name" 
            value={shippingInfo.lastName}
            placeholder="Enter last name"
            onChangeText={(text) => handleShippingChange('lastName', text)}
            error={errors.shipping.lastName}
            required
          />
        </View>
      </View>

      {/* Country Dropdown */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>
          Country <Text style={{ color: COLORS.accentGreen }}>*</Text>
        </Text>
        <View style={styles.dropdownInput}>
          <Text style={styles.inputText}>{shippingInfo.country}</Text>
          <Ionicons name="chevron-down" size={20} color={COLORS.textGray} />
        </View>
      </View>

      <InputField 
        label="Street name" 
        value={shippingInfo.street}
        placeholder="Enter street address"
        onChangeText={(text) => handleShippingChange('street', text)}
        error={errors.shipping.street}
        required
      />

      <InputField 
        label="City" 
        value={shippingInfo.city}
        placeholder="Enter city"
        onChangeText={(text) => handleShippingChange('city', text)}
        error={errors.shipping.city}
        required
      />

      <View style={styles.cityZipRow}>
        <View style={styles.halfInput}>
          <InputField 
            label="State / Province" 
            value={shippingInfo.state}
            placeholder="Enter state"
            onChangeText={(text) => handleShippingChange('state', text)}
          />
        </View>
        <View style={[styles.halfInput, { marginLeft: 10 }]}>
          <InputField 
            label="Zip-code" 
            value={shippingInfo.zipCode}
            placeholder="Enter zip code"
            onChangeText={(text) => handleShippingChange('zipCode', text)}
            keyboardType="number-pad"
            error={errors.shipping.zipCode}
            required
          />
        </View>
      </View>

      <InputField 
        label="Phone number" 
        value={shippingInfo.phone}
        placeholder="Enter phone number"
        onChangeText={(text) => handleShippingChange('phone', text)}
        keyboardType="phone-pad"
        error={errors.shipping.phone}
        required
      />

      {/* Shipping Methods */}
      <Text style={[styles.sectionHeader, { marginTop: 30, fontSize: 18 }]}>Shipping method</Text>
      
      {/* Free Delivery Option */}
      <TouchableOpacity 
        style={[styles.shippingOption, shippingMethod === 'free' && styles.shippingOptionSelected]}
        onPress={() => setShippingMethod('free')}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons 
            name={shippingMethod === 'free' ? "radio-button-on" : "radio-button-off"} 
            size={24} 
            color={shippingMethod === 'free' ? COLORS.accentGreen : COLORS.textGray} 
          />
          <View style={{ marginLeft: 15 }}>
            <Text style={styles.shippingTitle}>Free Delivery to home</Text>
            <Text style={styles.shippingSubtitle}>Delivery from 3 to 7 business days</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Standard Delivery */}
      <TouchableOpacity 
        style={[styles.shippingOption, shippingMethod === 'standard' && styles.shippingOptionSelected]}
        onPress={() => setShippingMethod('standard')}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons 
            name={shippingMethod === 'standard' ? "radio-button-on" : "radio-button-off"} 
            size={24} 
            color={shippingMethod === 'standard' ? COLORS.accentGreen : COLORS.textGray} 
          />
          <View style={{ marginLeft: 15 }}>
            <Text style={styles.shippingTitle}>$ 9.90 Delivery to home</Text>
            <Text style={styles.shippingSubtitle}>Delivery from 4 to 6 business days</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Fast Delivery */}
      <TouchableOpacity 
        style={[styles.shippingOption, shippingMethod === 'fast' && styles.shippingOptionSelected]}
        onPress={() => setShippingMethod('fast')}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons 
            name={shippingMethod === 'fast' ? "radio-button-on" : "radio-button-off"} 
            size={24} 
            color={shippingMethod === 'fast' ? COLORS.accentGreen : COLORS.textGray} 
          />
          <View style={{ marginLeft: 15 }}>
            <Text style={styles.shippingTitle}>$ 9.90 Fast Delivery</Text>
            <Text style={styles.shippingSubtitle}>Delivery from 2 to 3 business days</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Coupon Code */}
      <Text style={[styles.sectionHeader, { marginTop: 30, fontSize: 16 }]}>Coupon Code</Text>
      <View style={styles.couponContainer}>
        <Text style={styles.couponPlaceholder}>Have a code? type it here...</Text>
        <Text style={styles.couponValidate}>Validate</Text>
      </View>

      {/* Billing Address Checkbox */}
      <Text style={[styles.sectionHeader, { marginTop: 30, fontSize: 16 }]}>Billing Address</Text>
      <TouchableOpacity 
        style={styles.checkboxRow}
        onPress={() => {}}
      >
        <Ionicons name="square-outline" size={24} color={COLORS.textGray} />
        <Text style={styles.checkboxLabel}>Copy address data from shipping</Text>
      </TouchableOpacity>

      {/* Main Button */}
      <TouchableOpacity 
        style={[styles.mainButton, (cartItems.length === 0 || isProcessing) && styles.buttonDisabled]}
        onPress={goToNextStep}
        disabled={cartItems.length === 0 || isProcessing}
      >
        <Text style={styles.mainButtonText}>
          {isProcessing ? 'Processing...' : 'Continue to payment'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  // --- RENDER STEP 2: PAYMENT ---
  const renderPaymentStep = () => (
    <View>
      <Text style={styles.stepTitle}>STEP 2</Text>
      <Text style={styles.sectionHeader}>Payment</Text>

      {/* Payment Method Tabs - EXACTLY LIKE IMAGE */}
      <View style={styles.paymentTabsRow}>
        {/* Cash Tab */}
        <TouchableOpacity 
          style={[styles.paymentTab, paymentMethod === 'cash' && styles.paymentTabActive]}
          onPress={() => setPaymentMethod('cash')}
        >
          <MaterialCommunityIcons 
            name="cash" 
            size={24} 
            color={paymentMethod === 'cash' ? COLORS.bgMain : COLORS.textGray} 
          />
          <Text style={[styles.paymentTabText, paymentMethod === 'cash' && styles.paymentTabTextActive]}>
            Cash
          </Text>
        </TouchableOpacity>
        
        {/* Credit Card Tab */}
        <TouchableOpacity 
          style={[styles.paymentTab, paymentMethod === 'credit' && styles.paymentTabActive]}
          onPress={() => setPaymentMethod('credit')}
        >
          <MaterialCommunityIcons 
            name="credit-card-outline" 
            size={24} 
            color={paymentMethod === 'credit' ? COLORS.bgMain : COLORS.textGray} 
          />
          <Text style={[styles.paymentTabText, paymentMethod === 'credit' && styles.paymentTabTextActive]}>
            Credit Card
          </Text>
        </TouchableOpacity>
        
        {/* Three Dots Tab */}
        <TouchableOpacity style={styles.paymentTabThreeDots}>
          <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.textGray} />
        </TouchableOpacity>
      </View>

      {/* Choose Card Section */}
      <View style={styles.chooseCardHeader}>
        <Text style={styles.chooseCardTitle}>Choose your card</Text>
        <Text style={styles.addNewText}>Add new+</Text>
      </View>

      {/* Credit Card Visual - EXACTLY LIKE IMAGE */}
      <View style={styles.creditCardContainer}>
        <View style={styles.cardGradient}>
          <View style={styles.cardContent}>
            {/* VISA Logo top right */}
            <View style={styles.cardTopRow}>
              <View style={styles.cardChip}>
                <MaterialCommunityIcons name="integrated-circuit-chip" size={30} color="#FFD700" />
              </View>
              <FontAwesome5 name="cc-visa" size={40} color="#FFF" />
            </View>
            
            {/* Card Number */}
            <Text style={styles.cardNumber}>4364 1345 8932 8378</Text>
            
            {/* Card Bottom Info */}
            <View style={styles.cardBottomRow}>
              <View>
                <Text style={styles.cardLabel}>CARDHOLDER NAME</Text>
                <Text style={styles.cardValue}>Sunie Pham</Text>
              </View>
              <View style={styles.cardExpiryContainer}>
                <Text style={styles.cardLabel}>VALID THRU</Text>
                <Text style={styles.cardValue}>05/24</Text>
              </View>
              {/* Add new+ button on card */}
              <TouchableOpacity style={styles.cardAddNew}>
                <Text style={styles.cardAddNewText}>Add new+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Card Details Form */}
      {paymentMethod === 'credit' && (
        <View style={styles.cardFormContainer}>
          <InputField 
            label="Card Number" 
            value={paymentInfo.cardNumber}
            placeholder="1234 5678 9012 3456"
            onChangeText={(text) => handlePaymentChange('cardNumber', text)}
            keyboardType="number-pad"
            maxLength={19}
            error={errors.payment.cardNumber}
            required
          />

          <InputField 
            label="Card Holder Name" 
            value={paymentInfo.cardHolder}
            placeholder="Enter card holder name"
            onChangeText={(text) => handlePaymentChange('cardHolder', text)}
            error={errors.payment.cardHolder}
            required
          />

          <View style={styles.cardDetailsRow}>
            <View style={styles.halfInput}>
              <InputField 
                label="Expiry Date" 
                value={paymentInfo.expiryDate}
                placeholder="MM/YY"
                onChangeText={(text) => handlePaymentChange('expiryDate', text)}
                keyboardType="number-pad"
                maxLength={5}
                error={errors.payment.expiryDate}
                required
              />
            </View>
            <View style={[styles.halfInput, { marginLeft: 10 }]}>
              <InputField 
                label="CVV" 
                value={paymentInfo.cvv}
                placeholder="123"
                onChangeText={(text) => handlePaymentChange('cvv', text)}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
                error={errors.payment.cvv}
                required
              />
            </View>
          </View>
        </View>
      )}

      {/* or check out with */}
      <Text style={styles.orCheckoutText}>or check out with</Text>
      <View style={styles.paymentLogosRow}>
        {[1, 2, 3, 4, 5].map((i) => (
          <View key={i} style={styles.paymentLogoPlaceholder}>
            <Ionicons name="card" size={20} color={COLORS.textGray} />
          </View>
        ))}
      </View>

      {/* Order Summary Section - EXACTLY LIKE IMAGE */}
      <View style={styles.orderSummaryContainer}>
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Product price</Text>
            <Text style={styles.summaryValue}>${calculateSubtotal().toFixed(2)}</Text>
          </View>
          
          <View style={styles.highlightedSummaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={styles.summaryValue}>
                {calculateShippingCost() === 0 ? 'Freeship' : `$${calculateShippingCost().toFixed(2)}`}
              </Text>
            </View>
            
            <View style={styles.summaryDivider} />
            
            <View style={styles.summaryRow}>
              <Text style={styles.subtotalLabel}>Subtotal</Text>
              <Text style={styles.subtotalValue}>${calculateTotal().toFixed(2)}</Text>
            </View>

            {/* Terms Checkbox */}
            <TouchableOpacity 
              style={styles.termsRow} 
              onPress={() => setTermsAgreed(!termsAgreed)}
              activeOpacity={0.8}
            >
              <Ionicons 
                name={termsAgreed ? "checkbox" : "square-outline"} 
                size={24} 
                color={termsAgreed ? COLORS.accentGreen : COLORS.textGray} 
              />
              <Text style={styles.termsText}>
                I agree to <Text style={{textDecorationLine: 'underline'}}>Terms and conditions</Text>
              </Text>
            </TouchableOpacity>

            {/* Place Order Button */}
            <TouchableOpacity 
              style={[styles.mainButton, (!termsAgreed || isProcessing) && styles.buttonDisabled]}
              onPress={goToNextStep}
              disabled={!termsAgreed || isProcessing}
            >
              <Text style={styles.mainButtonText}>
                {isProcessing ? 'Processing Order...' : 'Place my order'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  // --- RENDER STEP 3: COMPLETED ---
  const renderCompletedStep = () => (
    <View style={styles.completedContainer}>
      <View style={styles.completedIconContainer}>
        <Ionicons name="bag-check-outline" size={100} color={COLORS.accentGreen} />
      </View>
      
      <Text style={styles.completedTitle}>Order Completed</Text>
      <Text style={styles.completedSubtitle}>
        Thank you for your purchase.{'\n'}You can view your order in 'My Orders' section.
      </Text>

      <TouchableOpacity 
        style={styles.mainButton} 
        onPress={handleContinueShopping}
      >
        <Text style={styles.mainButtonText}>Continue shopping</Text>
      </TouchableOpacity>
    </View>
  );

  // --- MAIN RENDER ---
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgMain} />
      
      <Header />

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {currentStep === 1 && renderShippingStep()}
        {currentStep === 2 && renderPaymentStep()}
        {currentStep === 3 && renderCompletedStep()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgMain,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  // --- Header Styles ---
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textWhite,
  },
  backButton: {
    width: 24,
  },
  cartCountBadge: {
    backgroundColor: COLORS.accentGreen,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartCountText: {
    color: COLORS.bgMain,
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Steps Indicator
  stepsIndicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.bgCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleActive: {
    backgroundColor: COLORS.accentGreen,
  },
  stepLineSeparator: {
    width: 40,
    height: 2,
    backgroundColor: '#333',
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: COLORS.accentGreen,
  },
  // --- Common Step Styles ---
  stepTitle: {
    color: COLORS.textGray,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
    marginTop: 10,
    letterSpacing: 1,
  },
  sectionHeader: {
    color: COLORS.textWhite,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  mainButton: {
    backgroundColor: COLORS.buttonWhite,
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 25,
    width: '100%',
  },
  mainButtonText: {
    color: COLORS.buttonTextDark,
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonDisabled: {
    backgroundColor: COLORS.textGray,
    opacity: 0.5,
  },
  // --- Input Styles ---
  inputContainer: { 
    marginBottom: 15 
  },
  inputLabel: { 
    color: COLORS.textGray, 
    fontSize: 14, 
    marginBottom: 5,
    fontWeight: '500',
  },
  inputBox: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
    color: COLORS.textWhite,
    fontSize: 16,
    paddingVertical: 10,
    paddingHorizontal: 0,
  },
  inputBoxError: { 
    borderBottomColor: COLORS.textError 
  },
  errorText: { 
    color: COLORS.textError, 
    fontSize: 12, 
    marginTop: 3 
  },
  dropdownInput: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  inputText: { 
    color: COLORS.textWhite, 
    fontSize: 16 
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cityZipRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    flex: 1,
  },
  // --- Shipping Step Styles ---
  shippingOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  shippingOptionSelected: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.accentGreen,
  },
  shippingTitle: { 
    color: COLORS.textWhite, 
    fontSize: 15, 
    fontWeight: '500' 
  },
  shippingSubtitle: { 
    color: COLORS.textGray, 
    fontSize: 12, 
    marginTop: 2 
  },
  couponContainer: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  couponPlaceholder: { 
    color: COLORS.textGray,
    fontSize: 14,
  },
  couponValidate: { 
    color: COLORS.accentGreen, 
    fontWeight: '600',
    fontSize: 14,
  },
  checkboxRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 10 
  },
  checkboxLabel: { 
    color: COLORS.textGray, 
    marginLeft: 10, 
    fontSize: 14 
  },
  // --- Payment Step Styles ---
  paymentTabsRow: { 
    flexDirection: 'row', 
    marginBottom: 25,
    gap: 8,
  },
  paymentTab: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  paymentTabActive: { 
    backgroundColor: COLORS.accentGreen 
  },
  paymentTabThreeDots: {
    width: 60,
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentTabText: { 
    color: COLORS.textGray, 
    fontSize: 13,
    fontWeight: '500',
  },
  paymentTabTextActive: { 
    color: COLORS.bgMain,
    fontWeight: '600',
  },
  chooseCardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 15,
    marginTop: 5,
  },
  chooseCardTitle: { 
    color: COLORS.textWhite, 
    fontSize: 16, 
    fontWeight: '600' 
  },
  addNewText: { 
    color: COLORS.accentGreen, 
    fontSize: 14,
    fontWeight: '500',
  },
  // Credit Card Styles
  creditCardContainer: {
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: COLORS.accentBlue,
    backgroundColor: 'transparent',
  },
  cardGradient: {
    flex: 1,
    backgroundColor: COLORS.cardGradient1,
    padding: 20,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 5,
    borderRadius: 8,
  },
  cardNumber: { 
    color: COLORS.textWhite, 
    fontSize: 22, 
    letterSpacing: 2,
    fontWeight: '500',
    textAlign: 'center',
    marginVertical: 15,
  },
  cardBottomRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardLabel: { 
    color: 'rgba(255, 255, 255, 0.7)', 
    fontSize: 10, 
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  cardValue: { 
    color: COLORS.textWhite, 
    fontSize: 14, 
    fontWeight: '600' 
  },
  cardExpiryContainer: {
    alignItems: 'center',
  },
  cardAddNew: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  cardAddNewText: {
    color: COLORS.textWhite,
    fontSize: 12,
    fontWeight: '500',
  },
  cardFormContainer: {
    marginTop: 15,
  },
  cardDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  orCheckoutText: { 
    color: COLORS.textGray, 
    textAlign: 'center', 
    marginVertical: 15,
    fontSize: 14,
  },
  paymentLogosRow: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    gap: 10, 
    marginBottom: 25 
  },
  paymentLogoPlaceholder: { 
    width: 50, 
    height: 35, 
    backgroundColor: COLORS.bgCard, 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  // --- Order Summary Styles ---
  orderSummaryContainer: { 
    marginTop: 10,
  },
  summarySection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    paddingTop: 20,
  },
  highlightedSummaryBox: {
    backgroundColor: 'rgba(0, 174, 239, 0.1)',
    borderRadius: 12,
    padding: 15,
    marginTop: 15,
    borderWidth: 1,
    borderColor: COLORS.accentBlue,
  },
  summaryRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 10 
  },
  summaryLabel: { 
    color: COLORS.textGray, 
    fontSize: 15 
  },
  summaryValue: { 
    color: COLORS.textWhite, 
    fontSize: 15, 
    fontWeight: '500' 
  },
  summaryDivider: { 
    height: 1, 
    backgroundColor: 'rgba(255, 255, 255, 0.1)', 
    marginVertical: 10 
  },
  subtotalLabel: { 
    color: COLORS.textWhite, 
    fontSize: 17, 
    fontWeight: '700' 
  },
  subtotalValue: { 
    color: COLORS.textWhite, 
    fontSize: 22, 
    fontWeight: '700' 
  },
  termsRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 15, 
    marginBottom: 15 
  },
  termsText: { 
    color: COLORS.textGray, 
    marginLeft: 10, 
    fontSize: 14, 
    flex: 1 
  },
  // --- Completed Step Styles ---
  completedContainer: { 
    alignItems: 'center', 
    paddingTop: 60, 
    paddingHorizontal: 40 
  },
  completedIconContainer: { 
    marginBottom: 30 
  },
  completedTitle: { 
    color: COLORS.textWhite, 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 15 
  },
  completedSubtitle: { 
    color: COLORS.textGray, 
    fontSize: 16, 
    textAlign: 'center', 
    lineHeight: 24, 
    marginBottom: 40 
  },
});

export default MultiStepCheckoutScreen;