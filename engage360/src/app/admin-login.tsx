import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    ImageBackground,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

export default function AdminLoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ImageBackground 
      source={require('../../assets/images/background.png')} 
      style={styles.backgroundImageContainer}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentContainer}>
          
          {/* 🏷️ Top Badge - Admin Portal (රතු පාටට හුරු ලස්සන පසුබිමක්) */}
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>Admin Portal</Text>
          </View>

          {/* ✍️ Titles */}
          <Text style={styles.mainTitle}>Welcome to{"\n"}Engage360!</Text>
          <Text style={styles.subTitle}>
            Logging in as <Text style={{ fontWeight: 'bold' }}>Admin</Text>
          </Text>

          {/* 📥 Input Fields Form */}
          <View style={styles.formContainer}>
            
            {/* Email Input */}
            <TextInput
              style={styles.inputField}
              placeholder="name@uni.edu"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            {/* Password Input */}
            <TextInput
              style={styles.inputField}
              placeholder="Enter password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />

            {/* 🟦 LOGIN BUTTON */}
            <TouchableOpacity 
              style={[styles.loginButton, styles.shadowProp]}
              activeOpacity={0.85}
              onPress={() => {
                alert('Admin Logging in...');
              }}
            >
              <Text style={styles.loginButtonText}>LOGIN</Text>
            </TouchableOpacity>

            {/* ◽ Secondary Buttons */}
            <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.7}>
              <Text style={styles.secondaryButtonText}>New? Sign up for free today</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.7}>
              <Text style={styles.secondaryButtonText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.7}>
              <Text style={styles.secondaryButtonText}>Need help logging in?</Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* 底部 Copyright */}
        <View style={styles.bottomContainer}>
          <Text style={styles.copyrightText}>© 2026 Engage360, All rights reserved</Text>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImageContainer: { flex: 1, width: width, height: height },
  safeArea: { flex: 1 },
  contentContainer: { flex: 1, alignItems: 'center', paddingHorizontal: 28, paddingTop: 30 },
  badgeContainer: {
    backgroundColor: '#FEE2E2', // Admin එකට ගැලපෙන ලා රතු පාට
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  badgeText: { color: '#DC2626', fontSize: 14, fontWeight: '600' }, // තද රතු පාට text
  mainTitle: { fontSize: 32, fontWeight: 'bold', color: '#000000', textAlign: 'center', lineHeight: 40 },
  subTitle: { fontSize: 16, color: '#000000', textAlign: 'center', marginTop: 15, marginBottom: 35 },
  formContainer: { width: '100%', alignItems: 'center' },
  inputField: {
    width: '100%',
    height: 54,
    backgroundColor: '#E8F0FE',
    borderRadius: 14,
    paddingHorizontal: 20,
    fontSize: 15,
    color: '#000000',
    marginBottom: 16,
  },
  loginButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#1570C2',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  loginButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  secondaryButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#E8F0FE',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButtonText: { color: '#4B5563', fontSize: 14, fontWeight: '400' },
  shadowProp: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  bottomContainer: { paddingBottom: 25, alignItems: 'center' },
  copyrightText: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
});