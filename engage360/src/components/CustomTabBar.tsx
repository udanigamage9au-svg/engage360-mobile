import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// පිටුව හඳුනා ගැනීමට interfaces සකස් කිරීම
interface CustomTabBarProps {
  currentTab: 'home' | 'explore' | 'facilities' | 'clubs';
}

export default function CustomTabBar({ currentTab }: CustomTabBarProps) {
  const router = useRouter();

  // එක බටන් එකක් ඩිසයින් කරන පොදු ශ්‍රිතය (Helper function)
  const renderTabItem = (tabName: 'home' | 'explore' | 'facilities' | 'clubs', label: string, imageSource: any) => {
    const isActive = currentTab === tabName; // දැනට ඉන්න පිටුවද කියා බැලීම

    return (
      <TouchableOpacity
        style={styles.tabItemButton}
        activeOpacity={0.7}
        onPress={() => {
          if (tabName === 'home') router.push('/dashboard-home' as any);
          else router.push(`/${tabName}` as any);
        }}
      >
        {/* Active නම් පමණක් නිල් පසුබිම (backgroundColor) ලැබෙයි */}
        <View style={[styles.tabIconBackgroundWrapper, isActive && styles.activeTabBg]}>
          <Image 
            source={imageSource} 
            style={[styles.tabIconImage, isActive && { tintColor: '#FFFFFF' }]} // Active නම් Icon එක සුදු වේ
          />
        </View>
        <Text style={[styles.tabLabelText, isActive && styles.activeTabTextColor]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.bottomTabBarContainer}>
      {renderTabItem('home', 'Home', require('../../assets/images/home.png'))}
      {renderTabItem('explore', 'Explore', require('../../assets/images/explore.png'))}
      {renderTabItem('facilities', 'Facilities', require('../../assets/images/facilities.png'))}
      {renderTabItem('clubs', 'Clubs', require('../../assets/images/clubs.png'))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomTabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#D4D4D4',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 10,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  tabItemButton: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  tabIconBackgroundWrapper: { width: 44, height: 32, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  activeTabBg: { backgroundColor: '#3B82F6', width: 55, height: 35 },
  tabIconImage: { width: 22, height: 22, resizeMode: 'contain', tintColor: '#333333' },
  tabLabelText: { fontSize: 11, color: '#4B5563', fontWeight: '500' },
  activeTabTextColor: { color: '#1E40AF', fontWeight: 'bold' },
});