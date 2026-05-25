import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// ස්ක්‍රීන්ස් ටික Import කරන්න
import AdminDashboard from './screens/AdminDashboard';
import AdminLoginScreen from './src/screens/AdminLoginScreen';
import ClubsScreen from './src/screens/ClubsScreen';
import LoginScreen from './src/screens/LoginScreen';
import ResearchHubScreen from './src/screens/ResearchHubScreen';
import StudentDashboard from './src/screens/StudentDashboard';
import StudentLoginScreen from './src/screens/StudentLoginScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// ලොග් වුණාට පස්සේ පේන Tab Navigation එක
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 0,
          height: 60,
          paddingBottom: 5,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Clubs') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'ResearchHub') {
            iconName = focused ? 'flask' : 'flask-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={StudentDashboard} />
      <Tab.Screen name="Clubs" component={ClubsScreen} />
      <Tab.Screen name="ResearchHub" component={ResearchHubScreen} />
    </Tab.Navigator>
  );
}

// ප්‍රධාන Stack Navigator එක
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Welcome" 
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="StudentLogin" component={StudentLoginScreen} />
        <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
        {/* AdminDashboard එක මෙතන Register කර ඇත */}
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}