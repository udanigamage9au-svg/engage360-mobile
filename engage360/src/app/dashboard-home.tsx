import { BlurView } from 'expo-blur'; // 👈 පසුබිම Blur කිරීමට ලයිබ්‍රරිය එකතු කළා
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    ImageBackground,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomTabBar from '../components/CustomTabBar';

const { width } = Dimensions.get('window');

export default function StudentDashboardScreen() {
    const progressAnimation = useRef(new Animated.Value(0)).current;

    // 📌 Pop-up Modal එක පාලනය කිරීමට State
    const [modalVisible, setModalVisible] = useState(false);
    const [modalContent, setModalContent] = useState({ title: '', details: '', icon: null });

    useEffect(() => {
        Animated.timing(progressAnimation, {
            toValue: 60,
            duration: 1500,
            useNativeDriver: false,
        }).start();
    }, []);

    const progressWidth = progressAnimation.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
    });

    // 💡 බටන් එකක් ක්ලික් කරද්දී Pop-up එක විවෘත කරන function එක
    const openInfoModal = (title: string, details: string, icon: any) => {
        setModalContent({ title, details, icon });
        setModalVisible(true);
    };

    return (
        <ImageBackground
            source={require('../../assets/images/background.png')}
            style={styles.backgroundImageContainer}
            resizeMode="cover"
        >
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                <ScrollView 
                    contentContainerStyle={styles.scrollContent} 
                    showsVerticalScrollIndicator={false}
                >
                    {/* 🔝 HEADER SECTION */}
                    <View style={styles.headerRow}>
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
                            <TouchableOpacity activeOpacity={0.8}>
                                <Image source={require('../../assets/images/user-profile.png')} style={styles.profileAvatar} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* 👋 WELCOME TEXT */}
                    <View style={styles.welcomeContainer}>
                        <Text style={styles.welcomeTitle}>Welcome Back, Griffin!</Text>
                        <Text style={styles.welcomeSubtitle}>Hope you have a productive day!</Text>
                    </View>

                    {/* 🏆 CARD 1: REWARDS CARD */}
                    <View style={[styles.dashboardCard, styles.shadowProp]}>
                        <View style={styles.cardHeaderInline}>
                            <Image source={require('../../assets/images/trophy.png')} style={styles.cardIconLeft} />
                            <Text style={styles.rewardsPointsText}>1,250 <Text style={styles.pointsLabel}>Points</Text></Text>
                        </View>
                        <View style={styles.progressBarWrapper}>
                            <View style={styles.progressBarBackground}>
                                <Animated.View style={[styles.progressBarFill, { width: progressWidth }]} />
                            </View>
                            <Text style={styles.progressCounterText}>350 pts to level 5</Text>
                        </View>

                        {/* 🔘 View Rewards Button */}
                        <TouchableOpacity 
                            style={styles.actionRowButton} 
                            activeOpacity={0.8}
                            onPress={() => openInfoModal(
                                '🏆 Rewards Status',
                                'You have successfully accumulated 1,250 points and reached Level 4! Earn 350 more points to unlock Level 5.\n\nAvailable Perks:\n• Free Library Premium Voucher\n• 20% Off at Campus Cafeteria\n• Exclusive "Top Learner" Profile Badge',
                                require('../../assets/images/trophy.png')
                            )}
                        >
                            <Text style={styles.actionButtonText}>View Rewards</Text>
                            <Text style={styles.arrowIcon}>➔</Text>
                        </TouchableOpacity>
                    </View>

                    {/* 📚 CARD 2: BOOK STUDY ROOM */}
                    <View style={[styles.dashboardCard, styles.shadowProp]}>
                        <View style={styles.cardHeaderInline}>
                            <Image source={require('../../assets/images/study-room.png')} style={styles.cardFeatureImage} />
                            <View style={styles.cardTextGroup}>
                                <Text style={styles.cardMainTitle}>Book Study Room</Text>
                                <Text style={styles.cardSubDetail}>Reserve Library Space</Text>
                            </View>
                        </View>
                        
                        {/* 🔘 Check Availability Button */}
                        <TouchableOpacity 
                            style={styles.actionRowButton} 
                            activeOpacity={0.8}
                            onPress={() => openInfoModal(
                                '📚 Study Room Availability',
                                'Check real-time availability for student study spaces today:\n\n• Room 02 (Individual) - Available\n• Room 05 (Group Discussion) - Available\n• Room 08 (Mini Theater) - Booked until 4:00 PM\n\nTo lock a time slot, please head over to the Facilities section.',
                                require('../../assets/images/study-room.png')
                            )}
                        >
                            <Text style={styles.actionButtonText}>Check Availability</Text>
                            <Text style={styles.arrowIcon}>➔</Text>
                        </TouchableOpacity>
                    </View>

                    {/* 🚌 CARD 3: TRACK SHUTTLE */}
                    <View style={[styles.dashboardCard, styles.shadowProp]}>
                        <View style={styles.cardHeaderInline}>
                            <Image source={require('../../assets/images/shuttle-bus.png')} style={styles.cardFeatureImage} resizeMode="contain" />
                            <View style={styles.cardTextGroup}>
                                <Text style={styles.cardMainTitle}>Track Shuttle</Text>
                                <Text style={styles.cardSubDetail}>Live Campus Bus Tracking</Text>
                            </View>
                        </View>
                        
                        {/* 🔘 Track Now Button */}
                        <TouchableOpacity 
                            style={styles.actionRowButton} 
                            activeOpacity={0.8}
                            onPress={() => openInfoModal(
                                '🚌 Campus Shuttle Tracker',
                                'Current status of live campus transit services:\n\n• Shuttle Bus (Route A) - Arriving at Main Gate terminal in 5 mins.\n• Shuttle Bus (Route B) - Heading towards Student Hostels (ETA 12 mins).\n\n*Note: Timings may vary slightly depending on weather conditions.',
                                require('../../assets/images/shuttle-bus.png')
                            )}
                        >
                            <Text style={styles.actionButtonText}>Track Now</Text>
                            <Text style={styles.arrowIcon}>➔</Text>
                        </TouchableOpacity>
                    </View>

                    {/* 🔗 QUICK LINKS SECTION */}
                    <Text style={styles.quickLinksSectionTitle}>Quick Links</Text>

                    {/* 💙 BLUE BANNER: EARN MORE POINTS */}
                    <View style={[styles.earnPointsBanner, styles.shadowProp]}>
                        <View style={styles.bannerLeftContent}>
                            <Text style={styles.bannerMainHeading}>Earn More Points!</Text>
                            <Text style={styles.bannerSubHeading}>Participate in Events & Activities</Text>
                            
                            {/* 🔘 Get Started Button */}
                            <TouchableOpacity 
                                style={styles.bannerInnerButton} 
                                activeOpacity={0.8}
                                onPress={() => openInfoModal(
                                    '⚡ Boost Your Points',
                                    'Maximize your point score quickly with these simple activities around the campus:\n\n1. Attend registered guest lectures (+100 pts)\n2. Scan QR codes at library check-ins (+50 pts)\n3. Sign up for volunteer club campaigns (+150 pts)',
                                    require('../../assets/images/earn-points-banner.png')
                                )}
                            >
                                <Text style={styles.bannerButtonText}>Get Started</Text>
                            </TouchableOpacity>
                        </View>
                        <Image 
                            source={require('../../assets/images/earn-points-banner.png')} 
                            style={styles.bannerRightImage}
                            resizeMode="contain"
                        />
                    </View>

                    <Text style={styles.dashboardCopyrightText}>© 2026 Engage360, All rights reserved</Text>
                </ScrollView>

                {/* 🗺️ POP-UP MODAL STRUCTURE WITH BLUR */}
                <Modal
                    animationType="fade"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    {/* 🌟 BlurView එකෙන් Modal එක පිටුපස පසුබිම ලස්සනට බ්ලර් කරනවා */}
                    <BlurView intensity={25} tint="dark" style={styles.modalOverlayBackground}>
                        <View style={styles.modalCardWindow}>
                            {modalContent.icon && (
                                <Image source={modalContent.icon} style={styles.modalContentIcon} resizeMode="contain" />
                            )}
                            <Text style={styles.modalHeaderTitle}>{modalContent.title}</Text>
                            <Text style={styles.modalDescriptionBody}>{modalContent.details}</Text>
                            
                            <TouchableOpacity 
                                style={styles.modalCloseButton} 
                                activeOpacity={0.8}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.modalCloseButtonText}>Okay, Got It!</Text>
                            </TouchableOpacity>
                        </View>
                    </BlurView>
                </Modal>

                <CustomTabBar currentTab="home" />
            </SafeAreaView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    backgroundImageContainer: { flex: 1 },
    safeArea: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingTop: 15, paddingBottom: 110 },
    
    // Header Styles
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
    headerLogo: { width: 140, height: 45 },
    headerIconsContainer: { flexDirection: 'row', alignItems: 'center' },
    notificationIconButton: { width: 44, height: 44, backgroundColor: '#EAEAEA', borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 12, position: 'relative' },
    headerIconImage: { width: 24, height: 24, tintColor: '#333333' },
    redBadgeDot: { position: 'absolute', top: 10, right: 12, width: 9, height: 9, backgroundColor: '#EF4444', borderRadius: 4.5, borderWidth: 1, borderColor: '#FFFFFF' },
    profileAvatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5, borderColor: '#648FFF' },
    
    // Welcome Text
    welcomeContainer: { marginBottom: 20 },
    welcomeTitle: { fontSize: 26, fontWeight: 'bold', color: '#000000', letterSpacing: -0.5 },
    welcomeSubtitle: { fontSize: 15, color: '#6B7280', marginTop: 4, fontWeight: '400' },
    
    // Dashboard General Cards
    dashboardCard: { backgroundColor: '#E8F0FE', borderRadius: 20, padding: 16, marginBottom: 16 },
    cardHeaderInline: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    cardIconLeft: { width: 28, height: 28, marginRight: 10 },
    rewardsPointsText: { fontSize: 20, fontWeight: 'bold', color: '#000000' },
    pointsLabel: { fontSize: 14, fontWeight: '400', color: '#4B5563' },
    
    // Progress Bar inside Card
    progressBarWrapper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, width: '100%' },
    progressBarBackground: { height: 10, backgroundColor: '#FFFFFF', borderRadius: 5, flex: 1, marginRight: 12, overflow: 'hidden' },
    progressBarFill: { height: '100%', backgroundColor: '#E29526', borderRadius: 5 },
    progressCounterText: { fontSize: 12, color: '#4B5563', fontWeight: '500' },
    
    // Card Common Action Row
    actionRowButton: { backgroundColor: '#FFFFFF', height: 44, borderRadius: 22, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%', position: 'relative' },
    actionButtonText: { color: '#1F2937', fontSize: 14, fontWeight: '600' },
    arrowIcon: { position: 'absolute', right: 20, fontSize: 16, color: '#1F2937' },
    
    // Card Features layout
    cardFeatureImage: { width: 48, height: 48, borderRadius: 12, marginRight: 14, backgroundColor: '#FFFFFF' },
    cardTextGroup: { flex: 1 },
    cardMainTitle: { fontSize: 16, fontWeight: 'bold', color: '#000000' },
    cardSubDetail: { fontSize: 13, color: '#4B5563', marginTop: 2 },
    
    // Quick Links & Banner
    quickLinksSectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#000000', marginTop: 10, marginBottom: 12 },
    earnPointsBanner: { backgroundColor: '#3B82F6', borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    bannerLeftContent: { flex: 1, paddingRight: 10 },
    bannerMainHeading: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
    bannerSubHeading: { fontSize: 12, color: '#E0F2FE', marginTop: 4, marginBottom: 14, lineHeight: 16 },
    bannerInnerButton: { backgroundColor: '#1D4ED8', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, alignSelf: 'flex-start' },
    bannerButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
    bannerRightImage: { width: 70, height: 70 },
    dashboardCopyrightText: { fontSize: 12, color: '#6B7280', textAlign: 'center', marginTop: 25, marginBottom: 10 },
    shadowProp: { shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 5, elevation: 2 },

    // 🗺️ POP-UP MODAL DESIGN STYLES WITH BLUR OVERLAY
    modalOverlayBackground: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    modalCardWindow: { width: '85%', backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, alignItems: 'center', elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8 },
    modalContentIcon: { width: 55, height: 55, marginBottom: 16 },
    modalHeaderTitle: { fontSize: 19, fontWeight: 'bold', color: '#1F2937', marginBottom: 14, textAlign: 'center' },
    modalDescriptionBody: { fontSize: 14, color: '#4B5563', textAlign: 'left', lineHeight: 22, marginBottom: 24, width: '100%' },
    modalCloseButton: { backgroundColor: '#3B82F6', paddingVertical: 12, borderRadius: 16, width: '100%', alignItems: 'center' },
    modalCloseButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});