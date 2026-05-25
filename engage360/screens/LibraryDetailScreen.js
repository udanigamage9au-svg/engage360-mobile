import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function LibraryDetailScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* 🔙 BACK TO FACILITIES BUTTON ROW */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()} // 👈 මෙන්න මෙතන goBack() එකට හැදුවා, දැන් සුපිරියටම වැඩ!
        >
          <Feather name="arrow-left" size={18} color="#002C5F" />
          <Text style={styles.backButtonText}>Back to Facilities</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.cardContainer}>
          
          {/* 🖼️ MAIN IMAGE */}
          <Image 
            source={require('../assets/images/library.png')} 
            style={styles.mainImage} 
            resizeMode="cover" 
          />

          {/* 📋 DETAILS INNER BLOCK */}
          <View style={styles.infoBlock}> {/* 👈 <div> එක වෙනුවට නිවැරදි React Native <View> එක දැම්මා */}
            
            {/* Title & Status Tag (Busy - Red) */}
            <View style={styles.titleRow}>
              <Text style={styles.mainTitle}>Library</Text>
              <View style={[styles.statusTag, styles.tagBusy]}>
                <Text style={styles.tagText}>Busy</Text>
              </View>
            </View>

            {/* Operating Hours & Info */}
            <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Working Hours</Text>
                    <Text style={styles.infoValue}>Mon - Fri : 6:00 AM - 11:00 PM</Text>
                    <Text style={styles.infoValue}>Weekends : 8:00 AM - 1:00 PM</Text>
                </View>
                
                <View style={[styles.infoItem, {marginTop: 12}]}>
                    <Text style={styles.infoLabel}>Facilities & Services</Text>
                    <Text style={styles.infoValue}>Computer Labs</Text>
                    <Text style={styles.infoValue}>IT Support Helpdesk</Text>
                    <Text style={styles.infoValue}>Research Areas</Text>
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
                <Text style={styles.aboutTitle}>About the Library</Text>
                <Text style={styles.aboutText}>
                    The university library provides a wide range of academic resources and study facilities to support student learning and research.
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
    elevation: 3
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
    fontSize: 22,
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