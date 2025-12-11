import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// ========================
// MODULE 1: UI COMPONENTS
// ========================

/**
 * TaskItem Component
 * Displays a task title with a checkbox
 * @param {string} title - The task title to display
 * @param {boolean} completed - Whether the task is completed
 * @param {function} onToggle - Callback when checkbox is pressed
 */
const TaskItem = ({ title, completed, onToggle }) => {
  return (
    <View style={styles.taskItem}>
      <TouchableOpacity
        style={[styles.checkbox, completed && styles.checkboxCompleted]}
        onPress={onToggle}
      >
        {completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>
      <Text style={[styles.taskTitle, completed && styles.taskTitleCompleted]}>
        {title}
      </Text>
    </View>
  );
};

/**
 * TaskCard Component
 * Displays a card with title, description, and "See Details" button
 * @param {object} task - Task object containing id, title, and description
 * @param {function} onPress - Callback when "See Details" is pressed
 */
const TaskCard = ({ task, onPress }) => {
  return (
    <View style={styles.taskCard}>
      <Text style={styles.cardTitle}>{task.title}</Text>
      <Text style={styles.cardDescription}>{task.description}</Text>
      <TouchableOpacity style={styles.detailsButton} onPress={onPress}>
        <Text style={styles.detailsButtonText}>See Details</Text>
      </TouchableOpacity>
    </View>
  );
};

/**
 * UserProfile Component
 * Displays a placeholder avatar image and username
 * @param {string} username - The username to display
 * @param {number} userId - The user ID
 */
const UserProfile = ({ username, userId }) => {
  return (
    <View style={styles.profileContainer}>
      {/* Placeholder avatar - using a simple colored circle with initials */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {username ? username.charAt(0).toUpperCase() : 'U'}
        </Text>
      </View>
      <Text style={styles.username}>{username}</Text>
      <Text style={styles.userId}>User ID: {userId}</Text>
    </View>
  );
};

// ===============================
// MODULE 2: AUTHENTICATION SCREENS
// ===============================

/**
 * LoginScreen (Public Zone)
 * Simple email/password form that simulates login
 * On success, navigates to MainApp and passes user object via route params
 */
const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Simple login handler - simulates authentication
  const handleLogin = () => {
    // Basic validation
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    // Simulate successful login
    // In a real app, you would validate credentials with a backend
    const fakeUser = {
      userId: 2547,
      role: 'Student',
      username: email.split('@')[0], // Use email prefix as username
      email: email,
    };

    // Navigate to MainApp and pass the user object via route params
    // This is the BEGINNER way of passing data without Context/Redux
    navigation.replace('MainApp', { user: fakeUser });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>TaskMaster Pro</Text>
      <Text style={styles.subtitle}>Login to your account</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Connect</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
};

// ===========================
// MODULE 3: MAIN APP SCREENS
// ===========================

/**
 * TasksScreen
 * Displays a list of tasks using TaskCard component
 * Each card navigates to TaskDetailsScreen and passes taskId via route params
 */
const TasksScreen = ({ navigation }) => {
  // Sample tasks data (in a real app, this would come from an API or database)
  const [tasks] = useState([
    {
      id: 78,
      title: 'Database Project Submission',
      description: 'Design and implement SQL schema for e-commerce system',
      details: 'Create normalized database with at least 6 tables, write queries, and prepare documentation.',
      status: 'In Progress',
    },
    {
      id: 92,
      title: 'Weekly Lab Report',
      description: 'Write analysis for physics experiment',
      details: 'Document observations, calculations, and conclusions from velocity experiment.',
      status: 'Completed',
    },
    {
      id: 103,
      title: 'Group Meeting - Software Engineering',
      description: 'Discuss sprint planning and task distribution',
      details: 'Meet with team to finalize requirements for iteration 2 of the project.',
      status: 'Upcoming',
    },
    {
      id: 115,
      title: 'Practice Coding Problems',
      description: 'Solve algorithm challenges on LeetCode',
      details: 'Complete 5 medium-level problems focusing on trees and graphs.',
      status: 'Not Started',
    },
    {
      id: 126,
      title: 'Review Networking Concepts',
      description: 'Prepare for midterm covering OSI model',
      details: 'Study protocols, TCP/IP stack, and routing fundamentals for upcoming exam.',
      status: 'In Progress',
    },
  ]);

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>My Tasks</Text>

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onPress={() => {
            // IMPORTANT: Here we pass the taskId via route params
            // The TaskDetailsScreen will receive this parameter
            navigation.navigate('TaskDetails', { taskId: task.id, task: task });
          }}
        />
      ))}
    </ScrollView>
  );
};

/**
 * TaskDetailsScreen
 * Receives taskId via route params and displays task details
 * This demonstrates how to RETRIEVE parameters passed through navigation
 */
