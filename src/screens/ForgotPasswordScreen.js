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
import { AuthContext } from '../context/AuthContext';

export default function ForgotPasswordScreen({ navigation }) {
  const { resetPassword } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email);
      setIsEmailSent(true);
      Alert.alert(
        'Password Reset Email Sent',
        'Please check your email for instructions to reset your password.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
      );
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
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
              <View style={styles.iconContainer}>
                <Ionicons name="key" size={60} color="#FFD700" />
              </View>
              <Text style={styles.title}>Reset Password</Text>
              <Text style={styles.subtitle}>
                The Apostolic Faith Mission of Africa - Enter your email to receive reset instructions
              </Text>
            </View>
          </View>

          {/* Reset Form */}
          <View style={styles.formContainer}>
            {!isEmailSent ? (
              <>
                <View style={styles.inputContainer}>
                  <Ionicons name="mail" size={20} color="#FFD700" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email address"
                    placeholderTextColor="#FFA500"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoFocus
                  />
                </View>

                <TouchableOpacity 
                  style={[styles.resetButton, loading && styles.disabledButton]} 
                  onPress={handleResetPassword}
                  disabled={loading}
                >
                  <LinearGradient
                    colors={loading ? ['#CCCCCC', '#999999'] : ['#FFD700', '#FFA500']}
                    style={styles.buttonGradient}
                  >
                    {loading ? (
                      <ActivityIndicator size="small" color="#8B4513" />
                    ) : (
                      <>
                        <Ionicons name="send" size={20} color="#8B4513" style={styles.buttonIcon} />
                        <Text style={styles.resetButtonText}>SEND RESET LINK</Text>
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <View style={styles.successContainer}>
                <View style={styles.successIconContainer}>
                  <Ionicons name="checkmark-circle" size={80} color="#32CD32" />
                </View>
                <Text style={styles.successTitle}>Email Sent!</Text>
                <Text style={styles.successMessage}>
                  We've sent password reset instructions to your email address. Please check your inbox and follow the link to reset your password.
                </Text>
                
                <TouchableOpacity
                  style={styles.resendButton}
                  onPress={() => setIsEmailSent(false)}
                >
                  <Text style={styles.resendButtonText}>Didn't receive email? Resend</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Additional Help */}
            <View style={styles.helpContainer}>
              <Text style={styles.helpText}>
                Still having trouble? Contact our support team for assistance.
              </Text>
              <TouchableOpacity style={styles.contactButton}>
                <Ionicons name="headset" size={18} color="#FFD700" style={styles.contactIcon} />
                <Text style={styles.contactButtonText}>Contact Support</Text>
              </TouchableOpacity>
            </View>

            {/* Back to Login */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Remember your password? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Security Notice */}
          <View style={styles.securityNotice}>
            <Ionicons name="shield-checkmark" size={20} color="#FFD700" style={styles.securityIcon} />
            <Text style={styles.securityText}>
              Your security is our priority. The reset link will expire in 24 hours for your protection.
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
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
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
  iconContainer: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderRadius: 50,
    padding: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFD700',
    textAlign: 'center',
    lineHeight: 20,
    opacity: 0.9,
    paddingHorizontal: 10,
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginBottom: 25,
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
  resetButton: {
    borderRadius: 12,
    overflow: 'hidden',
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
  resetButtonText: {
    color: '#8B4513',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  successIconContainer: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginBottom: 15,
  },
  successMessage: {
    fontSize: 14,
    color: '#FFD700',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 25,
    opacity: 0.9,
  },
  resendButton: {
    padding: 10,
  },
  resendButtonText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  helpContainer: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.2)',
  },
  helpText: {
    color: '#F5F5DC',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 15,
    opacity: 0.8,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  contactIcon: {
    marginRight: 8,
  },
  contactButtonText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginText: {
    color: '#F5F5DC',
    fontSize: 14,
  },
  loginLink: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  securityNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  securityIcon: {
    marginRight: 10,
  },
  securityText: {
    flex: 1,
    color: '#FFD700',
    fontSize: 11,
    lineHeight: 16,
    opacity: 0.9,
  },
});
