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

export default function LoginRoleSelectionScreen() {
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

          <Text style={styles.mainTitle}>Welcome to Engage360!</Text>
          <Text style={styles.subTitle}>Login as</Text>

          {/* 👥 බටන් දෙක තියෙන රෝRow එක */}
          <View style={styles.rolesRowContainer}>
            
            {/* 👨‍🎓 STUDENT BUTTON */}
            <TouchableOpacity 
              style={[styles.cardButton, styles.shadowProp]}
              activeOpacity={0.85}
              onPress={() => router.push('/student-dashboard' as any)} // ස්ටුඩන්ට් පිටුවට යෑම
            >
              <View style={[styles.cardHeader, { backgroundColor: '#648FFF' }]}>
                <Text style={styles.cardHeaderBackgroundText}>I'm a Student</Text>
              </View>
              <View style={styles.cardFooter}>
                <Text style={styles.cardFooterText}>@Stu.Uni.Edu</Text>
              </View>
            </TouchableOpacity>

            {/* 👨‍💼 ADMIN BUTTON */}
            <TouchableOpacity 
              style={[styles.cardButton, styles.shadowProp]}
              activeOpacity={0.85}
              onPress={() => router.push('/admin-login' as any)} // ඇඩ්මින් ලොගින් පිටුවට යෑම
            >
              <View style={[styles.cardHeader, { backgroundColor: '#D4C615' }]}>
                <Text style={styles.cardHeaderBackgroundText}>I'm an Admin</Text>
              </View>
              <View style={styles.cardFooter}>
                <Text style={styles.cardFooterText}>@Uni.Edu</Text>
              </View>
            </TouchableOpacity>

          </View>

          <Text style={styles.descriptionText}>
            Please select Your role to{"\n"}Proceed to the login page
          </Text>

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
  contentContainer: { flex: 1, alignItems: 'center', paddingHorizontal: 20, paddingTop: 40 },
  logo: { width: width * 0.8, height: 90, marginBottom: 40 },
  mainTitle: { fontSize: 28, fontWeight: 'bold', color: '#000000', textAlign: 'center' },
  subTitle: { fontSize: 20, fontWeight: '500', color: '#000000', textAlign: 'center', marginTop: 12, marginBottom: 35 },
  rolesRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 40,
  },
  cardButton: {
    width: '46%',
    height: 110,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  cardHeader: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardHeaderBackgroundText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  cardFooter: {
    flex: 1.2,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardFooterText: { color: '#333333', fontSize: 13, fontWeight: '500' },
  shadowProp: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  descriptionText: { fontSize: 15, color: '#6B7280', textAlign: 'center', lineHeight: 22, fontWeight: '400' },
  bottomContainer: { paddingBottom: 25, alignItems: 'center' },
  copyrightText: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
});