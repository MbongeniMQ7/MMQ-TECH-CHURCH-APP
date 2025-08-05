import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// Import sub-screens
import HistoryScreen from './dashboard/HistoryScreen';
import EStudyScreen from './dashboard/EStudyScreen';
import MediaScreen from './dashboard/MediaScreen';
import ChatScreen from './dashboard/ChatScreen';
import BranchLocatorScreen from './dashboard/BranchLocatorScreen';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('home');

  const menuItems = [
    {
      id: 'history',
      title: 'History',
      subtitle: 'Church Heritage & Testimonies',
      icon: 'library',
      color: '#654321',
      gradient: ['#654321', '#A0522D'],
    },
    {
      id: 'estudy',
      title: 'E-Study',
      subtitle: 'Reading Materials & Magazine',
      icon: 'book',
      color: '#2E8B57',
      gradient: ['#2E8B57', '#3CB371'],
    },
    {
      id: 'media',
      title: 'Media',
      subtitle: 'Live Services & Sermons',
      icon: 'play-circle',
      color: '#4169E1',
      gradient: ['#4169E1', '#6495ED'],
    },
    {
      id: 'chat',
      title: 'Chat Rooms',
      subtitle: 'AFMA, Choir & Pastor Chat',
      icon: 'chatbubbles',
      color: '#FF6347',
      gradient: ['#FF6347', '#FF7F50'],
    },
    {
      id: 'locator',
      title: 'Branch Locator',
      subtitle: 'Find Churches Worldwide',
      icon: 'location',
      color: '#32CD32',
      gradient: ['#32CD32', '#90EE90'],
    },
  ];

  const renderHomeContent = () => (
    <ScrollView style={styles.content}>
      {/* Welcome Header */}
      <LinearGradient
        colors={['#654321', '#A0522D']}
        style={styles.welcomeHeader}
      >
        <View style={styles.welcomeContent}>
          <Ionicons name="church" size={40} color="#FFD700" />
          <Text style={styles.welcomeTitle}>Welcome to The Apostolic Faith Mission of Africa</Text>
          <Text style={styles.welcomeSubtitle}>Spreading the Gospel Worldwide</Text>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.quickGrid}>
          <TouchableOpacity 
            style={styles.quickItem}
            onPress={() => setActiveTab('media')}
          >
            <Ionicons name="play" size={30} color="#4169E1" />
            <Text style={styles.quickText}>Live Service</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickItem}
            onPress={() => setActiveTab('estudy')}
          >
            <Ionicons name="newspaper" size={30} color="#2E8B57" />
            <Text style={styles.quickText}>Today's Reading</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickItem}
            onPress={() => setActiveTab('chat')}
          >
            <Ionicons name="people" size={30} color="#FF6347" />
            <Text style={styles.quickText}>Join Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickItem}
            onPress={() => setActiveTab('locator')}
          >
            <Ionicons name="map" size={30} color="#32CD32" />
            <Text style={styles.quickText}>Find Branch</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Menu */}
      <View style={styles.mainMenu}>
        <Text style={styles.sectionTitle}>Explore</Text>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => setActiveTab(item.id)}
          >
            <LinearGradient
              colors={item.gradient}
              style={styles.menuGradient}
            >
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={32} color="#FFFFFF" />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Announcements */}
      <View style={styles.announcements}>
        <Text style={styles.sectionTitle}>Announcements</Text>
        <View style={styles.announcementCard}>
          <Ionicons name="megaphone" size={24} color="#FFD700" />
          <View style={styles.announcementText}>
            <Text style={styles.announcementTitle}>Upcoming Camp Meeting</Text>
            <Text style={styles.announcementContent}>
              Join us for our annual camp meeting. Register now for early bird pricing.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'history':
        return <HistoryScreen />;
      case 'estudy':
        return <EStudyScreen />;
      case 'media':
        return <MediaScreen />;
      case 'chat':
        return <ChatScreen />;
      case 'locator':
        return <BranchLocatorScreen />;
      default:
        return renderHomeContent();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate('Welcome')}
        >
          <Ionicons name="log-out" size={24} color="#FFD700" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>The Apostolic Faith Mission of Africa</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="notifications" size={24} color="#FFD700" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      {renderContent()}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'home' && styles.activeNavItem]}
          onPress={() => setActiveTab('home')}
        >
          <Ionicons 
            name="home" 
            size={24} 
            color={activeTab === 'home' ? '#FFD700' : '#654321'} 
          />
          <Text style={[styles.navText, activeTab === 'home' && styles.activeNavText]}>
            Home
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'history' && styles.activeNavItem]}
          onPress={() => setActiveTab('history')}
        >
          <Ionicons 
            name="library" 
            size={24} 
            color={activeTab === 'history' ? '#FFD700' : '#654321'} 
          />
          <Text style={[styles.navText, activeTab === 'history' && styles.activeNavText]}>
            History
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'estudy' && styles.activeNavItem]}
          onPress={() => setActiveTab('estudy')}
        >
          <Ionicons 
            name="book" 
            size={24} 
            color={activeTab === 'estudy' ? '#FFD700' : '#654321'} 
          />
          <Text style={[styles.navText, activeTab === 'estudy' && styles.activeNavText]}>
            E-Study
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'media' && styles.activeNavItem]}
          onPress={() => setActiveTab('media')}
        >
          <Ionicons 
            name="play-circle" 
            size={24} 
            color={activeTab === 'media' ? '#FFD700' : '#654321'} 
          />
          <Text style={[styles.navText, activeTab === 'media' && styles.activeNavText]}>
            Media
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'chat' && styles.activeNavItem]}
          onPress={() => setActiveTab('chat')}
        >
          <Ionicons 
            name="chatbubbles" 
            size={24} 
            color={activeTab === 'chat' ? '#FFD700' : '#654321'} 
          />
          <Text style={[styles.navText, activeTab === 'chat' && styles.activeNavText]}>
            Chat
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#654321',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F5F5DC',
    textAlign: 'center',
    flex: 1,
  },
  content: {
    flex: 1,
  },
  welcomeHeader: {
    padding: 30,
    alignItems: 'center',
  },
  welcomeContent: {
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginTop: 15,
    marginBottom: 5,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#FFD700',
    opacity: 0.9,
  },
  quickActions: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 15,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickItem: {
    width: (width - 60) / 2,
    backgroundcolor: '#F5F5DC',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  quickText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C2C2C',
    marginTop: 8,
    textAlign: 'center',
  },
  mainMenu: {
    padding: 20,
  },
  menuItem: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  menuGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  menuIcon: {
    marginRight: 15,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 12,
    color: '#F5F5DC',
    opacity: 0.8,
  },
  announcements: {
    padding: 20,
  },
  announcementCard: {
    backgroundcolor: '#F5F5DC',
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  announcementText: {
    flex: 1,
    marginLeft: 15,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 5,
  },
  announcementContent: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundcolor: '#F5F5DC',
    paddingVertical: 10,
    paddingHorizontal: 5,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 10,
  },
  activeNavItem: {
    backgroundColor: '#F5F5F0',
  },
  navText: {
    fontSize: 10,
    color: '#654321',
    marginTop: 4,
    fontWeight: '500',
  },
  activeNavText: {
    color: '#FFD700',
    fontWeight: 'bold',
  },
});
