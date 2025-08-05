import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';

export default function AdminLoginScreen({ navigation }) {
  const { adminSignIn, createAdminAccount } = useContext(AuthContext);
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // Basic validation
    if (!credentials.username.trim() || !credentials.password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!credentials.username.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const result = await adminSignIn(credentials.username, credentials.password);
      if (result.success) {
        // Navigate directly to AdminDashboard
        navigation.replace('AdminDashboard');
      }
    } catch (error) {
      // If admin account doesn't exist, try to create it
      if (error.message.includes('Admin account not found') && credentials.username === 'admin@afmchurch.org') {
        try {
          await createAdminAccount();
          Alert.alert('Setup Complete', 'Admin account created. Please try logging in again.');
        } catch (createError) {
          Alert.alert('Setup Error', 'Failed to create admin account: ' + createError.message);
        }
      } else {
        Alert.alert('Admin Login Error', error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const updateCredentials = (field, value) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
  };

  return (
    <LinearGradient
      colors={['rgba(139, 69, 19, 0.95)', 'rgba(101, 67, 33, 0.98)', 'rgba(75, 43, 43, 1)']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#FFD700" />
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <View style={styles.adminIcon}>
                <Ionicons name="shield-checkmark" size={60} color="#FFD700" />
              </View>
              <Text style={styles.title}>Admin Access</Text>
              <Text style={styles.subtitle}>
                The Apostolic Faith Mission of Africa - Administrative Portal
              </Text>
            </View>
          </View>

          {/* Security Notice */}
          <View style={styles.securityNotice}>
            <Ionicons name="warning" size={20} color="#FF6B35" />
            <Text style={styles.securityText}>
              This area is restricted to authorized administrators only. 
              All access attempts are logged and monitored.
            </Text>
          </View>

          {/* Login Form */}
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Ionicons name="person" size={20} color="#FFD700" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Admin Username"
                placeholderTextColor="#888888"
                value={credentials.username}
                onChangeText={(text) => updateCredentials('username', text)}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed" size={20} color="#FFD700" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#888888"
                value={credentials.password}
                onChangeText={(text) => updateCredentials('password', text)}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#FFD700"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={[styles.loginButton, loading && styles.disabledButton]} 
              onPress={handleLogin}
              disabled={loading}
            >
              <LinearGradient
                colors={loading ? ['#CCCCCC', '#999999'] : ['#FFD700', '#FFA500']}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#2C2C2C" />
                ) : (
                  <>
                    <Ionicons name="shield-checkmark" size={20} color="#2C2C2C" style={styles.buttonIcon} />
                    <Text style={styles.loginButtonText}>ACCESS ADMIN PANEL</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Help Section */}
            <View style={styles.helpSection}>
              <Text style={styles.helpTitle}>Need Admin Access?</Text>
              <Text style={styles.helpText}>
                Contact the IT administrator or head office for admin credentials.
              </Text>
              <TouchableOpacity style={styles.contactButton}>
                <Ionicons name="call" size={16} color="#FFD700" />
                <Text style={styles.contactText}>Contact IT Support</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              MMQ Church Admin Panel v2.0
            </Text>
            <Text style={styles.footerSubtext}>
              Secure • Monitored • Protected
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 10,
    padding: 10,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  adminIcon: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderRadius: 50,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFD700',
    textAlign: 'center',
    opacity: 0.9,
  },
  securityNotice: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 53, 0.3)',
  },
  securityText: {
    flex: 1,
    color: '#FF6B35',
    fontSize: 12,
    lineHeight: 16,
    marginLeft: 10,
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#F5F5DC',
    fontSize: 16,
    paddingVertical: 15,
  },
  eyeIcon: {
    padding: 5,
  },
  loginButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 20,
    marginBottom: 30,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  buttonIcon: {
    marginRight: 8,
  },
  loginButtonText: {
    color: '#2C2C2C',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  helpSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginBottom: 8,
  },
  helpText: {
    fontSize: 12,
    color: '#CCCCCC',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 15,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  contactText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: 30,
  },
  footerText: {
    color: '#F5F5DC',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  footerSubtext: {
    color: '#888888',
    fontSize: 10,
    opacity: 0.8,
  },
});
