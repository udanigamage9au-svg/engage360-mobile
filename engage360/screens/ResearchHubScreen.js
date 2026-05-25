import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ResearchHubScreen() {
  const researchItems = [
    { title: 'Research Guidance', icon: require('../assets/images/research guidance.png') },
    { title: 'Ethical Clearance', icon: require('../assets/images/ethiical clearance.png') },
    { title: 'Research Council', icon: require('../assets/images/research council.png') },
    { title: 'Opportunities', icon: require('../assets/images/research opportunities.png') },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Research Hub</Text>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {researchItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.text}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF', 
    paddingTop: 60, 
    paddingHorizontal: 20 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  scrollContent: { 
    paddingBottom: 100 
  },
  card: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F8FAFC', 
    padding: 15, 
    borderRadius: 20, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  icon: { 
    width: 50, 
    height: 50, 
    marginRight: 15 
  },
  text: { 
    fontSize: 16, 
    fontWeight: '600',
    color: '#1E293B'
  }
});