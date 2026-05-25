import React from 'react';
import {
    Dimensions,
    Image,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  return (
    <ImageBackground 
      source={require('../assets/images/background.png')} 
      style={styles.backgroundImageContainer}
      resizeMode="cover"
    >
      {/* 📜 මුළු පේජ් එකම උඩ පහළ යන්න පුළුවන් වෙන්න ScrollView එකක් දැම්මා */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.innerContainer}>
          
          {/* 1. Engage360 Logo 🖼️ */}
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* 2. Main Heading 🎯 */}
          <Text style={styles.mainTitle}>Your Campus</Text>
          <Text style={styles.subTitle}>wrapped Around You</Text>

          {/* 3. Description Text 📝 */}
          <Text style={styles.description}>
            Student Life, Events, Rewards, Transport, And Campus Support in one Place
          </Text>

          {/* 4. Center Illustration / Circle Graphic ⭕ */}
          <View style={styles.graphicContainer}>
            <View style={styles.outerCircle}>
              <View style={styles.innerCircle}>
                <Text style={styles.circleText}>Events</Text>
              </View>
            </View>
          </View>

          {/* 5. 🚀 Get Started Button (දැන් හැංගෙන්නේ නැතුව ලස්සනට පේනවා) */}
          <TouchableOpacity 
            style={styles.button}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Login')} // Login පේජ් එකට navigate වීම
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImageContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  innerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 40,
    minHeight: height > 700 ? height : 700, // වෙබ් එකේදී බටන් එක කැපෙන්නේ නැති වෙන්න අවම උසක් දුන්නා
  },
  logo: {
    width: 140,
    height: 45,
    marginTop: 20,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginTop: 30,
  },
  subTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 15,
    lineHeight: 20,
  },
  graphicContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 40,
  },
  outerCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
  },
  innerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  circleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  button: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#1565C0', // ලස්සන නිල් පාට බටන් එකක් 🔵
    paddingVertical: 16,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});