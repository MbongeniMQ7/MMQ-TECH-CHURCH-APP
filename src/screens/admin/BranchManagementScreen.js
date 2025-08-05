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

export default function BranchManagementScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [showBranchModal, setShowBranchModal] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);

  const branchesData = [
    {
      id: 1,
      name: 'MMQ Harare Central',
      region: 'Zimbabwe',
      country: 'Zimbabwe',
      address: '123 Main Street, Harare',
      pastor: 'Rev MJK Sengwayo',
      members: 450,
      founded: '1985',
      status: 'Active',
      contact: {
        phone: '+263 4 123456',
        email: 'harare@mmqchurch.org',
      },
      services: ['Sunday 9AM', 'Wednesday 6PM', 'Friday 6PM'],
      coordinates: { lat: -17.8252, lng: 31.0335 },
    },
    {
      id: 2,
      name: 'MMQ Bulawayo',
      region: 'Zimbabwe',
      country: 'Zimbabwe',
      address: '456 Fife Street, Bulawayo',
      pastor: 'Rev PM Sibanda',
      members: 320,
      founded: '1988',
      status: 'Active',
      contact: {
        phone: '+263 9 234567',
        email: 'bulawayo@mmqchurch.org',
      },
      services: ['Sunday 10AM', 'Thursday 6PM'],
      coordinates: { lat: -20.1569, lng: 28.5872 },
    },
    {
      id: 3,
      name: 'MMQ Cape Town',
      region: 'South Africa',
      country: 'South Africa',
      address: '789 Church Street, Cape Town',
      pastor: 'Rev T Tshuma',
      members: 280,
      founded: '1992',
      status: 'Active',
      contact: {
        phone: '+27 21 345678',
        email: 'capetown@mmqchurch.org',
      },
      services: ['Sunday 9:30AM', 'Wednesday 7PM'],
      coordinates: { lat: -33.9249, lng: 18.4241 },
    },
    {
      id: 4,
      name: 'MMQ Johannesburg',
      region: 'South Africa',
      country: 'South Africa',
      address: '321 Gold Street, Johannesburg',
      pastor: 'Rev S Moyo',
      members: 195,
      founded: '1995',
      status: 'Active',
      contact: {
        phone: '+27 11 456789',
        email: 'johannesburg@mmqchurch.org',
      },
      services: ['Sunday 10AM', 'Tuesday 6:30PM'],
      coordinates: { lat: -26.2041, lng: 28.0473 },
    },
    {
      id: 5,
      name: 'MMQ London',
      region: 'United Kingdom',
      country: 'United Kingdom',
      address: '654 High Street, London',
      pastor: 'Rev M Khumalo',
      members: 125,
      founded: '2001',
      status: 'Active',
      contact: {
        phone: '+44 20 567890',
        email: 'london@mmqchurch.org',
      },
      services: ['Sunday 11AM', 'Friday 7PM'],
      coordinates: { lat: 51.5074, lng: -0.1278 },
    },
    {
      id: 6,
      name: 'MMQ New York',
      region: 'United States',
      country: 'United States',
      address: '987 Broadway, New York',
      pastor: 'Rev D Ncube',
      members: 98,
      founded: '2005',
      status: 'Growing',
      contact: {
        phone: '+1 212 678901',
        email: 'newyork@mmqchurch.org',
      },
      services: ['Sunday 12PM', 'Wednesday 7PM'],
      coordinates: { lat: 40.7128, lng: -74.0060 },
    },
    {
      id: 7,
      name: 'MMQ Sydney',
      region: 'Australia',
      country: 'Australia',
      address: '147 George Street, Sydney',
      pastor: 'Rev P Dlamini',
      members: 76,
      founded: '2008',
      status: 'Developing',
      contact: {
        phone: '+61 2 789012',
        email: 'sydney@mmqchurch.org',
      },
      services: ['Sunday 10:30AM'],
      coordinates: { lat: -33.8688, lng: 151.2093 },
    },
  ];

  const regions = ['all', 'Zimbabwe', 'South Africa', 'United Kingdom', 'United States', 'Australia'];

  const branchStats = [
    { label: 'Total Branches', value: '7', icon: 'location', color: '#8B4513' },
    { label: 'Total Members', value: '1.54k', icon: 'people', color: '#32CD32' },
    { label: 'Countries', value: '5', icon: 'globe', color: '#4169E1' },
    { label: 'New This Year', value: '2', icon: 'add-circle', color: '#9370DB' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#32CD32';
      case 'Growing': return '#FFD700';
      case 'Developing': return '#FF8C00';
      case 'Inactive': return '#999999';
      default: return '#666666';
    }
  };

  const filteredBranches = branchesData.filter(branch => {
    const matchesSearch = branch.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         branch.pastor.toLowerCase().includes(searchText.toLowerCase()) ||
                         branch.address.toLowerCase().includes(searchText.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || branch.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const handleBranchAction = (branch, action) => {
    switch (action) {
      case 'view':
        setSelectedBranch(branch);
        setShowBranchModal(true);
        break;
      case 'edit':
        Alert.alert('Edit Branch', `Edit details for ${branch.name}`);
        break;
      case 'contact':
        Alert.alert('Contact Branch', `Contact ${branch.name}`);
        break;
      case 'reports':
        Alert.alert('View Reports', `View reports for ${branch.name}`);
        break;
      case 'events':
        Alert.alert('Manage Events', `Manage events for ${branch.name}`);
        break;
      case 'deactivate':
        Alert.alert(
          'Deactivate Branch',
          `Are you sure you want to deactivate ${branch.name}?`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Deactivate', style: 'destructive' }
          ]
        );
        break;
    }
  };

  const renderBranchCard = (branch) => (
    <View key={branch.id} style={styles.branchCard}>
      <View style={styles.branchHeader}>
        <View style={styles.branchInfo}>
          <View style={styles.branchIcon}>
            <Ionicons name="business" size={24} color="#8B4513" />
          </View>
          <View style={styles.branchDetails}>
            <Text style={styles.branchName}>{branch.name}</Text>
            <Text style={styles.branchLocation}>{branch.address}</Text>
            <Text style={styles.branchCountry}>{branch.country}</Text>
          </View>
        </View>
        
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(branch.status) }]}>
            <Text style={styles.statusText}>{branch.status}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.branchMeta}>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="person" size={14} color="#8B4513" />
            <Text style={styles.metaLabel}>Pastor:</Text>
            <Text style={styles.metaValue}>{branch.pastor}</Text>
          </View>
        </View>
        
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="people" size={14} color="#32CD32" />
            <Text style={styles.metaLabel}>Members:</Text>
            <Text style={styles.metaValue}>{branch.members}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="calendar" size={14} color="#4169E1" />
            <Text style={styles.metaLabel}>Founded:</Text>
            <Text style={styles.metaValue}>{branch.founded}</Text>
          </View>
        </View>
        
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="call" size={14} color="#FF6347" />
            <Text style={styles.metaValue}>{branch.contact.phone}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.servicesContainer}>
        <Text style={styles.servicesLabel}>Service Times:</Text>
        <View style={styles.servicesList}>
          {branch.services.map((service, index) => (
            <View key={index} style={styles.serviceItem}>
              <Ionicons name="time" size={12} color="#666666" />
              <Text style={styles.serviceText}>{service}</Text>
            </View>
          ))}
        </View>
      </View>
      
      <View style={styles.branchActions}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.viewBtn]}
          onPress={() => handleBranchAction(branch, 'view')}
        >
          <Ionicons name="eye" size={16} color="#FFFFFF" />
          <Text style={styles.actionText}>View</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionBtn, styles.editBtn]}
          onPress={() => handleBranchAction(branch, 'edit')}
        >
          <Ionicons name="create" size={16} color="#FFFFFF" />
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionBtn, styles.contactBtn]}
          onPress={() => handleBranchAction(branch, 'contact')}
        >
          <Ionicons name="mail" size={16} color="#FFFFFF" />
          <Text style={styles.actionText}>Contact</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionBtn, styles.reportsBtn]}
          onPress={() => handleBranchAction(branch, 'reports')}
        >
          <Ionicons name="analytics" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#8B4513', '#D2691E']}
        style={styles.header}
      >
        <Ionicons name="globe" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>Branch Management</Text>
        <Text style={styles.headerSubtitle}>
          Manage MMQ Church branches worldwide
        </Text>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {branchStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon} size={24} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#666666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search branches..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => Alert.alert('Add Branch', 'Add new church branch')}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Region Filter */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {regions.map((region) => (
            <TouchableOpacity
              key={region}
              style={[
                styles.filterBtn,
                selectedRegion === region && styles.activeFilterBtn
              ]}
              onPress={() => setSelectedRegion(region)}
            >
              <Text style={[
                styles.filterText,
                selectedRegion === region && styles.activeFilterText
              ]}>
                {region === 'all' ? 'All Regions' : region}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Branches List */}
      <ScrollView style={styles.content}>
        <View style={styles.branchesList}>
          {filteredBranches.map(renderBranchCard)}
        </View>
      </ScrollView>

      {/* Branch Details Modal */}
      <Modal
        visible={showBranchModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowBranchModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Branch Details</Text>
              <TouchableOpacity onPress={() => setShowBranchModal(false)}>
                <Ionicons name="close" size={24} color="#999999" />
              </TouchableOpacity>
            </View>
            
            {selectedBranch && (
              <ScrollView style={styles.modalBody}>
                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>Basic Information</Text>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Name:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.name}</Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Pastor:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.pastor}</Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Status:</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(selectedBranch.status) }]}>
                      <Text style={styles.statusText}>{selectedBranch.status}</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>Location</Text>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Address:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.address}</Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Country:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.country}</Text>
                  </View>
                </View>
                
                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>Contact Information</Text>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Phone:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.contact.phone}</Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Email:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.contact.email}</Text>
                  </View>
                </View>
                
                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>Statistics</Text>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Members:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.members}</Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={styles.modalLabel}>Founded:</Text>
                    <Text style={styles.modalValue}>{selectedBranch.founded}</Text>
                  </View>
                </View>
                
                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>Service Times</Text>
                  {selectedBranch.services.map((service, index) => (
                    <View key={index} style={styles.modalRow}>
                      <Ionicons name="time" size={16} color="#8B4513" />
                      <Text style={styles.modalValue}>{service}</Text>
                    </View>
                  ))}
                </View>
                
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalActionBtn, styles.editBtn]}
                    onPress={() => {
                      setShowBranchModal(false);
                      handleBranchAction(selectedBranch, 'edit');
                    }}
                  >
                    <Ionicons name="create" size={16} color="#FFFFFF" />
                    <Text style={styles.actionText}>Edit Branch</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[styles.modalActionBtn, styles.contactBtn]}
                    onPress={() => {
                      setShowBranchModal(false);
                      handleBranchAction(selectedBranch, 'contact');
                    }}
                  >
                    <Ionicons name="mail" size={16} color="#FFFFFF" />
                    <Text style={styles.actionText}>Contact</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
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
    backgroundColor: '#8B4513',
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 1,
  },
  activeFilterBtn: {
    backgroundColor: '#8B4513',
  },
  filterText: {
    fontSize: 12,
    color: '#8B4513',
    fontWeight: '600',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  branchesList: {
    padding: 20,
  },
  branchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  branchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  branchInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  branchIcon: {
    marginRight: 12,
  },
  branchDetails: {
    flex: 1,
  },
  branchName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  branchLocation: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 2,
  },
  branchCountry: {
    fontSize: 11,
    color: '#8B4513',
    fontWeight: '600',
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
  branchMeta: {
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  metaLabel: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 6,
    marginRight: 4,
  },
  metaValue: {
    fontSize: 12,
    color: '#2C2C2C',
    fontWeight: '600',
    marginLeft: 4,
  },
  servicesContainer: {
    marginBottom: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 10,
  },
  servicesLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 6,
  },
  servicesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
    marginBottom: 4,
  },
  serviceText: {
    fontSize: 11,
    color: '#666666',
    marginLeft: 4,
  },
  branchActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 15,
    minWidth: 70,
    justifyContent: 'center',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  viewBtn: {
    backgroundColor: '#4169E1',
  },
  editBtn: {
    backgroundColor: '#32CD32',
  },
  contactBtn: {
    backgroundColor: '#FF6347',
  },
  reportsBtn: {
    backgroundColor: '#9370DB',
    minWidth: 35,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    width: '95%',
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  modalBody: {
    maxHeight: '80%',
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingBottom: 5,
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalLabel: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '600',
    width: 80,
  },
  modalValue: {
    fontSize: 14,
    color: '#2C2C2C',
    flex: 1,
    marginLeft: 10,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 15,
  },
  modalActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 120,
    justifyContent: 'center',
  },
});
