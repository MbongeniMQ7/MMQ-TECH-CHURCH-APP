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

export default function EStudyScreen() {
  const [activeCategory, setActiveCategory] = useState('reading');

  const readingMaterials = [
    {
      id: 1,
      title: 'The Urgent Message',
      description: 'Essential spiritual guidance for today',
      type: 'book',
      icon: 'book',
      status: 'available',
    },
    {
      id: 2,
      title: 'Daily Devotional',
      description: 'Strengthen your daily walk with God',
      type: 'devotional',
      icon: 'calendar',
      status: 'new',
    },
    {
      id: 3,
      title: 'Bible Study Guide',
      description: 'Deep dive into scripture',
      type: 'study',
      icon: 'library',
      status: 'available',
    },
    {
      id: 4,
      title: 'Prayer Manual',
      description: 'Guide to effective prayer life',
      type: 'manual',
      icon: 'heart',
      status: 'popular',
    },
  ];

  const magazines = [
    {
      id: 1,
      title: 'E-Magazine 2024',
      description: 'Annual publication with testimonies and teachings',
      issue: 'Volume 47',
      date: '2024',
      status: 'latest',
    },
    {
      id: 2,
      title: 'E-Magazine 2023',
      description: 'Previous year compilation',
      issue: 'Volume 46',
      date: '2023',
      status: 'archive',
    },
    {
      id: 3,
      title: 'E-Magazine 2022',
      description: 'Historical teachings and testimonies',
      issue: 'Volume 45',
      date: '2022',
      status: 'archive',
    },
  ];

  const handleItemPress = (item) => {
    console.log(`Opening ${item.title}`);
    // Handle opening PDF or reading material
  };

  const renderReadingMaterials = () => (
    <View style={styles.categoryContent}>
      <Text style={styles.categoryDescription}>
        Access our collection of spiritual reading materials and study guides
      </Text>
      <View style={styles.materialsGrid}>
        {readingMaterials.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.materialCard}
            onPress={() => handleItemPress(item)}
          >
            <View style={styles.materialHeader}>
              <View style={styles.materialIcon}>
                <Ionicons name={item.icon} size={30} color="#2E8B57" />
              </View>
              {item.status && (
                <View style={[styles.statusBadge, 
                  item.status === 'new' && styles.newBadge,
                  item.status === 'popular' && styles.popularBadge
                ]}>
                  <Text style={styles.statusText}>
                    {item.status.toUpperCase()}
                  </Text>
                </View>
              )}
            </View>
            <Text style={styles.materialTitle}>{item.title}</Text>
            <Text style={styles.materialDescription}>{item.description}</Text>
            <View style={styles.materialFooter}>
              <Text style={styles.materialType}>{item.type}</Text>
              <Ionicons name="download" size={16} color="#2E8B57" />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderMagazines = () => (
    <View style={styles.categoryContent}>
      <Text style={styles.categoryDescription}>
        Browse our yearly publications featuring teachings, testimonies, and church news
      </Text>
      <View style={styles.magazineList}>
        {magazines.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.magazineCard}
            onPress={() => handleItemPress(item)}
          >
            <LinearGradient
              colors={item.status === 'latest' ? ['#2E8B57', '#3CB371'] : ['#8B4513', '#A0522D']}
              style={styles.magazineGradient}
            >
              <View style={styles.magazineIcon}>
                <Ionicons name="newspaper" size={40} color="#FFFFFF" />
              </View>
              <View style={styles.magazineContent}>
                <Text style={styles.magazineTitle}>{item.title}</Text>
                <Text style={styles.magazineIssue}>{item.issue}</Text>
                <Text style={styles.magazineDescription}>{item.description}</Text>
                <Text style={styles.magazineDate}>{item.date}</Text>
              </View>
              <View style={styles.magazineAction}>
                <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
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
        colors={['#2E8B57', '#3CB371']}
        style={styles.header}
      >
        <Ionicons name="book" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>E-Study Center</Text>
        <Text style={styles.headerSubtitle}>
          Grow in knowledge and understanding through spiritual study
        </Text>
      </LinearGradient>

      {/* Category Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeCategory === 'reading' && styles.activeTab]}
          onPress={() => setActiveCategory('reading')}
        >
          <Ionicons 
            name="library" 
            size={20} 
            color={activeCategory === 'reading' ? '#FFFFFF' : '#2E8B57'} 
          />
          <Text style={[styles.tabText, activeCategory === 'reading' && styles.activeTabText]}>
            Reading Materials
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeCategory === 'magazine' && styles.activeTab]}
          onPress={() => setActiveCategory('magazine')}
        >
          <Ionicons 
            name="newspaper" 
            size={20} 
            color={activeCategory === 'magazine' ? '#FFFFFF' : '#2E8B57'} 
          />
          <Text style={[styles.tabText, activeCategory === 'magazine' && styles.activeTabText]}>
            E-Magazine
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {activeCategory === 'reading' ? renderReadingMaterials() : renderMagazines()}
        
        {/* Study Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Study Tips</Text>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color="#D4AF37" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Set aside daily study time</Text>
              <Text style={styles.tipDescription}>
                Dedicate at least 15-30 minutes daily for spiritual reading and reflection
              </Text>
            </View>
          </View>
          
          <View style={styles.tipCard}>
            <Ionicons name="journal" size={24} color="#D4AF37" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Keep a study journal</Text>
              <Text style={styles.tipDescription}>
                Write down key insights and revelations from your studies
              </Text>
            </View>
          </View>
        </View>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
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
  materialsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  materialCard: {
    width: (width - 60) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  materialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  materialIcon: {
    backgroundColor: '#F0F8FF',
    padding: 8,
    borderRadius: 8,
  },
  statusBadge: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  newBadge: {
    backgroundColor: '#32CD32',
  },
  popularBadge: {
    backgroundColor: '#FF6347',
  },
  statusText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  materialTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  materialDescription: {
    fontSize: 11,
    color: '#666666',
    lineHeight: 14,
    marginBottom: 10,
  },
  materialFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  materialType: {
    fontSize: 10,
    color: '#2E8B57',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  magazineList: {
    marginBottom: 20,
  },
  magazineCard: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  magazineGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  magazineIcon: {
    marginRight: 15,
  },
  magazineContent: {
    flex: 1,
  },
  magazineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  magazineIssue: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 4,
  },
  magazineDescription: {
    fontSize: 11,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 4,
  },
  magazineDate: {
    fontSize: 10,
    color: '#FFFFFF',
    opacity: 0.6,
  },
  magazineAction: {
    marginLeft: 10,
  },
  tipsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 15,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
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
  tipContent: {
    flex: 1,
    marginLeft: 15,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
});
