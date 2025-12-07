import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  Platform
} from 'react-native';

import { useDispatch, useSelector } from "react-redux";
import { clearError, clearLoading, loginUser } from "../redux/slices/authSlice";
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

// ⭐ NEW IMPORT
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const { loading, error, token } = useSelector((state) => state.auth);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Email & password required");
      return;
    }

    dispatch(loginUser({ email, password }))
      .unwrap()
      .then((res) => {
        if (res.token) {
          Alert.alert(res.message || "Login Successfully");
          setTimeout(() => {
            navigation.replace("Home");
          }, 900)
        } else {
          Alert.alert(res.message || "Login failed");
        }
      })
      .catch((err) => {
        Alert.alert("Login failed: " + err);
      });
  };

  useFocusEffect(
    React.useCallback(() => {
      dispatch(clearError());
      return () => {
        dispatch(clearError());
        dispatch(clearLoading());
      };
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />

      {/* ⭐ Wrap everything inside KeyboardAwareScrollView */}
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={30}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>

            <View style={styles.contentContainer}>

              <View style={styles.headerContainer}>
                <Text style={styles.headerTextLarge}>Log into</Text>
                <Text style={styles.headerTextSmall}>your account</Text>
              </View>

              <View style={styles.formContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Email address"
                  placeholderTextColor="#FCFCFD"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#FCFCFD"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />

                {error && (
                  <Text style={{ color: "red", marginTop: 5 }}>
                    {error}
                  </Text>
                )}
              </View>

              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  disabled={loading}
                  style={styles.mainButton}
                  activeOpacity={0.8}
                  onPress={handleLogin}
                >
                  <Text style={styles.mainButtonText}>
                    {loading ? "Loading..." : "LOGIN"}
                  </Text>
                </TouchableOpacity>
              </View>

            </View>

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
                <Text style={styles.footerLinkText}>Sign Up</Text>
              </TouchableOpacity>
            </View>

          </View>
        </TouchableWithoutFeedback>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121212',
  },
  container: {
    flex: 1,
    paddingBottom: 40,
    paddingTop: 100,
    justifyContent: 'space-between'
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 35
  },
  headerContainer: {
    gap: 10
  },
  headerTextLarge: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerTextSmall: {
    fontSize: 24,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  formContainer: {
    marginVertical: 40,
  },
  input: {
    height: 50,
    color: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#B1B5C3',
    fontSize: 16,
    marginBottom: 20,
    paddingVertical: 10,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  mainButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 30,
    alignItems: 'center',
  },
  mainButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    color: '#FCFCFD',
    fontSize: 14,
  },
  footerLinkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default LoginScreen;
