import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function StudentDashboard() {
  const currentPoints = 1250;
  const maxPoints = 1600;

  const animationProgress = useRef(new Animated.Value(0)).current;

  const [notiVisible, setNotiVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);
  const [roomVisible, setRoomVisible] = useState(false);
  const [shuttleVisible, setShuttleVisible] = useState(false);

  useEffect(() => {
    Animated.timing(animationProgress, {
      toValue: (currentPoints / maxPoints) * 100,
      duration: 1500,
      useNativeDriver: false,
    }).start();
  }, []);

  const animWidth = animationProgress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%']
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 1. TOP HEADER */}
      <View style={styles.headerContainer}>
        <Image source={require('../assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconCircle} onPress={() => setNotiVisible(true)}>
            <Image source={require('../assets/images/notification.png')} style={styles.headerIconImg} />
            <View style={styles.redDot} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.profileCircle} onPress={() => setProfileVisible(true)}>
            <Image source={require('../assets/images/user-profile.png')} style={styles.profileImage} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 150 }]} 
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Welcome Back, Griffin!</Text>
          <Text style={styles.welcomeSubText}>Hope you have a productive day!</Text>
        </View>

        {/* 2. REWARDS */}
        <View style={styles.rewardsCard}>
          <View style={styles.rewardsHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={require('../assets/images/trophy.png')} style={styles.trophyImg} />
              <Text style={styles.pointsText}>{currentPoints.toLocaleString()}</Text>
            </View>
            <Text style={styles.levelText}>{maxPoints - currentPoints} pts to level 5</Text>
          </View>
          <View style={styles.progressBarOuter}>
            <Animated.View style={[styles.progressBarInner, { width: animWidth }]} />
          </View>
        </View>

        {/* 3. SERVICES */}
        <View style={styles.serviceCard}>
          <View style={styles.serviceInfo}>
            <Image source={require('../assets/images/study-room.png')} style={styles.localCardImage} />
            <View style={styles.textContainer}>
              <Text style={styles.cardMainTitle}>Book Study Room</Text>
              <Text style={styles.cardSubTitle}>Reserve Library Space</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.actionBtn} onPress={() => setRoomVisible(true)}>
            <Text style={styles.actionBtnText}>Check Availability</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.serviceCard}>
          <View style={styles.serviceInfo}>
            <Image source={require('../assets/images/shuttle-bus.png')} style={styles.localCardImage} />
            <View style={styles.textContainer}>
              <Text style={styles.cardMainTitle}>Track Shuttle</Text>
              <Text style={styles.cardSubTitle}>Live Campus Bus Tracking</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.actionBtn} onPress={() => setShuttleVisible(true)}>
            <Text style={styles.actionBtnText}>Track Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal visible={roomVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeaderTitle}>Library Study Rooms</Text>
            <TouchableOpacity style={styles.closeModalBtn} onPress={() => setRoomVisible(false)}>
              <Text style={styles.closeModalText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  logo: { width: 130, height: 40 },
  headerIcons: { flexDirection: 'row' },
  iconCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  headerIconImg: { width: 24, height: 24 },
  redDot: { position: 'absolute', top: 10, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444' },
  profileCircle: { width: 44, height: 44, borderRadius: 22, overflow: 'hidden' },
  profileImage: { width: '100%', height: '100%' },
  scrollContent: { paddingHorizontal: 20 },
  welcomeTitle: { fontSize: 26, fontWeight: 'bold' },
  welcomeSubText: { fontSize: 14, color: '#666' },
  rewardsCard: { backgroundColor: '#F0F4FF', padding: 20, borderRadius: 24, marginVertical: 15 },
  pointsText: { fontSize: 24, fontWeight: 'bold' },
  levelText: { fontSize: 13, color: '#666' },
  trophyImg: { width: 25, height: 25, marginRight: 10 },
  progressBarOuter: { width: '100%', height: 12, backgroundColor: '#E2E8F0', borderRadius: 6, marginVertical: 15 },
  progressBarInner: { height: '100%', backgroundColor: '#FFA500', borderRadius: 6 },
  serviceCard: { backgroundColor: '#F8FAFC', borderRadius: 24, padding: 18, marginVertical: 10 },
  serviceInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  localCardImage: { width: 55, height: 55, marginRight: 15 },
  textContainer: { flex: 1 },
  cardMainTitle: { fontSize: 18, fontWeight: 'bold' },
  cardSubTitle: { fontSize: 13, color: '#666' },
  actionBtn: { backgroundColor: '#FFF', padding: 12, borderRadius: 20, borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center' },
  actionBtnText: { fontSize: 14, fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#FFF', borderRadius: 24, padding: 25, alignItems: 'center' },
  modalHeaderTitle: { fontSize: 20, fontWeight: 'bold' },
  closeModalBtn: { marginTop: 20, backgroundColor: '#1565C0', padding: 12, borderRadius: 20, width: '100%', alignItems: 'center' },
  closeModalText: { color: '#FFF', fontWeight: 'bold' }
});