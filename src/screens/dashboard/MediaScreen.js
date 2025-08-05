import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function MediaScreen() {
  const [activeCategory, setActiveCategory] = useState('live');

  const liveServices = [
    {
      id: 1,
      title: 'Sunday Morning Service',
      time: '09:00 GMT',
      status: 'live',
      viewers: '2.3k',
      location: 'Headquarters',
    },
    {
      id: 2,
      title: 'Wednesday Bible Study',
      time: '18:00 GMT',
      status: 'upcoming',
      viewers: '',
      location: 'Virtual',
    },
    {
      id: 3,
      title: 'Friday Prayer Meeting',
      time: '19:00 GMT',
      status: 'upcoming',
      viewers: '',
      location: 'Multi-location',
    },
  ];

  const founderSermons = [
    {
      id: 1,
      title: 'The Foundation of Faith',
      duration: '45:23',
      date: '2024-01-15',
      category: 'Teaching',
      views: '12.5k',
    },
    {
      id: 2,
      title: 'Walking in the Spirit',
      duration: '38:17',
      date: '2024-01-08',
      category: 'Spiritual Growth',
      views: '8.9k',
    },
    {
      id: 3,
      title: 'The Power of Prayer',
      duration: '42:05',
      date: '2024-01-01',
      category: 'Prayer',
      views: '15.2k',
    },
    {
      id: 4,
      title: 'Unity in the Body',
      duration: '36:44',
      date: '2023-12-25',
      category: 'Church Unity',
      views: '11.7k',
    },
  ];

  const campMeetingThemes = [
    {
      id: 1,
      year: '2024',
      theme: 'Preparing for the Coming Kingdom',
      description: 'A call to spiritual readiness and sanctification',
      sessions: 12,
      status: 'current',
    },
    {
      id: 2,
      year: '2023',
      theme: 'Walking in Divine Order',
      description: 'Understanding God\'s structure and our place in it',
      sessions: 10,
      status: 'archive',
    },
    {
      id: 3,
      year: '2022',
      theme: 'The Harvest is Ripe',
      description: 'Evangelism and soul winning in the end times',
      sessions: 11,
      status: 'archive',
    },
  ];

  const handlePlay = (item) => {
    console.log(`Playing: ${item.title}`);
    // Handle video/audio playback
  };

  const renderLiveServices = () => (
    <View style={styles.categoryContent}>
      <Text style={styles.categoryDescription}>
        Join our live services and be part of the global worship experience
      </Text>
      
      <View style={styles.servicesList}>
        {liveServices.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={styles.serviceCard}
            onPress={() => handlePlay(service)}
          >
            <LinearGradient
              colors={service.status === 'live' ? ['#32CD32', '#90EE90'] : ['#4169E1', '#6495ED']}
              style={styles.serviceGradient}
            >
              <View style={styles.serviceHeader}>
                <View style={styles.serviceStatus}>
                  <View style={[styles.statusDot, 
                    service.status === 'live' && styles.liveDot
                  ]} />
                  <Text style={styles.statusText}>
                    {service.status === 'live' ? 'LIVE' : 'UPCOMING'}
                  </Text>
                </View>
                {service.viewers && (
                  <View style={styles.viewersContainer}>
                    <Ionicons name="eye" size={14} color="#FFFFFF" />
                    <Text style={styles.viewersText}>{service.viewers}</Text>
                  </View>
                )}
              </View>
              
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceTime}>{service.time}</Text>
              <Text style={styles.serviceLocation}>{service.location}</Text>
              
              <View style={styles.serviceFooter}>
                <Ionicons 
                  name={service.status === 'live' ? 'play-circle' : 'calendar'} 
                  size={24} 
                  color="#FFFFFF" 
                />
                <Text style={styles.serviceAction}>
                  {service.status === 'live' ? 'Watch Now' : 'Set Reminder'}
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderFounderSermons = () => (
    <View style={styles.categoryContent}>
      <Text style={styles.categoryDescription}>
        Listen to inspiring messages from our founding leaders
      </Text>
      
      <View style={styles.sermonsList}>
        {founderSermons.map((sermon) => (
          <TouchableOpacity
            key={sermon.id}
            style={styles.sermonCard}
            onPress={() => handlePlay(sermon)}
          >
            <View style={styles.sermonThumbnail}>
              <Ionicons name="play-circle" size={40} color="#4169E1" />
            </View>
            
            <View style={styles.sermonContent}>
              <Text style={styles.sermonTitle}>{sermon.title}</Text>
              <Text style={styles.sermonCategory}>{sermon.category}</Text>
              
              <View style={styles.sermonMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="time" size={12} color="#666666" />
                  <Text style={styles.metaText}>{sermon.duration}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar" size={12} color="#666666" />
                  <Text style={styles.metaText}>{sermon.date}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="eye" size={12} color="#666666" />
                  <Text style={styles.metaText}>{sermon.views}</Text>
                </View>
              </View>
            </View>
            
            <TouchableOpacity style={styles.downloadButton}>
              <Ionicons name="download" size={20} color="#4169E1" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderCampMeetings = () => (
    <View style={styles.categoryContent}>
      <Text style={styles.categoryDescription}>
        Explore past and current camp meeting themes and messages
      </Text>
      
      <View style={styles.campList}>
        {campMeetingThemes.map((camp) => (
          <TouchableOpacity
            key={camp.id}
            style={styles.campCard}
            onPress={() => handlePlay(camp)}
          >
            <LinearGradient
              colors={camp.status === 'current' ? ['#8B4513', '#A0522D'] : ['#696969', '#808080']}
              style={styles.campGradient}
            >
              <View style={styles.campHeader}>
                <Text style={styles.campYear}>{camp.year}</Text>
                {camp.status === 'current' && (
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentText}>CURRENT</Text>
                  </View>
                )}
              </View>
              
              <Text style={styles.campTheme}>{camp.theme}</Text>
              <Text style={styles.campDescription}>{camp.description}</Text>
              
              <View style={styles.campFooter}>
                <View style={styles.sessionsInfo}>
                  <Ionicons name="list" size={16} color="#FFFFFF" />
                  <Text style={styles.sessionsText}>{camp.sessions} Sessions</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#4169E1', '#6495ED']}
        style={styles.header}
      >
        <Ionicons name="play-circle" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>Media Center</Text>
        <Text style={styles.headerSubtitle}>
          Watch live services and access our sermon library
        </Text>
      </LinearGradient>

      {/* Category Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeCategory === 'live' && styles.activeTab]}
          onPress={() => setActiveCategory('live')}
        >
          <Ionicons 
            name="radio" 
            size={18} 
            color={activeCategory === 'live' ? '#FFFFFF' : '#4169E1'} 
          />
          <Text style={[styles.tabText, activeCategory === 'live' && styles.activeTabText]}>
            Live
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeCategory === 'sermons' && styles.activeTab]}
          onPress={() => setActiveCategory('sermons')}
        >
          <Ionicons 
            name="mic" 
            size={18} 
            color={activeCategory === 'sermons' ? '#FFFFFF' : '#4169E1'} 
          />
          <Text style={[styles.tabText, activeCategory === 'sermons' && styles.activeTabText]}>
            Sermons
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeCategory === 'camp' && styles.activeTab]}
          onPress={() => setActiveCategory('camp')}
        >
          <Ionicons 
            name="library" 
            size={18} 
            color={activeCategory === 'camp' ? '#FFFFFF' : '#4169E1'} 
          />
          <Text style={[styles.tabText, activeCategory === 'camp' && styles.activeTabText]}>
            Camp
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {activeCategory === 'live' && renderLiveServices()}
        {activeCategory === 'sermons' && renderFounderSermons()}
        {activeCategory === 'camp' && renderCampMeetings()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0',
  },
  header: {
    padding: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 25,
    padding: 4,
    elevation: 2,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: '#4169E1',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4169E1',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  categoryContent: {
    padding: 20,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 20,
    lineHeight: 20,
    textAlign: 'center',
  },
  servicesList: {
    marginBottom: 20,
  },
  serviceCard: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
  },
  serviceGradient: {
    padding: 20,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  serviceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    marginRight: 6,
  },
  liveDot: {
    backgroundColor: '#FF0000',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  viewersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewersText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 4,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  serviceTime: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 2,
  },
  serviceLocation: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 15,
  },
  serviceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceAction: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  sermonsList: {
    marginBottom: 20,
  },
  sermonCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  sermonThumbnail: {
    backgroundColor: '#F0F8FF',
    padding: 15,
    borderRadius: 8,
    marginRight: 15,
  },
  sermonContent: {
    flex: 1,
  },
  sermonTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  sermonCategory: {
    fontSize: 12,
    color: '#4169E1',
    fontWeight: '600',
    marginBottom: 8,
  },
  sermonMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    marginBottom: 2,
  },
  metaText: {
    fontSize: 10,
    color: '#666666',
    marginLeft: 4,
  },
  downloadButton: {
    padding: 8,
  },
  campList: {
    marginBottom: 20,
  },
  campCard: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
  },
  campGradient: {
    padding: 20,
  },
  campHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  campYear: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  currentBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  currentText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  campTheme: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  campDescription: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 16,
    marginBottom: 15,
  },
  campFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sessionsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionsText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 6,
  },
});
