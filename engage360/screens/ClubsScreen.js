import { Feather } from '@expo/vector-icons';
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

export default function ClubsScreen({ navigation }) {
  const [clubModalVisible, setClubModalVisible] = useState(false);
  const [selectedClub, setSelectedClub] = useState({ title: '', description: '' });
  
  const handleViewClub = (clubType) => {
    if (clubType === 'tech') {
      setSelectedClub({
        title: 'Tech Innovators Club',
        description: 'Discuss Latest tech trends & innovations'
      });
    } else if (clubType === 'coding') {
      setSelectedClub({
        title: 'Coding & Developers Club',
        description: 'Learn coding skills and work on projects'
      });
    }
    setClubModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 🔝 HEADER */}
      <View style={styles.headerRow}>
        <Image source={require('../assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
        <View style={styles.headerActions}>
          <Feather name="bell" size={22} color="#1E293B" />
          <Image source={require('../assets/images/profile.png')} style={styles.profilePic} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>My Clubs</Text>

        <View style={styles.clubsGrid}>
          {/* Card 1: Tech Innovators Club */}
          <View style={styles.clubCard}>
            <Image source={require('../assets/images/tec innovators.png')} style={styles.cardImg} />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>Tech Innovators Club</Text>
              <TouchableOpacity style={styles.viewClubBtn} onPress={() => handleViewClub('tech')}>
                <Text style={styles.viewClubBtnText}>View Club</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Card 2: Coding & Developers Club */}
          <View style={styles.clubCard}>
            <Image source={require('../assets/images/code.png')} style={styles.cardImg} />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>Coding & Developers Club</Text>
              <TouchableOpacity style={styles.viewClubBtn} onPress={() => handleViewClub('coding')}>
                <Text style={styles.viewClubBtnText}>View Club</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 🍿 MODALS */}
      <Modal transparent={true} visible={clubModalVisible} animationType="fade" onRequestClose={() => setClubModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.popupMainTitle}>{selectedClub.title}</Text>
            <Text style={styles.descText}>{selectedClub.description}</Text>
            <TouchableOpacity style={styles.rsvpBtn} onPress={() => setClubModalVisible(false)}>
              <Text style={styles.rsvpBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
  logo: { width: 100, height: 40 },
  headerActions: { flexDirection: 'row', gap: 15, alignItems: 'center' },
  profilePic: { width: 36, height: 36, borderRadius: 18 },
  scrollContent: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '800', marginBottom: 15 },
  clubsGrid: { flexDirection: 'row', gap: 16 },
  clubCard: { width: 170, backgroundColor: '#E2E8F0', borderRadius: 12, paddingBottom: 10 },
  cardImg: { width: '100%', height: 110, borderRadius: 12 },
  cardBody: { padding: 10 },
  cardTitle: { fontSize: 13, fontWeight: '700', marginBottom: 10 },
  viewClubBtn: { backgroundColor: '#EAB308', padding: 5, borderRadius: 4, alignItems: 'center' },
  viewClubBtnText: { fontSize: 10, fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: 300, backgroundColor: '#FFF', padding: 20, borderRadius: 10 },
  popupMainTitle: { fontSize: 16, fontWeight: '700', marginBottom: 10 },
  descText: { fontSize: 12, marginBottom: 20 },
  rsvpBtn: { backgroundColor: '#2563EB', padding: 10, alignItems: 'center', borderRadius: 6 },
  rsvpBtnText: { color: '#FFF', fontWeight: '700' }
});