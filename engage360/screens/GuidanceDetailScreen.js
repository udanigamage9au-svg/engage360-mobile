import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet, // 👈 මම ස්ටයිල්ස් ටික පල්ලෙහායින් ලස්සනට ඇතුළත් කළා
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function GuidanceDetailScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* 🔙 BACK TO FACILITIES */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()} // 👈 goBack() එකට අප්ඩේට් කළා!
        >
          <Feather name="arrow-left" size={18} color="#002C5F" />
          <Text style={styles.backButtonText}>Back to Facilities</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.cardContainer}>
          
          {/* 🖼️ MAIN IMAGE */}
          <Image 
            source={require('../assets/images/student guidance center.png')} 
            style={styles.mainImage} 
            resizeMode="cover" 
          />

          {/* 📋 DETAILS INNER BLOCK */}
          <View style={styles.infoBlock}>
            
            {/* Title & Status Tag (Busy/Open තත්ත්වය) */}
            <View style={styles.titleRow}>
              <Text style={styles.mainTitle}>Guidance Center</Text>
              <View style={[styles.statusTag, styles.tagBusy]}>
                <Text style={styles.tagText}>Busy</Text>
              </View>
            </View>

            {/* Operating Hours & Info */}
            <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Opening Hours</Text>
                    <Text style={styles.infoValue}>Mon - Fri : 9:00 AM - 5:00 PM</Text>
                    <Text style={styles.infoValue}>Weekends : Closed</Text>
                </View>
                
                <View style={[styles.infoItem, {marginTop: 12}]}>
                    <Text style={styles.infoLabel}>Crowd Level</Text>
                    <Text style={styles.infoValue}>Status : Very Busy</Text>
                    <Text style={styles.infoValue}>Live Occupancy : High</Text>
                </View>
            </View>

            {/* 🔘 ACTION BUTTONS ROW */}
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.navigateBtn}>
                <Feather name="navigation" size={14} color="#FFF" style={{ marginRight: 6 }} />
                <Text style={styles.navigateBtnText}>Navigate</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkInBtn}>
                <MaterialCommunityIcons name="shield-check-outline" size={16} color="#1E3A8A" style={{ marginRight: 6 }} />
                <Text style={styles.checkInBtnText}>Check In (+10pts)</Text>
              </TouchableOpacity>
            </View>

            {/* About Section */}
            <View style={styles.aboutSection}>
                <Text style={styles.aboutTitle}>About the Guidance Center</Text>
                <Text style={styles.aboutText}>
                    The center provides students with academic advice, personal counseling, and wellbeing support. Our professional counselors are here to help you navigate your university life successfully.
                </Text>
            </View>

          </View>
        </View>
        
        {/* Copyright Text */}
        <Text style={styles.footerText}>© 2026 Engage360, All rights reserved</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// 🎨 ඇප් එක Crash නොවී ලස්සනට පේන්න මම එකතු කරපු StyleSheet එක
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { 
    paddingHorizontal: 24, 
    paddingVertical: 15, 
    backgroundColor: '#FFF'
  },
  backButton: { 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start'
  },
  backButtonText: { 
    fontSize: 13, 
    fontWeight: '700', 
    color: '#002C5F', 
    marginLeft: 6 
  },
  scrollContent: { 
    paddingHorizontal: 24, 
    paddingBottom: 40,
    alignItems: 'center'
  },
  cardContainer: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: '#EFF6FF', 
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10
  },
  mainImage: {
    width: '100%',
    height: 190,
    backgroundColor: '#E2E8F0'
  },
  infoBlock: {
    padding: 22
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000000'
  },
  statusTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagBusy: { backgroundColor: '#FEE2E2' },
  tagText: { fontSize: 12, fontWeight: '700', color: '#EF4444' },
  
  infoGrid: {
    marginBottom: 20
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4
  },
  infoValue: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    lineHeight: 18
  },

  buttonRow: {
    flexDirection: 'column',
    gap: 10,
    marginBottom: 20
  },
  navigateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A90E2', 
    width: '100%',
    paddingVertical: 14,
    borderRadius: 14
  },
  navigateBtnText: { color: '#FFF', fontSize: 14, fontWeight: '700' },
  checkInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFB84D', 
    width: '100%',
    paddingVertical: 14,
    borderRadius: 14
  },
  checkInBtnText: { color: '#855E00', fontSize: 14, fontWeight: '700' },

  aboutSection: {
    marginTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
    paddingTop: 15
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#000',
    marginBottom: 6
  },
  aboutText: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18
  },
  footerText: {
    marginTop: 25,
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center'
  }
});