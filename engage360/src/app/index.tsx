import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter(); 

  return (
    <ImageBackground 
      source={require('../../assets/images/background.png')} 
      style={styles.backgroundImageContainer}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>

        <View style={styles.contentContainer}>
          {/* 🎯 ENGAGE 360 LOGO */}
          <Image 
            source={require('../../assets/images/logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.mainTitle}>Your Campus</Text>
          <Text style={styles.subTitle}>wrapped Around You</Text>
          
          <Text style={styles.description}>
            Student Life, Events, Rewards, Transport, And Campus Support in one Place
          </Text>

          {/* ⬜ මැද තියෙන සුදු පාට ලස්සන Rounded Card එක */}
          <View style={styles.whiteCardContainer}>
            <Image 
              source={require('../../assets/images/splash.png')} 
              style={styles.splashImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* 🚀 Get Started Button */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity 
            style={styles.button} 
            activeOpacity={0.8}
            onPress={() => router.push('/login' as any)}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>

          <Text style={styles.copyrightText}>© 2026 Engage360, All rights reserved</Text>
        </View>

      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImageContainer: { flex: 1, width: width, height: height },
  safeArea: { flex: 1 },
  contentContainer: { flex: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 40 },
  logo: { width: width * 0.75, height: 85, marginBottom: 20 },
  mainTitle: { fontSize: 36, fontWeight: 'bold', color: '#000000', textAlign: 'center' },
  subTitle: { fontSize: 26, fontWeight: '500', color: '#000000', textAlign: 'center', marginTop: 2, marginBottom: 10 },
  description: { fontSize: 14, color: '#4B5563', textAlign: 'center', lineHeight: 22, paddingHorizontal: 15, marginBottom: 25 },
  whiteCardContainer: {
    backgroundColor: '#FFFFFF',
    width: width * 0.85,
    height: width * 0.82,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    marginTop: 10,
  },
  splashImage: { width: '90%', height: '90%' },
  bottomContainer: { paddingHorizontal: 24, paddingBottom: 25, alignItems: 'center' },
  button: {
    backgroundColor: '#0F67B1',
    width: '100%',
    height: 54,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  copyrightText: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
});