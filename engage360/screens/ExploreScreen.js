import React, { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ExploreScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', desc: '' });

  const showDetails = (title, desc) => {
    setModalContent({ title, desc });
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Campus</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Premium Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Premium Study Spaces</Text>
          <TouchableOpacity style={styles.reserveBtn}>
            <Text style={styles.reserveBtnText}>Reserve a Spot Now</Text>
          </TouchableOpacity>
        </View>

        {/* Events & Fitness - Grid */}
        <View style={styles.grid}>
          <TouchableOpacity style={styles.card} onPress={() => showDetails('University Events', 'Join workshops and fests coming up next week!')}>
            <Image source={require('../assets/images/events.png')} style={styles.cardImg} resizeMode="cover" />
            <Text style={styles.cardTitle}>University Events</Text>
            <Text style={styles.btnText}>View Events</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={() => showDetails('Fitness Center', 'Open daily from 6 AM to 9 PM. Modern equipment available.')}>
            <Image source={require('../assets/images/fitness center.png')} style={styles.cardImg} resizeMode="cover" />
            <Text style={styles.cardTitle}>Fitness Center</Text>
            <Text style={styles.btnText}>View Gym</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Pop-up Details */}
      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{modalContent.title}</Text>
            <Text style={styles.modalDesc}>{modalContent.desc}</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
              <Text style={{color: '#fff', fontWeight: 'bold'}}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 60 },
  header: { paddingHorizontal: 20, marginBottom: 15 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E293B' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  banner: { backgroundColor: '#1E3A8A', padding: 25, borderRadius: 20, marginBottom: 20 },
  bannerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  reserveBtn: { marginTop: 15, backgroundColor: '#FBBF24', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 12, alignSelf: 'flex-start' },
  reserveBtnText: { fontWeight: 'bold', color: '#000' },
  grid: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap' },
  card: { width: '47%', backgroundColor: '#F8FAFC', borderRadius: 20, padding: 12, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#F1F5F9' },
  cardImg: { width: '100%', height: 110, borderRadius: 15 },
  cardTitle: { marginTop: 12, fontWeight: 'bold', fontSize: 14, textAlign: 'center' },
  btnText: { color: '#3B82F6', marginTop: 5, fontWeight: '700', fontSize: 13 },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', padding: 20 },
  modalBox: { width: '90%', backgroundColor: '#fff', padding: 25, borderRadius: 25, alignItems: 'center' },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  modalDesc: { fontSize: 16, color: '#475569', textAlign: 'center', marginBottom: 20 },
  closeBtn: { backgroundColor: '#3B82F6', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 20 }
});