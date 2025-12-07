import React, { useState } from 'react';
import {
  StyleSheet, View, Text, TextInput, TouchableOpacity,
  StatusBar, TouchableWithoutFeedback, Keyboard, Alert
} from 'react-native';

import { useDispatch, useSelector } from "react-redux";
import { clearError, clearLoading, signupUser } from "../redux/slices/authSlice";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

// ⭐ NEW IMPORT
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const SignUpScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert("All fields required");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match");
      return;
    }

    const resultAction = await dispatch(signupUser({ name, email, password }));

    if (signupUser.fulfilled.match(resultAction)) {
      Alert.alert("Signup Successfully");
      setTimeout(() => {
        navigation.navigate("Login");
      }, 900)
    } else {
      Alert.alert(resultAction.payload as string);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      dispatch(clearError());
      return () => {
        dispatch(clearError())
        dispatch(clearLoading())
      };
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />

      {/* ⭐ WRAPPED EVERYTHING INSIDE KeyboardAwareScrollView */}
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
                <Text style={styles.headerTextLarge}>Create</Text>
                <Text style={styles.headerTextSmall}>your account</Text>
              </View>

              {/* form */}
              <View style={styles.formContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your name"
                  placeholderTextColor="#FCFCFD"
                  value={name}
                  onChangeText={setName}
                />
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
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Confirm password"
                  placeholderTextColor="#FCFCFD"
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>

              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.mainButton}
                  activeOpacity={0.8}
                  onPress={handleSignup}
                >
                  <Text style={styles.mainButtonText}>
                    {loading ? "Please wait..." : "SIGN UP"}
                  </Text>
                </TouchableOpacity>

                {error && (
                  <Text style={{ color: "red", marginTop: 10 }}>{error}</Text>
                )}
              </View>
            </View>

            {/* Footer */}
            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Already have account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.footerLinkText}>Log In</Text>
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
    paddingTop: 100,
    paddingBottom: 40
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 27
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
    marginVertical: 30,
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
    paddingHorizontal: 20,
    borderRadius: 30,
    width: '45%',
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
    paddingBottom: 30,
  },
  footerText: {
    color: '#888888',
    fontSize: 14,
  },
  footerLinkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default SignUpScreen;