const TaskDetailsScreen = ({ route }) => {
  // IMPORTANT: Retrieve parameters passed from TasksScreen
  // route.params contains the data passed via navigation.navigate()
  const { taskId, task } = route.params;

  const [completed, setCompleted] = useState(false);

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Task Details</Text>

      {/* Display the taskId that was passed as a parameter */}
      <Text style={styles.infoText}>Task ID: {taskId}</Text>

      <View style={styles.detailsCard}>
        <Text style={styles.detailsTitle}>{task.title}</Text>
        <Text style={styles.detailsDescription}>{task.description}</Text>

        <View style={styles.detailsSection}>
          <Text style={styles.detailsLabel}>Full Details:</Text>
          <Text style={styles.detailsText}>{task.details}</Text>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.detailsLabel}>Status:</Text>
          <Text style={styles.statusText}>{task.status}</Text>
        </View>

        {/* Using TaskItem component */}
        <TaskItem
          title="Mark as completed"
          completed={completed}
          onToggle={() => setCompleted(!completed)}
        />
      </View>
    </ScrollView>
  );
};

/**
 * ProfileScreen
 * Receives userId via route params from the login flow
 * This demonstrates PERSISTENT data passing through navigation layers
 */
const ProfileScreen = ({ route }) => {
  // IMPORTANT: Retrieve the user object passed from LoginScreen
  // This was passed through: LoginScreen -> MainApp -> TabNavigator -> ProfileScreen
  const { user } = route.params || {};

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>My Profile</Text>

      {/* Display user information using UserProfile component */}
      <UserProfile
        username={user?.username || 'Guest'}
        userId={user?.userId || 0}
      />

      <View style={styles.profileInfoCard}>
        <Text style={styles.profileLabel}>Email:</Text>
        <Text style={styles.profileValue}>{user?.email || 'N/A'}</Text>

        <Text style={styles.profileLabel}>Role:</Text>
        <Text style={styles.profileValue}>{user?.role || 'N/A'}</Text>

        <Text style={styles.profileLabel}>User ID:</Text>
        <Text style={styles.profileValue}>{user?.userId || 'N/A'}</Text>
      </View>
    </ScrollView>
  );
};

// ================================
// MODULE 3: NAVIGATION STRUCTURE
// ================================

// Create navigators
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * TasksStackNavigator
 * A Stack Navigator for the Tasks tab
 * Contains: TasksScreen and TaskDetailsScreen
 */
const TasksStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#00796b' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen
        name="TasksList"
        component={TasksScreen}
        options={{ title: 'Tasks' }}
      />
      <Stack.Screen
        name="TaskDetails"
        component={TaskDetailsScreen}
        options={{ title: 'Task Details' }}
      />
    </Stack.Navigator>
  );
};

/**
 * MainAppNavigator (Private Zone)
 * Bottom Tab Navigator with two tabs: Tasks and Profile
 * This is only accessible after successful login
 */
const MainAppNavigator = ({ route }) => {
  // IMPORTANT: Get the user object passed from LoginScreen
  const { user } = route.params || {};

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#00796b',
        tabBarInactiveTintColor: '#9e9e9e',
        headerShown: false,
      }}
    >
      {/* Tab 1: Tasks (Stack Navigator) */}
      <Tab.Screen
        name="TasksTab"
        component={TasksStackNavigator}
        options={{ title: 'Tasks' }}
      />

      {/* Tab 2: Profile - Pass the user data to ProfileScreen */}
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
        initialParams={{ user }} // IMPORTANT: Pass user data to Profile
      />
    </Tab.Navigator>
  );
};

/**
 * Main App Component
 * Root navigation with two zones:
 * - Public Zone: LoginScreen
 * - Private Zone: MainApp (after successful login)
 */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Public Zone - Login Screen */}
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Private Zone - Main App (after login) */}
        <Stack.Screen name="MainApp" component={MainAppNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ========================
// STYLES
// ========================

const styles = StyleSheet.create({
  // General
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#004d40',
    marginBottom: 20,
    letterSpacing: 0.5,
  },

  // Login Screen
  appTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#00796b',
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  loginButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#00796b',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // TaskCard Component
  taskCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#00796b',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  detailsButton: {
    backgroundColor: '#00796b',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  detailsButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  // TaskItem Component
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginTop: 15,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#00796b',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#00796b',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  taskTitle: {
    fontSize: 16,
    color: '#333',
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },

  // UserProfile Component
  profileContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#00796b',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#004d40',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  userId: {
    fontSize: 14,
    color: '#666',
  },

  // Task Details Screen
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  detailsDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  detailsSection: {
    marginBottom: 15,
  },
  detailsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00796b',
    marginBottom: 5,
  },
  detailsText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00796b',
  },

  // Profile Screen
  profileInfoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00796b',
    marginTop: 10,
  },
  profileValue: {
    fontSize: 16,
    color: '#333',
    marginTop: 5,
    marginBottom: 10,
  },
});
