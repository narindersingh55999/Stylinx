import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#050505" />

      {/* Main Content (Logo) */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/welcome.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Bottom Action Area */}
      <View style={styles.footerContainer}>
        <TouchableOpacity style={styles.button} onPress={()=>navigation.navigate("Login")} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Get Started</Text>
          
          {/* IMAGE ICON REPLACEMENT */}
          <Image 
            source={require('../assets/images/right-arrow.png')} // Replace with your file name
            style={styles.arrowIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
    paddingVertical:70
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: 550,
  },
  footerContainer: {
    paddingHorizontal: 20,
    width: '100%',
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'space-between', // Keeps text left, image right
    paddingHorizontal: 25,
    width: '100%',
  },
  buttonText: {
    color: '#666668',
    fontSize: 16,
    fontWeight: '600',
  },
  // Style for the new Image Icon
  arrowIcon: {
    width: 20, 
    height: 20,
    tintColor: '#666668', // Ensures the icon is black
  },
});

export default WelcomeScreen;