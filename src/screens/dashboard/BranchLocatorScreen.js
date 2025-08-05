import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function BranchLocatorScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');

  const branches = {
    'South Africa': {
      flag: '🇿🇦',
      cities: {
        'Johannesburg': [
          'Pimville (Mhlwathi street, Pimville Zone 1)',
          'Alexandra (San Kopano hall, Alexandra)',
          'Kagiso',
          'Thembisa',
          'Vosloorus',
          'Diepsloot',
          'Ennerdale'
        ],
        'Pretoria': ['Soshanguve', 'Mamelodi'],
        'Other Cities': [
          'Durban',
          'Cape Town',
          'Venda',
          'Polokwane',
          'Pietermaritzburg',
          'East London',
          'Port Elizabeth',
          'Mkhuhlu',
          'Newcastle',
          'Umhlabauyalingana'
        ]
      }
    },
    'Botswana': {
      flag: '🇧🇼',
      cities: {
        'Major Cities': [
          'Gaborone',
          'Mochudi',
          'Tate Siding',
          'Francistown',
          'Mahalapye',
          'Palapye',
          'Maun'
        ]
      }
    },
    'Zimbabwe': {
      flag: '🇿🇼',
      cities: {
        'Major Cities': [
          'Harare',
          'Gweru',
          'Mutare',
          'Victoria Falls',
          'Kwekwe',
          'Kadoma',
          'Norton',
          'Masvingo',
          'Beitbridge',
          'Chiredzi',
          'Chikombedzi',
          'Chinhoyi',
          'Hwange',
          'Kariba',
          'Plum Tree',
          'Gwanda'
        ]
      }
    },
    'Zambia': {
      flag: '🇿🇲',
      cities: {
        'Major Cities': ['Lusaka']
      }
    },
    'Malawi': {
      flag: '🇲🇼',
      cities: {
        'Major Cities': ['Lilongwe']
      }
    },
    'United Kingdom': {
      flag: '🇬🇧',
      cities: {
        'England': ['Manchester', 'Bradford']
      }
    },
    'United Arab Emirates': {
      flag: '🇦🇪',
      cities: {
        'Major Cities': ['Dubai']
      }
    },
    'Australia': {
      flag: '🇦🇺',
      cities: {
        'Headquarters': ['Australia']
      }
    },
    'Namibia': {
      flag: '🇳🇦',
      cities: {
        'Major Cities': ['Namibia']
      }
    },
    'Mozambique': {
      flag: '🇲🇿',
      cities: {
        'Major Cities': ['Mozambique']
      }
    }
  };

  const countries = Object.keys(branches);

  const filteredBranches = () => {
    if (selectedCountry === 'all') {
      return branches;
    }
    return { [selectedCountry]: branches[selectedCountry] };
  };

  const searchFilteredBranches = () => {
    const filtered = filteredBranches();
    if (!searchText) return filtered;

    const result = {};
    Object.keys(filtered).forEach(country => {
      const countryData = filtered[country];
      const filteredCities = {};
      
      Object.keys(countryData.cities).forEach(city => {
        const filteredLocations = countryData.cities[city].filter(location =>
          location.toLowerCase().includes(searchText.toLowerCase()) ||
          city.toLowerCase().includes(searchText.toLowerCase()) ||
          country.toLowerCase().includes(searchText.toLowerCase())
        );
        
        if (filteredLocations.length > 0) {
          filteredCities[city] = filteredLocations;
        }
      });
      
      if (Object.keys(filteredCities).length > 0) {
        result[country] = { ...countryData, cities: filteredCities };
      }
    });
    
    return result;
  };

  const handleBranchPress = (country, city, branch) => {
    console.log(`Selected: ${branch} in ${city}, ${country}`);
    // Handle navigation to specific branch details or map
  };

  const getTotalBranchesForCountry = (countryData) => {
    return Object.values(countryData.cities).reduce((total, locations) => total + locations.length, 0);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#32CD32', '#90EE90']}
        style={styles.header}
      >
        <Ionicons name="location" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>Branch Locator</Text>
        <Text style={styles.headerSubtitle}>
          Find MMQ Church branches worldwide
        </Text>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#666666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by country, city, or location..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText ? (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={20} color="#666666" />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Country Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, selectedCountry === 'all' && styles.activeFilter]}
          onPress={() => setSelectedCountry('all')}
        >
          <Text style={[styles.filterText, selectedCountry === 'all' && styles.activeFilterText]}>
            All Countries
          </Text>
        </TouchableOpacity>
        {countries.map(country => (
          <TouchableOpacity
            key={country}
            style={[styles.filterButton, selectedCountry === country && styles.activeFilter]}
            onPress={() => setSelectedCountry(country)}
          >
            <Text style={styles.countryFlag}>{branches[country].flag}</Text>
            <Text style={[styles.filterText, selectedCountry === country && styles.activeFilterText]}>
              {country}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Branches List */}
      <ScrollView style={styles.content}>
        <View style={styles.branchesList}>
          {Object.keys(searchFilteredBranches()).map(country => {
            const countryData = searchFilteredBranches()[country];
            return (
              <View key={country} style={styles.countrySection}>
                <View style={styles.countryHeader}>
                  <Text style={styles.countryFlag}>{countryData.flag}</Text>
                  <Text style={styles.countryName}>{country}</Text>
                  <View style={styles.countryStats}>
                    <Text style={styles.branchCount}>
                      {getTotalBranchesForCountry(countryData)} branches
                    </Text>
                  </View>
                </View>

                {Object.keys(countryData.cities).map(city => (
                  <View key={city} style={styles.citySection}>
                    <Text style={styles.cityName}>{city}</Text>
                    {countryData.cities[city].map((branch, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.branchCard}
                        onPress={() => handleBranchPress(country, city, branch)}
                      >
                        <View style={styles.branchIcon}>
                          <Ionicons name="business" size={20} color="#32CD32" />
                        </View>
                        <View style={styles.branchInfo}>
                          <Text style={styles.branchName}>{branch}</Text>
                          <Text style={styles.branchLocation}>{city}, {country}</Text>
                        </View>
                        <View style={styles.branchActions}>
                          <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="call" size={16} color="#32CD32" />
                          </TouchableOpacity>
                          <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="navigate" size={16} color="#32CD32" />
                          </TouchableOpacity>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                ))}
              </View>
            );
          })}
        </View>

        {/* Statistics */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Global Presence</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="earth" size={30} color="#32CD32" />
              <Text style={styles.statNumber}>{countries.length}</Text>
              <Text style={styles.statLabel}>Countries</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="business" size={30} color="#32CD32" />
              <Text style={styles.statNumber}>
                {Object.values(branches).reduce((total, country) => 
                  total + getTotalBranchesForCountry(country), 0
                )}
              </Text>
              <Text style={styles.statLabel}>Branches</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="people" size={30} color="#32CD32" />
              <Text style={styles.statNumber}>50k+</Text>
              <Text style={styles.statLabel}>Members</Text>
            </View>
          </View>
        </View>

        {/* Contact Info */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Need Help Finding a Branch?</Text>
          <TouchableOpacity style={styles.contactCard}>
            <Ionicons name="call" size={24} color="#32CD32" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Call Headquarters</Text>
              <Text style={styles.contactDetail}>Get assistance finding your nearest branch</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#32CD32" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.contactCard}>
            <Ionicons name="mail" size={24} color="#32CD32" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Email Support</Text>
              <Text style={styles.contactDetail}>Send us your location for recommendations</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#32CD32" />
          </TouchableOpacity>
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
  searchContainer: {
    padding: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#2C2C2C',
    marginLeft: 10,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 1,
  },
  activeFilter: {
    backgroundColor: '#32CD32',
  },
  filterText: {
    fontSize: 12,
    color: '#32CD32',
    fontWeight: '600',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  countryFlag: {
    fontSize: 16,
    marginRight: 6,
  },
  content: {
    flex: 1,
  },
  branchesList: {
    padding: 20,
  },
  countrySection: {
    marginBottom: 25,
  },
  countryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },
  countryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
    flex: 1,
    marginLeft: 10,
  },
  countryStats: {
    backgroundColor: '#32CD32',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  branchCount: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  citySection: {
    marginBottom: 15,
  },
  cityName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#32CD32',
    marginBottom: 8,
    marginLeft: 5,
  },
  branchCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  branchIcon: {
    backgroundColor: '#F0F8FF',
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
  },
  branchInfo: {
    flex: 1,
  },
  branchName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C2C2C',
    marginBottom: 2,
  },
  branchLocation: {
    fontSize: 12,
    color: '#666666',
  },
  branchActions: {
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: '#F0F8FF',
    padding: 8,
    borderRadius: 6,
    marginLeft: 6,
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
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    width: (width - 60) / 3,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
  contactSection: {
    padding: 20,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },
  contactInfo: {
    flex: 1,
    marginLeft: 15,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  contactDetail: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
});
