import React from 'react';
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function LoginScreen({ navigation }) {
  
  // කාඩ් එක ක්ලික් කරාම Navigator එක හරහා අදාළ පිටුවට යැවීම 🛠️
  const handleRoleSelect = (role) => {
    if (role === 'Student') {
      navigation.navigate('StudentLogin'); // AppNavigator එකේ තියෙන StudentLogin එකට යනවා
    } else if (role === 'Admin') {
      navigation.navigate('AdminLogin'); // AppNavigator එකේ තියෙන AdminLogin එකට යනවා
    }
  };

  return (
    <View style={styles.container}>
      
      {/* 1. Engage360 Logo (Top) */}
      <Image 
        source={require('../assets/images/logo.png')} 
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Main Headings */}
      <View style={styles.headerContainer}>
        <Text style={styles.titleText}>Welcome to Engage360!</Text>
        <Text style={styles.subtitleText}>Login as</Text>
      </View>

      {/* 2. Role Cards Container */}
      <View style={styles.cardsContainer}>
        
        {/* Student Card */}
        <TouchableOpacity 
          style={[styles.card, styles.shadowEffect]} 
          onPress={() => handleRoleSelect('Student')}
          activeOpacity={0.8}
        >
          <View style={[styles.cardHeader, { backgroundColor: '#6C8EEF' }]}>
            <Text style={styles.cardHeaderStructuredText}>I'm a Student</Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.cardFooterText}>@Stu.Uni.Edu</Text>
          </View>
        </TouchableOpacity>

        {/* Admin Card */}
        <TouchableOpacity 
          style={[styles.card, styles.shadowEffect]} 
          onPress={() => handleRoleSelect('Admin')}
          activeOpacity={0.8}
        >
          <View style={[styles.cardHeader, { backgroundColor: '#D4C81E' }]}>
            <Text style={styles.cardHeaderStructuredText}>I'm an Admin</Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.cardFooterText}>@Uni.Edu</Text>
          </View>
        </TouchableOpacity>

      </View>

      {/* Footer Instruction Text */}
      <Text style={styles.instructionText}>
        Please select Your role to{"\n"}Proceed to the login page
      </Text>

      {/* Copyright Text (Bottom) */}
      <Text style={styles.copyrightText}>© 2026 Engage360, All rights reserved</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 50, paddingHorizontal: 20 },
  logo: { width: width * 0.75, height: 80, marginTop: 20 },
  headerContainer: { alignItems: 'center', marginTop: -20 },
  titleText: { fontSize: 28, fontWeight: 'bold', color: '#000000', textAlign: 'center' },
  subtitleText: { fontSize: 20, color: '#000000', marginTop: 10, fontWeight: '500' },
  cardsContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 10, marginVertical: 20 },
  card: { width: '46%', borderRadius: 20, backgroundColor: '#FFFFFF', overflow: 'hidden' },
  cardHeader: { height: 65, justifyContent: 'center', alignItems: 'center' },
  cardHeaderStructuredText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  cardFooter: { backgroundColor: '#FFFFFF', height: 45, justifyContent: 'center', alignItems: 'center' },
  cardFooterText: { color: '#333333', fontSize: 13, fontWeight: '600' },
  shadowEffect: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 5 },
  instructionText: { fontSize: 16, color: '#666666', textAlign: 'center', lineHeight: 24, fontWeight: '400', marginBottom: 40 },
  copyrightText: { fontSize: 12, color: '#888888' },
});