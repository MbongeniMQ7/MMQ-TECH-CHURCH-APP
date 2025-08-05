import React from 'react';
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

export default function HistoryScreen() {
  const testimonies = [
    {
      id: 1,
      name: 'Rev MJK Sengwayo',
      type: 'testimony',
      icon: 'person-circle',
      gradient: ['#8B4513', '#A0522D'],
    },
    {
      id: 2,
      name: 'Rev PM Sibanda',
      type: 'testimony',
      icon: 'person-circle',
      gradient: ['#2E8B57', '#3CB371'],
    },
    {
      id: 3,
      name: 'Rev T Tshuma',
      type: 'testimony',
      icon: 'person-circle',
      gradient: ['#4169E1', '#6495ED'],
    },
    {
      id: 4,
      name: 'Rev R Zulu',
      type: 'biography',
      icon: 'book',
      gradient: ['#FF6347', '#FF7F50'],
    },
  ];

  const handleItemPress = (item) => {
    // Handle navigation to individual testimony/biography
    console.log(`Opening ${item.type} for ${item.name}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#8B4513', '#A0522D']}
        style={styles.header}
      >
        <Ionicons name="library" size={40} color="#D4AF37" />
        <Text style={styles.headerTitle}>Church History</Text>
        <Text style={styles.headerSubtitle}>
          Discover the rich heritage and testimonies of our spiritual leaders
        </Text>
      </LinearGradient>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Testimonies & Biographies</Text>
        <Text style={styles.sectionDescription}>
          Learn from the experiences and journeys of our revered church leaders
        </Text>

        <View style={styles.testimonyGrid}>
          {testimonies.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.testimonyCard}
              onPress={() => handleItemPress(item)}
            >
              <LinearGradient
                colors={item.gradient}
                style={styles.cardGradient}
              >
                <View style={styles.cardIcon}>
                  <Ionicons name={item.icon} size={40} color="#FFFFFF" />
                </View>
                <Text style={styles.cardName}>{item.name}</Text>
                <View style={styles.cardTypeContainer}>
                  <Text style={styles.cardType}>
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </Text>
                  <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Church Timeline */}
        <View style={styles.timelineSection}>
          <Text style={styles.sectionTitle}>Church Timeline</Text>
          <View style={styles.timelineContainer}>
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>1950s</Text>
                <Text style={styles.timelineTitle}>Foundation</Text>
                <Text style={styles.timelineDescription}>
                  The beginning of MMQ Church ministry
                </Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>1970s</Text>
                <Text style={styles.timelineTitle}>Expansion</Text>
                <Text style={styles.timelineDescription}>
                  Growth across Southern Africa
                </Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>1990s</Text>
                <Text style={styles.timelineTitle}>Global Reach</Text>
                <Text style={styles.timelineDescription}>
                  International expansion begins
                </Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>2020s</Text>
                <Text style={styles.timelineTitle}>Digital Ministry</Text>
                <Text style={styles.timelineDescription}>
                  Embracing technology for worldwide ministry
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Core Values */}
        <View style={styles.valuesSection}>
          <Text style={styles.sectionTitle}>Our Core Values</Text>
          <View style={styles.valuesGrid}>
            <View style={styles.valueCard}>
              <Ionicons name="heart" size={30} color="#D4AF37" />
              <Text style={styles.valueTitle}>Love</Text>
              <Text style={styles.valueDescription}>
                Showing Christ's love to all
              </Text>
            </View>

            <View style={styles.valueCard}>
              <Ionicons name="people" size={30} color="#D4AF37" />
              <Text style={styles.valueTitle}>Unity</Text>
              <Text style={styles.valueDescription}>
                One body in Christ Jesus
              </Text>
            </View>

            <View style={styles.valueCard}>
              <Ionicons name="book" size={30} color="#D4AF37" />
              <Text style={styles.valueTitle}>Truth</Text>
              <Text style={styles.valueDescription}>
                Founded on God's Word
              </Text>
            </View>

            <View style={styles.valueCard}>
              <Ionicons name="globe" size={30} color="#D4AF37" />
              <Text style={styles.valueTitle}>Mission</Text>
              <Text style={styles.valueDescription}>
                Reaching every nation
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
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
    color: '#D4AF37',
    textAlign: 'center',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 20,
    lineHeight: 20,
  },
  testimonyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  testimonyCard: {
    width: (width - 60) / 2,
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardGradient: {
    padding: 20,
    alignItems: 'center',
    minHeight: 140,
    justifyContent: 'space-between',
  },
  cardIcon: {
    marginBottom: 10,
  },
  cardName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  cardTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardType: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    marginRight: 4,
  },
  timelineSection: {
    marginBottom: 30,
  },
  timelineContainer: {
    paddingLeft: 10,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D4AF37',
    marginTop: 5,
    marginRight: 15,
  },
  timelineContent: {
    flex: 1,
  },
  timelineYear: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 4,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  timelineDescription: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
  valuesSection: {
    marginBottom: 20,
  },
  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  valueCard: {
    width: (width - 60) / 2,
    backgroundColor: '#FFFFFF',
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
  valueTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginTop: 10,
    marginBottom: 8,
  },
  valueDescription: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 16,
  },
});
