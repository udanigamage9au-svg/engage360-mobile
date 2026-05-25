import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

// 🏠 Base Screens Import
import AdminLoginScreen from '../screens/AdminLoginScreen';
import ClubsScreen from '../screens/ClubsScreen';
import ExploreScreen from '../screens/ExploreScreen';
import FacilitiesScreen from '../screens/FacilitiesScreen';
import LoginScreen from '../screens/LoginScreen';
import StudentDashboard from '../screens/StudentDashboard';
import StudentLoginScreen from '../screens/StudentLoginScreen';
import WelcomeScreen from '../screens/WelcomeScreen';

// 🏢 Facilities Detail Screens Import
import GuidanceDetailScreen from '../screens/GuidanceDetailScreen';
import GymDetailScreen from '../screens/GymDetailScreen';
import LabsDetailScreen from '../screens/LabsDetailScreen';
import LibraryDetailScreen from '../screens/LibraryDetailScreen';
import MediaUnitDetailScreen from '../screens/MediaUnitDetailScreen';
import StadiumDetailScreen from '../screens/StadiumDetailScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 🧭 Custom Bottom Tab Navigator Setup
function StudentTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 80,
          backgroundColor: '#F8FAFC',
          borderTopWidth: 1,
          borderTopColor: '#E2E8F0',
          paddingBottom: 15,
          paddingTop: 10,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 15,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.05,
          shadowRadius: 6,
        },
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#1565C0',
        tabBarInactiveTintColor: '#64748B',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700', marginTop: 6 },
      }}
    >
      {/* 🏠 HOME TAB */}
      <Tab.Screen 
        name="Home" 
        component={StudentDashboard} 
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTabBg]}>
              <Image 
                source={require('../assets/images/home.png')} 
                style={[styles.tabIcon, focused ? styles.iconActive : styles.iconInactive]} 
              />
            </View>
          )
        }}
      />

      {/* 🔍 EXPLORE TAB */}
      <Tab.Screen 
        name="Explore" 
        component={ExploreScreen} 
        options={{
          tabBarLabel: 'Explore',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTabBg]}>
              <Image 
                source={require('../assets/images/explore.png')} 
                style={[styles.tabIcon, focused ? styles.iconActive : styles.iconInactive]} 
              />
            </View>
          )
        }}
      />

      {/* 🏢 FACILITIES TAB */}
      <Tab.Screen 
        name="Facilities" 
        component={FacilitiesScreen} 
        options={{
          tabBarLabel: 'Facilities',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTabBg]}>
              <Image 
                source={require('../assets/images/facilities.png')} 
                style={[styles.tabIcon, focused ? styles.iconActive : styles.iconInactive]} 
              />
            </View>
          )
        }}
      />

      {/* 🎬 CLUBS TAB */}
      <Tab.Screen 
        name="Clubs" 
        component={ClubsScreen} 
        options={{
          tabBarLabel: 'Clubs',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTabBg]}>
              <Image 
                source={require('../assets/images/clubs.png')} 
                style={[styles.tabIcon, focused ? styles.iconActive : styles.iconInactive]} 
              />
            </View>
          )
        }}
      />
    </Tab.Navigator>
  );
}

// 🚀 Main Navigator Stack
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 🔐 Auth Screens */}
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="StudentLogin" component={StudentLoginScreen} /> 
      <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
      
      {/* 📲 Main App Tabs */}
      <Stack.Screen name="StudentDashboard" component={StudentTabNavigator} />

      {/* 🏢 Facilities Navigation Routes */}
      <Stack.Screen name="LibraryDetail" component={LibraryDetailScreen} />
      <Stack.Screen name="StadiumDetail" component={StadiumDetailScreen} />
      <Stack.Screen name="GymDetail" component={GymDetailScreen} />
      <Stack.Screen name="LabsDetail" component={LabsDetailScreen} />
      <Stack.Screen name="GuidanceDetail" component={GuidanceDetailScreen} />
      <Stack.Screen name="MediaUnitDetail" component={MediaUnitDetailScreen} />
    </Stack.Navigator>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  tabIconContainer: { 
    width: 48, 
    height: 40, 
    borderRadius: 14, 
    justifyContent: 'center', 
    alignItems: 'center',
    marginTop: 4
  },
  activeTabBg: { 
    backgroundColor: '#E0F2FE',
  },
  tabIcon: { 
    width: 24, 
    height: 24, 
    resizeMode: 'contain' 
  },
  iconActive: {
    tintColor: '#1565C0' 
  },
  iconInactive: {
    tintColor: '#64748B' 
  }
});