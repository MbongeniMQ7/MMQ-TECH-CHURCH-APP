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

// Import admin sub-screens
import UserManagementScreen from './UserManagementScreen';
import ContentManagementScreen from './ContentManagementScreen';
import ChatModerationScreen from './ChatModerationScreen';
import BranchManagementScreen from './BranchManagementScreen';
import AnalyticsScreen from './AnalyticsScreen';
import SystemSettingsScreen from './SystemSettingsScreen';

const { width } = Dimensions.get('window');

export default function AdminDashboardScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('home');

  const adminModules = [
    {
      id: 'users',
      title: 'User Management',
      subtitle: 'Manage app users & permissions',
      icon: 'people',
      color: '#4169E1',
      gradient: ['#4169E1', '#6495ED'],
      stats: '2,345 users',
    },
    {
      id: 'content',
      title: 'Content Management',
      subtitle: 'Sermons, studies & media',
      icon: 'library',
      color: '#2E8B57',
      gradient: ['#2E8B57', '#3CB371'],
      stats: '156 items',
    },
    {
      id: 'chat',
      title: 'Chat Moderation',
      subtitle: 'Monitor & moderate chats',
      icon: 'chatbubbles',
      color: '#FF6347',
      gradient: ['#FF6347', '#FF7F50'],
      stats: '4 rooms active',
    },
    {
      id: 'branches',
      title: 'Branch Management',
      subtitle: 'Global church locations',
      icon: 'location',
      color: '#32CD32',
      gradient: ['#32CD32', '#90EE90'],
      stats: '89 branches',
    },
    {
      id: 'analytics',
      title: 'Analytics & Reports',
      subtitle: 'Usage stats & insights',
      icon: 'analytics',
      color: '#9370DB',
      gradient: ['#9370DB', '#BA55D3'],
      stats: 'Live data',
    },
    {
      id: 'settings',
      title: 'System Settings',
      subtitle: 'App configuration',
      icon: 'settings',
      color: '#654321',
      gradient: ['#654321', '#A0522D'],
      stats: 'Updated today',
    },
  ];

  const quickStats = [
    { label: 'Active Users', value: '1,234', icon: 'people', trend: '+12%' },
    { label: 'Live Services', value: '3', icon: 'play-circle', trend: 'Now' },
    { label: 'Chat Messages', value: '5.6k', icon: 'chatbubble', trend: '+8%' },
    { label: 'New Signups', value: '67', icon: 'person-add', trend: 'Today' },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'user',
      title: 'New user registration',
      description: 'John Doe joined from Johannesburg',
      time: '5 min ago',
      icon: 'person-add',
      color: '#32CD32',
    },
    {
      id: 2,
      type: 'content',
      title: 'Sermon uploaded',
      description: 'Rev. MJK Sengwayo - "Faith in Action"',
      time: '15 min ago',
      icon: 'cloud-upload',
      color: '#4169E1',
    },
    {
      id: 3,
      type: 'chat',
      title: 'Chat room moderation',
      description: 'Message removed from AFMA Chat',
      time: '1 hour ago',
      icon: 'shield',
      color: '#FF6347',
    },
    {
      id: 4,
      type: 'system',
      title: 'Branch location updated',
      description: 'Dubai branch contact details',
      time: '2 hours ago',
      icon: 'location',
      color: '#9370DB',
    },
  ];

  const renderHomeContent = () => (
    <ScrollView style={styles.content}>
      {/* Welcome Header */}
      <LinearGradient
        colors={['#2C2C2C', '#4A4A4A']}
        style={styles.welcomeHeader}
      >
        <View style={styles.welcomeContent}>
          <Ionicons name="shield-checkmark" size={40} color="#FFD700" />
          <Text style={styles.welcomeTitle}>Admin Dashboard</Text>
          <Text style={styles.welcomeSubtitle}>The Apostolic Faith Mission of Africa</Text>
        </View>
      </LinearGradient>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Quick Overview</Text>
        <View style={styles.statsGrid}>
          {quickStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={styles.statHeader}>
                <Ionicons name={stat.icon} size={24} color="#FFD700" />
                <Text style={styles.statTrend}>{stat.trend}</Text>
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Admin Modules */}
      <View style={styles.modulesSection}>
        <Text style={styles.sectionTitle}>Management Modules</Text>
        {adminModules.map((module) => (
          <TouchableOpacity
            key={module.id}
            style={styles.moduleCard}
            onPress={() => setActiveTab(module.id)}
          >
            <LinearGradient
              colors={module.gradient}
              style={styles.moduleGradient}
            >
              <View style={styles.moduleIcon}>
                <Ionicons name={module.icon} size={32} color="#FFFFFF" />
              </View>
              <View style={styles.moduleContent}>
                <Text style={styles.moduleTitle}>{module.title}</Text>
                <Text style={styles.moduleSubtitle}>{module.subtitle}</Text>
                <Text style={styles.moduleStats}>{module.stats}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Activities */}
      <View style={styles.activitiesSection}>
        <Text style={styles.sectionTitle}>Recent Activities</Text>
        {recentActivities.map((activity) => (
          <View key={activity.id} style={styles.activityCard}>
            <View style={[styles.activityIcon, { backgroundColor: activity.color }]}>
              <Ionicons name={activity.icon} size={20} color="#FFFFFF" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <Text style={styles.activityDescription}>{activity.description}</Text>
              <Text style={styles.activityTime}>{activity.time}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'users':
        return <UserManagementScreen />;
      case 'content':
        return <ContentManagementScreen />;
      case 'chat':
        return <ChatModerationScreen />;
      case 'branches':
        return <BranchManagementScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'settings':
        return <SystemSettingsScreen />;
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
        <Text style={styles.headerTitle}>Admin Panel</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="notifications" size={24} color="#FFD700" />
          <View style={styles.notificationBadge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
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
            color={activeTab === 'home' ? '#FFD700' : '#666666'} 
          />
          <Text style={[styles.navText, activeTab === 'home' && styles.activeNavText]}>
            Dashboard
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'users' && styles.activeNavItem]}
          onPress={() => setActiveTab('users')}
        >
          <Ionicons 
            name="people" 
            size={24} 
            color={activeTab === 'users' ? '#FFD700' : '#666666'} 
          />
          <Text style={[styles.navText, activeTab === 'users' && styles.activeNavText]}>
            Users
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'content' && styles.activeNavItem]}
          onPress={() => setActiveTab('content')}
        >
          <Ionicons 
            name="library" 
            size={24} 
            color={activeTab === 'content' ? '#FFD700' : '#666666'} 
          />
          <Text style={[styles.navText, activeTab === 'content' && styles.activeNavText]}>
            Content
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'analytics' && styles.activeNavItem]}
          onPress={() => setActiveTab('analytics')}
        >
          <Ionicons 
            name="analytics" 
            size={24} 
            color={activeTab === 'analytics' ? '#FFD700' : '#666666'} 
          />
          <Text style={[styles.navText, activeTab === 'analytics' && styles.activeNavText]}>
            Analytics
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'settings' && styles.activeNavItem]}
          onPress={() => setActiveTab('settings')}
        >
          <Ionicons 
            name="settings" 
            size={24} 
            color={activeTab === 'settings' ? '#FFD700' : '#666666'} 
          />
          <Text style={[styles.navText, activeTab === 'settings' && styles.activeNavText]}>
            Settings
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
    backgroundColor: '#2C2C2C',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerButton: {
    padding: 5,
    position: 'relative',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F5F5DC',
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FF6347',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#F5F5DC',
    fontSize: 10,
    fontWeight: 'bold',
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginTop: 15,
    marginBottom: 5,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#FFD700',
    opacity: 0.9,
  },
  statsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - 60) / 2,
    backgroundcolor: '#F5F5DC',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statTrend: {
    fontSize: 10,
    color: '#32CD32',
    fontWeight: 'bold',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
  },
  modulesSection: {
    padding: 20,
  },
  moduleCard: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  moduleGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  moduleIcon: {
    marginRight: 15,
  },
  moduleContent: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F5F5DC',
    marginBottom: 4,
  },
  moduleSubtitle: {
    fontSize: 12,
    color: '#F5F5DC',
    opacity: 0.8,
    marginBottom: 4,
  },
  moduleStats: {
    fontSize: 11,
    color: '#F5F5DC',
    opacity: 0.7,
  },
  activitiesSection: {
    padding: 20,
  },
  activityCard: {
    backgroundcolor: '#F5F5DC',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 2,
  },
  activityDescription: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 10,
    color: '#999999',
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
    color: '#666666',
    marginTop: 4,
    fontWeight: '500',
  },
  activeNavText: {
    color: '#FFD700',
    fontWeight: 'bold',
  },
});
