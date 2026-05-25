import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function AdminLoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Top Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Admin Portal</Text>
        </View>

        {/* Headings */}
        <View style={styles.headerContainer}>
          <Text style={styles.titleText}>Welcome to</Text>
          <Text style={styles.titleTextBold}>Engage360!</Text>
          <Text style={styles.subtitleText}>
            Logging in as <Text style={styles.boldText}>Admin</Text>
          </Text>
        </View>

        {/* Form Inputs */}
        <View style={styles.formContainer}>
          <TextInput 
            style={styles.input}
            placeholder="name@uni.edu"
            placeholderTextColor="#7A8B9E"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput 
            style={styles.input}
            placeholder="Enter password"
            placeholderTextColor="#7A8B9E"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />

          {/* LOGIN Button - මේක තමයි ඔයාට ඕන වුණේ */}
          <TouchableOpacity 
            style={styles.loginButton} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('AdminDashboard')}
          >
            <Text style={styles.loginButtonText}>LOGIN</Text>
          </TouchableOpacity>
        </View>

        {/* Extra Options Buttons */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionButton}>
            <Text style={styles.optionButtonText}>New? Sign up for free today</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionButton}>
            <Text style={styles.optionButtonText}>Forgot Password?</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionButton}>
            <Text style={styles.optionButtonText}>Need help logging in?</Text>
          </TouchableOpacity>
        </View>

        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Change Role</Text>
        </TouchableOpacity>

        {/* Copyright */}
        <Text style={styles.copyrightText}>© 2026 Engage360, All rights reserved</Text>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F7FF' },
  scrollContainer: { flexGrow: 1, alignItems: 'center', paddingHorizontal: 28, paddingTop: 50, paddingBottom: 20 },
  badge: { backgroundColor: '#FFE3E3', paddingVertical: 6, paddingHorizontal: 20, borderRadius: 20, marginBottom: 20 },
  badgeText: { color: '#D32F2F', fontWeight: 'bold', fontSize: 14 },
  headerContainer: { alignItems: 'center', marginBottom: 35 },
  titleText: { fontSize: 32, fontWeight: 'normal', color: '#000000' },
  titleTextBold: { fontSize: 34, fontWeight: 'bold', color: '#000000', marginTop: -5 },
  subtitleText: { fontSize: 16, color: '#333333', marginTop: 15 },
  boldText: { fontWeight: 'bold' },
  formContainer: { width: '100%', marginBottom: 15 },
  input: { width: '100%', height: 54, backgroundColor: '#E4EEFF', borderRadius: 12, paddingHorizontal: 18, fontSize: 15, color: '#333', marginBottom: 16 },
  loginButton: { 
    width: '100%', 
    height: 56, 
    backgroundColor: '#1565C0', 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 5, 
    elevation: 2 
  },
  loginButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  optionsContainer: { width: '100%', alignItems: 'center' },
  optionButton: { width: '100%', height: 48, backgroundColor: '#E4EEFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  optionButtonText: { color: '#4A5568', fontSize: 14, fontWeight: '500' },
  backButton: { marginTop: 15, padding: 10 },
  backButtonText: { color: '#7A8B9E', fontSize: 14 },
  copyrightText: { fontSize: 12, color: '#7A8B9E', marginTop: 'auto', paddingTop: 30 }
});