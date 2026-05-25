import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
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

export default function FacilitiesScreen({ navigation }) {
  // 🍿 Modals සඳහා States
  const [facilityModalVisible, setFacilityModalVisible] = useState(false);
  const [facilityData, setFacilityData] = useState({ title: '', content: '', hours: '' });

  const [notificationModalVisible, setNotificationModalVisible] = useState(false);
  const [profileModalVisible, setProfileModalVisible] = useState(false);

  // ℹ️ Study Room සහ Cafeteria Pop-up ෆන්ක්ෂන් එක
  const showFacilityInfo = (type) => {
    if (type === 'study') {
      setFacilityData({
        title: 'Study Room',
        content: 'A quiet atmosphere tailored for self-study, group discussions, and exam preparations. Equipped with high-speed Wi-Fi and power outlets at every desk.',
        hours: 'Mon - Sun : 7:00 AM - 10:00 PM'
      });
    } else if (type === 'cafeteria') {
      setFacilityData({
        title: 'Main Cafeteria',
        content: 'Offers a wide variety of healthy meals, snacks, and beverages for students and staff. Features comfortable indoor and outdoor seating areas.',
        hours: 'Mon - Fri : 6:30 AM - 8:00 PM | Weekends : 7:00 AM - 6:00 PM'
      });
    }
    setFacilityModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* 🔝 HEADER ROW (Logo, Notification, Profile) */}
      <View style={styles.headerRow}>
        <Image 
          source={require('../assets/images/logo.png')} 
          style={styles.logo} 
          resizeMode="contain" 
        />
        <View style={styles.headerActions}>
          {/* 🔔 Notification Button */}
          <TouchableOpacity style={styles.actionIconButton} onPress={() => setNotificationModalVisible(true)}>
            <Feather name="bell" size={22} color="#1E293B" />
            <View style={styles.badgeDot} />
          </TouchableOpacity>
          
          {/* 👤 Profile Button */}
          <TouchableOpacity style={styles.profileButton} onPress={() => setProfileModalVisible(true)}>
            <Image 
              source={require('../assets/images/profile.png')} 
              style={styles.profilePic} 
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* 👋 WELCOME TITLE */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Campus Facilities</Text>
          <Text style={styles.subTitle}>Explore Campus Spaces</Text>
        </View>

        {/* 💜💗 STUDY ROOM & CAFETERIA BUTTONS */}
        <View style={styles.topButtonsGrid}>
          <TouchableOpacity 
            style={[styles.topCategoryBtn, { backgroundColor: '#C084FC' }]}
            onPress={() => showFacilityInfo('study')}
          >
            <Text style={styles.topCategoryBtnText}>Study Room</Text>
            <Feather name="book-open" size={16} color="#FFF" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.topCategoryBtn, { backgroundColor: '#F472B6' }]}
            onPress={() => showFacilityInfo('cafeteria')}
          >
            <Text style={styles.topCategoryBtnText}>Cafeteria</Text>
            <MaterialCommunityIcons name="silverware-fork-knife" size={16} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* 🏢 FACILITIES LIST */}
        <View style={styles.listContainer}>
          
          {/* Stadium */}
          <View style={styles.facilityCard}>
            <Image source={require('../assets/images/stadium.png')} style={styles.cardImg} resizeMode="cover" />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>Stadium</Text>
              <View style={styles.statusRow}><View style={[styles.statusDot, { backgroundColor: '#22C55E' }]} /><Text style={styles.statusText}>Open  •  Moderate</Text></View>
              <TouchableOpacity style={styles.detailsBtn} onPress={() => navigation.navigate('StadiumDetail')}>
                <Text style={styles.detailsBtnText}>View Details</Text>
                <Feather name="arrow-right" size={14} color="#1E293B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Gymnasium */}
          <View style={styles.facilityCard}>
            <Image source={require('../assets/images/gym.png')} style={styles.cardImg} resizeMode="cover" />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>Gymnasium</Text>
              <View style={styles.statusRow}><View style={[styles.statusDot, { backgroundColor: '#22C55E' }]} /><Text style={styles.statusText}>Open  •  Moderate</Text></View>
              <TouchableOpacity style={styles.detailsBtn} onPress={() => navigation.navigate('GymDetail')}>
                <Text style={styles.detailsBtnText}>View Details</Text>
                <Feather name="arrow-right" size={14} color="#1E293B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* University Library */}
          <View style={styles.facilityCard}>
            <Image source={require('../assets/images/library.png')} style={styles.cardImg} resizeMode="cover" />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>University Library</Text>
              <View style={styles.statusRow}><View style={[styles.statusDot, { backgroundColor: '#EF4444' }]} /><Text style={styles.statusText}>Busy  •  Very busy</Text></View>
              <TouchableOpacity style={styles.detailsBtn} onPress={() => navigation.navigate('LibraryDetail')}>
                <Text style={styles.detailsBtnText}>View Details</Text>
                <Feather name="arrow-right" size={14} color="#1E293B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Labs */}
          <View style={styles.facilityCard}>
            <Image source={require('../assets/images/labs.png')} style={styles.cardImg} resizeMode="cover" />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>Labs</Text>
              <View style={styles.statusRow}><View style={[styles.statusDot, { backgroundColor: '#22C55E' }]} /><Text style={styles.statusText}>Open  •  Moderate</Text></View>
              <TouchableOpacity style={styles.detailsBtn} onPress={() => navigation.navigate('LabsDetail')}>
                <Text style={styles.detailsBtnText}>View Details</Text>
                <Feather name="arrow-right" size={14} color="#1E293B" />
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* 🍿 1. STUDY ROOM / CAFETERIA POP-UP MODAL */}
      <Modal animationType="fade" transparent={true} visible={facilityModalVisible} onRequestClose={() => setFacilityModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{facilityData.title}</Text>
            <Text style={styles.modalHours}><Feather name="clock" size={12} /> {facilityData.hours}</Text>
            <Text style={styles.modalBody}>{facilityData.content}</Text>
            <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setFacilityModalVisible(false)}>
              <Text style={styles.modalCloseBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🍿 2. NOTIFICATION POP-UP MODAL */}
      <Modal animationType="fade" transparent={true} visible={notificationModalVisible} onRequestClose={() => setNotificationModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Feather name="bell" size={20} color="#EF4444" />
              <Text style={styles.modalTitle}>Notifications</Text>
            </View>
            <Text style={[styles.modalBody, { textAlign: 'center', marginVertical: 10, color: '#64748B' }]}>
              You have no new notifications at the moment.
            </Text>
            <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setNotificationModalVisible(false)}>
              <Text style={styles.modalCloseBtnText}>Dismiss</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🍿 3. PROFILE POP-UP MODAL */}
      <Modal animationType="fade" transparent={true} visible={profileModalVisible} onRequestClose={() => setProfileModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={[styles.modalTitle, { marginBottom: 15, textAlign: 'center' }]}>Student Profile</Text>
            
            <View style={styles.profileDetailRow}>
              <Text style={styles.profileLabel}>Role:</Text>
              <Text style={styles.profileValue}>Registered Student</Text>
            </View>
            <View style={styles.profileDetailRow}>
              <Text style={styles.profileLabel}>Status:</Text>
              <Text style={[styles.profileValue, { color: '#22C55E', fontWeight: '700' }]}>Active</Text>
            </View>
            <View style={styles.profileDetailRow}>
              <Text style={styles.profileLabel}>Earned Points:</Text>
              <Text style={[styles.profileValue, { color: '#F59E0B', fontWeight: '700' }]}>120 pts</Text>
            </View>
            <View style={[styles.profileDetailRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.profileLabel}>App Version:</Text>
              <Text style={styles.profileValue}>v1.0.2</Text>
            </View>

            <TouchableOpacity style={[styles.modalCloseBtn, { marginTop: 15 }]} onPress={() => setProfileModalVisible(false)}>
              <Text style={styles.modalCloseBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  logo: { width: 100, height: 40 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  actionIconButton: { position: 'relative', padding: 4 },
  badgeDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  profileButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center'
  },
  profilePic: { width: '100%', height: '100%' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 30 },
  titleSection: { marginTop: 15, marginBottom: 15 },
  mainTitle: { fontSize: 24, fontWeight: '800', color: '#0F172A' },
  subTitle: { fontSize: 13, color: '#64748B', fontWeight: '500', marginTop: 2 },
  topButtonsGrid: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  topCategoryBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4
  },
  topCategoryBtnText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  listContainer: { gap: 16 },
  facilityCard: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 20,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  cardImg: { width: 85, height: 85, borderRadius: 14, backgroundColor: '#CBD5E1' },
  cardInfo: { flex: 1, marginLeft: 16, justifyContent: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  statusText: { fontSize: 11, color: '#64748B', fontWeight: '600' },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 4
  },
  detailsBtnText: { fontSize: 11, fontWeight: '700', color: '#1E293B' },
  
  // 🍿 Modals Shared Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },
  modalContent: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5
  },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  modalHours: { fontSize: 12, color: '#4A90E2', fontWeight: '600', marginTop: 4, marginBottom: 12 },
  modalBody: { fontSize: 13, color: '#475569', lineHeight: 20, marginBottom: 20 },
  modalCloseBtn: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center'
  },
  modalCloseBtnText: { color: '#1E293B', fontWeight: '700', fontSize: 14 },

  // 👤 Profile Modal Styles
  profileDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9'
  },
  profileLabel: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  profileValue: { fontSize: 13, color: '#1E293B', fontWeight: '600' }
});