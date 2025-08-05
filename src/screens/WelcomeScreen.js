import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/icon.png')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(128, 0, 32, 0.8)', 'rgba(139, 0, 0, 0.85)', 'rgba(128, 0, 32, 0.9)']}
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.headerSection}>
            <View style={styles.titleContainer}>
              <Ionicons name="cross" size={28} color="#FFFFFF" style={styles.logoIcon} />
              <View style={styles.titleTextContainer}>
                <Text style={styles.title}>THE APOSTOLIC FAITH MISSION</Text>
                <Text style={styles.subtitle}>OF AFRICA</Text>
              </View>
            </View>
            <Text style={styles.verse}>
              "Come unto me, all ye that labour and are heavy laden, and I will give you rest."
            </Text>
            <Text style={styles.reference}>- Matthew 11:28</Text>
          </View>

          <View style={styles.featuresSection}>
            <View style={styles.featureRow}>
              <View style={styles.featureItem}>
                <Ionicons name="play-circle" size={26} color="#FFFFFF" />
                <Text style={styles.featureText}>Live Services</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="book" size={26} color="#FFFFFF" />
                <Text style={styles.featureText}>E-Study</Text>
              </View>
            </View>
            <View style={styles.featureRow}>
              <View style={styles.featureItem}>
                <Ionicons name="chatbubbles" size={26} color="#FFFFFF" />
                <Text style={styles.featureText}>Chat Rooms</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="location" size={26} color="#FFFFFF" />
                <Text style={styles.featureText}>Branch Locator</Text>
              </View>
            </View>
          </View>

          <View style={styles.buttonSection}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate('Login')}
            >
              <LinearGradient
                colors={['#FFFFFF', '#F5F5F5']}
                style={styles.buttonGradient}
              >
                <Ionicons name="log-in" size={20} color="#800020" style={styles.buttonIcon} />
                <Text style={styles.primaryButtonText}>LOGIN</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate('SignUp')}
            >
              <Ionicons name="person-add" size={20} color="#FFFFFF" style={styles.buttonIcon} />
              <Text style={styles.secondaryButtonText}>SIGN UP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.guestButton}
              onPress={() => navigation.navigate('Dashboard')}
            >
              <Ionicons name="eye" size={18} color="#FFFFFF" style={styles.buttonIcon} />
              <Text style={styles.guestButtonText}>Continue as Guest</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.adminButton}
              onPress={() => navigation.navigate('AdminLogin')}
            >
              <Ionicons name="shield-checkmark" size={18} color="#800020" style={styles.buttonIcon} />
              <Text style={styles.adminButtonText}>Admin Access</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Spreading the Gospel Worldwide</Text>
            <View style={styles.socialIcons}>
              <Ionicons name="logo-facebook" size={25} color="#FFFFFF" style={styles.socialIcon} />
              <Ionicons name="logo-youtube" size={25} color="#FFFFFF" style={styles.socialIcon} />
              <Ionicons name="globe" size={25} color="#FFFFFF" style={styles.socialIcon} />
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoIcon: {
    marginRight: 15,
  },
  titleTextContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 2,
    letterSpacing: 1.5,
    textShadowColor: 'rgba(128, 0, 32, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    lineHeight: 24,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
    fontWeight: 'bold',
    textShadowColor: 'rgba(128, 0, 32, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    letterSpacing: 2,
  },
  verse: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 6,
    lineHeight: 20,
    paddingHorizontal: 10,
    textShadowColor: 'rgba(128, 0, 32, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  reference: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    textShadowColor: 'rgba(128, 0, 32, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  featuresSection: {
    marginBottom: 25,
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureText: {
    color: '#FFFFFF',
    fontSize: 11,
    marginTop: 6,
    textAlign: 'center',
    fontWeight: '500',
  },
  buttonSection: {
    marginBottom: 20,
  },
  primaryButton: {
    marginBottom: 12,
    borderRadius: 25,
    overflow: 'hidden',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 25,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginBottom: 12,
  },
  guestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(128, 0, 32, 0.3)',
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButtonText: {
    color: '#800020',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  guestButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  adminButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  adminButtonText: {
    color: '#800020',
    fontSize: 13,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  footer: {
    alignItems: 'center',
    marginTop: 15,
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 11,
    marginBottom: 12,
    opacity: 0.8,
  },
  socialIcons: {
    flexDirection: 'row',
  },
  socialIcon: {
    marginHorizontal: 8,
    opacity: 0.8,
  },
});
