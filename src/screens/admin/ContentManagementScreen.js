import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ContentManagementScreen() {
  const [activeTab, setActiveTab] = useState('sermons');
  const [searchText, setSearchText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const contentData = {
    sermons: [
      {
        id: 1,
        title: 'The Foundation of Faith',
        speaker: 'Rev MJK Sengwayo',
        duration: '45:23',
        uploadDate: '2024-08-01',
        views: 1234,
        status: 'Published',
        category: 'Teaching',
        thumbnail: 'play-circle',
      },
      {
        id: 2,
        title: 'Walking in the Spirit',
        speaker: 'Rev PM Sibanda',
        duration: '38:17',
        uploadDate: '2024-07-28',
        views: 987,
        status: 'Published',
        category: 'Spiritual Growth',
        thumbnail: 'play-circle',
      },
      {
        id: 3,
        title: 'Unity in the Body',
        speaker: 'Rev T Tshuma',
        duration: '42:15',
        uploadDate: '2024-07-25',
        views: 756,
        status: 'Draft',
        category: 'Church Unity',
        thumbnail: 'play-circle',
      },
    ],
    studies: [
      {
        id: 1,
        title: 'The Urgent Message',
        type: 'PDF',
        size: '2.4 MB',
        uploadDate: '2024-07-30',
        downloads: 456,
        status: 'Published',
        category: 'Study Material',
      },
      {
        id: 2,
        title: 'Daily Devotional - August',
        type: 'PDF',
        size: '1.8 MB',
        uploadDate: '2024-08-01',
        downloads: 234,
        status: 'Published',
        category: 'Devotional',
      },
      {
        id: 3,
        title: 'Prayer Manual',
        type: 'PDF',
        size: '3.1 MB',
        uploadDate: '2024-07-20',
        downloads: 678,
        status: 'Published',
        category: 'Prayer Guide',
      },
    ],
    magazines: [
      {
        id: 1,
        title: 'E-Magazine 2024',
        issue: 'Volume 47',
        pages: 64,
        uploadDate: '2024-01-01',
        downloads: 2345,
        status: 'Published',
        featured: true,
      },
      {
        id: 2,
        title: 'E-Magazine 2023',
        issue: 'Volume 46',
        pages: 58,
        uploadDate: '2023-01-01',
        downloads: 3456,
        status: 'Archived',
        featured: false,
      },
    ],
  };

  const contentStats = [
    { label: 'Total Videos', value: '156', icon: 'play-circle', color: '#4169E1' },
    { label: 'PDF Documents', value: '89', icon: 'document-text', color: '#32CD32' },
    { label: 'Total Views', value: '45.2k', icon: 'eye', color: '#FF6347' },
    { label: 'This Month', value: '12', icon: 'calendar', color: '#9370DB' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published': return '#32CD32';
      case 'Draft': return '#FFD700';
      case 'Archived': return '#999999';
      default: return '#666666';
    }
  };

  const handleContentAction = (item, action, type) => {
    switch (action) {
      case 'edit':
        Alert.alert('Edit Content', `Edit ${item.title}`);
        break;
      case 'delete':
        Alert.alert(
          'Delete Content',
          `Are you sure you want to delete "${item.title}"?`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive' }
          ]
        );
        break;
      case 'publish':
        Alert.alert('Publish', `Publish "${item.title}"`);
        break;
      case 'archive':
        Alert.alert('Archive', `Archive "${item.title}"`);
        break;
      case 'analytics':
        Alert.alert('Analytics', `View analytics for "${item.title}"`);
        break;
    }
  };

  const renderSermons = () => (
    <View style={styles.contentList}>
      {contentData.sermons
        .filter(sermon => sermon.title.toLowerCase().includes(searchText.toLowerCase()))
        .map(sermon => (
        <View key={sermon.id} style={styles.contentCard}>
          <View style={styles.contentHeader}>
            <View style={styles.thumbnailContainer}>
              <Ionicons name={sermon.thumbnail} size={40} color="#4169E1" />
              <Text style={styles.duration}>{sermon.duration}</Text>
            </View>
            
            <View style={styles.contentInfo}>
              <Text style={styles.contentTitle}>{sermon.title}</Text>
              <Text style={styles.contentSpeaker}>by {sermon.speaker}</Text>
              <Text style={styles.contentCategory}>{sermon.category}</Text>
              
              <View style={styles.contentMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="eye" size={12} color="#666666" />
                  <Text style={styles.metaText}>{sermon.views} views</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar" size={12} color="#666666" />
                  <Text style={styles.metaText}>{sermon.uploadDate}</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(sermon.status) }]}>
                <Text style={styles.statusText}>{sermon.status}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.contentActions}>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(sermon, 'edit', 'sermon')}
            >
              <Ionicons name="create" size={16} color="#4169E1" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(sermon, 'analytics', 'sermon')}
            >
              <Ionicons name="analytics" size={16} color="#9370DB" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(sermon, 'publish', 'sermon')}
            >
              <Ionicons name="cloud-upload" size={16} color="#32CD32" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(sermon, 'delete', 'sermon')}
            >
              <Ionicons name="trash" size={16} color="#FF6347" />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderStudies = () => (
    <View style={styles.contentList}>
      {contentData.studies
        .filter(study => study.title.toLowerCase().includes(searchText.toLowerCase()))
        .map(study => (
        <View key={study.id} style={styles.contentCard}>
          <View style={styles.contentHeader}>
            <View style={styles.thumbnailContainer}>
              <Ionicons name="document-text" size={40} color="#2E8B57" />
              <Text style={styles.fileSize}>{study.size}</Text>
            </View>
            
            <View style={styles.contentInfo}>
              <Text style={styles.contentTitle}>{study.title}</Text>
              <Text style={styles.contentType}>{study.type} Document</Text>
              <Text style={styles.contentCategory}>{study.category}</Text>
              
              <View style={styles.contentMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="download" size={12} color="#666666" />
                  <Text style={styles.metaText}>{study.downloads} downloads</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar" size={12} color="#666666" />
                  <Text style={styles.metaText}>{study.uploadDate}</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(study.status) }]}>
                <Text style={styles.statusText}>{study.status}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.contentActions}>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(study, 'edit', 'study')}
            >
              <Ionicons name="create" size={16} color="#2E8B57" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(study, 'analytics', 'study')}
            >
              <Ionicons name="analytics" size={16} color="#9370DB" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(study, 'archive', 'study')}
            >
              <Ionicons name="archive" size={16} color="#FFD700" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(study, 'delete', 'study')}
            >
              <Ionicons name="trash" size={16} color="#FF6347" />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderMagazines = () => (
    <View style={styles.contentList}>
      {contentData.magazines
        .filter(magazine => magazine.title.toLowerCase().includes(searchText.toLowerCase()))
        .map(magazine => (
        <View key={magazine.id} style={styles.contentCard}>
          <View style={styles.contentHeader}>
            <View style={styles.thumbnailContainer}>
              <Ionicons name="newspaper" size={40} color="#8B4513" />
              {magazine.featured && (
                <View style={styles.featuredBadge}>
                  <Ionicons name="star" size={12} color="#FFD700" />
                </View>
              )}
            </View>
            
            <View style={styles.contentInfo}>
              <Text style={styles.contentTitle}>{magazine.title}</Text>
              <Text style={styles.contentIssue}>{magazine.issue}</Text>
              <Text style={styles.contentPages}>{magazine.pages} pages</Text>
              
              <View style={styles.contentMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="download" size={12} color="#666666" />
                  <Text style={styles.metaText}>{magazine.downloads} downloads</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar" size={12} color="#666666" />
                  <Text style={styles.metaText}>{magazine.uploadDate}</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(magazine.status) }]}>
                <Text style={styles.statusText}>{magazine.status}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.contentActions}>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(magazine, 'edit', 'magazine')}
            >
              <Ionicons name="create" size={16} color="#8B4513" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(magazine, 'analytics', 'magazine')}
            >
              <Ionicons name="analytics" size={16} color="#9370DB" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Ionicons name="star" size={16} color="#FFD700" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionBtn}
              onPress={() => handleContentAction(magazine, 'archive', 'magazine')}
            >
              <Ionicons name="archive" size={16} color="#999999" />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'sermons': return renderSermons();
      case 'studies': return renderStudies();
      case 'magazines': return renderMagazines();
      default: return renderSermons();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#2E8B57', '#3CB371']}
        style={styles.header}
      >
        <Ionicons name="library" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>Content Management</Text>
        <Text style={styles.headerSubtitle}>
          Manage sermons, studies, and publications
        </Text>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {contentStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon} size={24} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'sermons' && styles.activeTab]}
          onPress={() => setActiveTab('sermons')}
        >
          <Ionicons name="play-circle" size={18} color={activeTab === 'sermons' ? '#FFFFFF' : '#2E8B57'} />
          <Text style={[styles.tabText, activeTab === 'sermons' && styles.activeTabText]}>Sermons</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'studies' && styles.activeTab]}
          onPress={() => setActiveTab('studies')}
        >
          <Ionicons name="document-text" size={18} color={activeTab === 'studies' ? '#FFFFFF' : '#2E8B57'} />
          <Text style={[styles.tabText, activeTab === 'studies' && styles.activeTabText]}>Studies</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'magazines' && styles.activeTab]}
          onPress={() => setActiveTab('magazines')}
        >
          <Ionicons name="newspaper" size={18} color={activeTab === 'magazines' ? '#FFFFFF' : '#2E8B57'} />
          <Text style={[styles.tabText, activeTab === 'magazines' && styles.activeTabText]}>Magazines</Text>
        </TouchableOpacity>
      </View>

      {/* Search and Add */}
      <View style={styles.controlsContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#666666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search content..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Content List */}
      <ScrollView style={styles.content}>
        {renderContent()}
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
  statsContainer: {
    padding: 20,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginRight: 15,
    minWidth: 100,
    alignItems: 'center',
    elevation: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#666666',
    textAlign: 'center',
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
    backgroundColor: '#2E8B57',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2E8B57',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  controlsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginRight: 10,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#2C2C2C',
    marginLeft: 10,
  },
  addButton: {
    backgroundColor: '#2E8B57',
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  contentList: {
    padding: 20,
  },
  contentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },
  contentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  thumbnailContainer: {
    position: 'relative',
    marginRight: 15,
  },
  duration: {
    position: 'absolute',
    bottom: -8,
    right: -5,
    backgroundColor: '#000000',
    color: '#FFFFFF',
    fontSize: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 8,
  },
  fileSize: {
    position: 'absolute',
    bottom: -8,
    right: -8,
    backgroundColor: '#2E8B57',
    color: '#FFFFFF',
    fontSize: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 8,
  },
  featuredBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 2,
  },
  contentInfo: {
    flex: 1,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  contentSpeaker: {
    fontSize: 12,
    color: '#4169E1',
    fontWeight: '600',
    marginBottom: 2,
  },
  contentType: {
    fontSize: 12,
    color: '#2E8B57',
    fontWeight: '600',
    marginBottom: 2,
  },
  contentIssue: {
    fontSize: 12,
    color: '#8B4513',
    fontWeight: '600',
    marginBottom: 2,
  },
  contentCategory: {
    fontSize: 11,
    color: '#999999',
    marginBottom: 8,
  },
  contentPages: {
    fontSize: 11,
    color: '#999999',
    marginBottom: 8,
  },
  contentMeta: {
    flexDirection: 'row',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  metaText: {
    fontSize: 10,
    color: '#666666',
    marginLeft: 4,
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  contentActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 10,
  },
  actionBtn: {
    backgroundColor: '#F8F8F8',
    padding: 8,
    borderRadius: 6,
    marginLeft: 8,
  },
});
