import React from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function StudentDashboardScreen() {
    return (
        <ImageBackground
            source={require('../../assets/images/background.png')}
            style={styles.backgroundImageContainer}
            resizeMode="cover"
        >
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    
                    {/* 🔝 HEADER SECTION */}
                    <View style={styles.headerContainer}>
                        <Image
                            source={require('../../assets/images/logo.png')}
                            style={styles.headerLogo}
                            resizeMode="contain"
                        />
                        <View style={styles.headerIconsContainer}>
                            <TouchableOpacity style={styles.notificationIconButton} activeOpacity={0.7}>
                                <Image source={require('../../assets/images/notification.png')} style={styles.headerIconImage} />
                                <View style={styles.redBadgeDot} />
                            </TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.8} style={styles.profileButton}>
                                <Image 
                                    source={require('../../assets/images/user-profile.png')} 
                                    style={styles.profileAvatar} 
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <Text style={styles.welcomeText}>Welcome back, Student!</Text>

                </ScrollView>
            </SafeAreaView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    backgroundImageContainer: { flex: 1 },
    safeArea: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingTop: 15, paddingBottom: 110 },
    welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#1D3557', marginTop: 20 },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 5,
        marginBottom: 25,
        marginTop: 10,
    },
    headerLogo: { width: 140, height: 45 },
    headerIconsContainer: { flexDirection: 'row', alignItems: 'center' },
    notificationIconButton: { 
        width: 44, height: 44, backgroundColor: '#EAEAEA', 
        borderRadius: 22, justifyContent: 'center', alignItems: 'center', 
        marginRight: 12, position: 'relative' 
    },
    headerIconImage: { width: 24, height: 24, tintColor: '#333333' },
    redBadgeDot: { 
        position: 'absolute', top: 10, right: 12, width: 9, height: 9, 
        backgroundColor: '#EF4444', borderRadius: 4.5, borderWidth: 1, borderColor: '#FFFFFF' 
    },
    profileButton: { padding: 2 },
    profileAvatar: { width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: '#648FFF' },
});