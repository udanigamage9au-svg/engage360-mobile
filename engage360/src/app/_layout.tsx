import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from '../../navigation/AppNavigator'; // 👈 මෙතන පාර නිවැරදි කරා (../../)

export default function RootLayout() {
  return (
    <SafeAreaProvider>
     
      <StatusBar style="dark" />
      
      {/* 🧭 ඔයාගේ ප්‍රධාන AppNavigator එක ලෝඩ් කිරීම */}
      <AppNavigator />
    </SafeAreaProvider>
  );
}