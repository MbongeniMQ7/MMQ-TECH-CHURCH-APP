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

export default function UserManagementScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+27 123 456 789',
      location: 'Johannesburg, SA',
      role: 'Member',
      status: 'Active',
      joinDate: '2024-01-15',
      lastActive: '2 hours ago',
      avatar: 'person-circle',
    },
    {
      id: 2,
      name: 'Sarah Smith',
      email: 'sarah.smith@example.com',
      phone: '+44 207 123 4567',
      location: 'Manchester, UK',
      role: 'Choir Member',
      status: 'Active',
      joinDate: '2023-11-20',
      lastActive: '1 day ago',
      avatar: 'person-circle',
    },
    {
      id: 3,
      name: 'Pastor Michael Johnson',
      email: 'pastor.johnson@mmq.org',
      phone: '+61 2 9876 5432',
      location: 'Sydney, Australia',
      role: 'Pastor',
      status: 'Active',
      joinDate: '2022-06-10',
      lastActive: '30 min ago',
      avatar: 'person-circle',
    },
    {
      id: 4,
      name: 'Mary Williams',
      email: 'mary.williams@example.com',
      phone: '+267 123 4567',
      location: 'Gaborone, Botswana',
      role: 'Member',
      status: 'Inactive',
      joinDate: '2024-02-28',
      lastActive: '1 week ago',
      avatar: 'person-circle',
    },
  ];

  const userStats = [
    { label: 'Total Users', value: '2,345', color: '#4169E1' },
    { label: 'Active Today', value: '867', color: '#32CD32' },
    { label: 'New This Week', value: '23', color: '#FF6347' },
    { label: 'Choir Members', value: '147', color: '#9370DB' },
  ];

  const filterOptions = [
    { id: 'all', label: 'All Users', icon: 'people' },
    { id: 'active', label: 'Active', icon: 'checkmark-circle' },
    { id: 'inactive', label: 'Inactive', icon: 'time' },
    { id: 'pastors', label: 'Pastors', icon: 'person' },
    { id: 'choir', label: 'Choir', icon: 'musical-notes' },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchText.toLowerCase()) ||
                         user.location.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' ||
                         (selectedFilter === 'active' && user.status === 'Active') ||
                         (selectedFilter === 'inactive' && user.status === 'Inactive') ||
                         (selectedFilter === 'pastors' && user.role === 'Pastor') ||
                         (selectedFilter === 'choir' && user.role === 'Choir Member');
    
    return matchesSearch && matchesFilter;
  });

  const handleUserAction = (user, action) => {
    switch (action) {
      case 'view':
        setSelectedUser(user);
        setShowUserModal(true);
        break;
      case 'edit':
        Alert.alert('Edit User', `Edit profile for ${user.name}`);
        break;
      case 'suspend':
        Alert.alert(
          'Suspend User',
          `Are you sure you want to suspend ${user.name}?`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Suspend', style: 'destructive' }
          ]
        );
        break;
      case 'message':
        Alert.alert('Send Message', `Send message to ${user.name}`);
        break;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'Pastor': return '#8B4513';
      case 'Choir Member': return '#9370DB';
      default: return '#4169E1';
    }
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? '#32CD32' : '#FF6347';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#4169E1', '#6495ED']}
        style={styles.header}
      >
        <Ionicons name="people" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>User Management</Text>
        <Text style={styles.headerSubtitle}>
          Manage church members and permissions
        </Text>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {userStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Search and Filters */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#666666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {filterOptions.map(filter => (
          <TouchableOpacity
            key={filter.id}
            style={[styles.filterButton, selectedFilter === filter.id && styles.activeFilter]}
            onPress={() => setSelectedFilter(filter.id)}
          >
            <Ionicons 
              name={filter.icon} 
              size={16} 
              color={selectedFilter === filter.id ? '#FFFFFF' : '#4169E1'} 
            />
            <Text style={[styles.filterText, selectedFilter === filter.id && styles.activeFilterText]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Users List */}
      <ScrollView style={styles.usersList}>
        {filteredUsers.map(user => (
          <View key={user.id} style={styles.userCard}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Ionicons name={user.avatar} size={40} color="#4169E1" />
                <View style={[styles.statusDot, { backgroundColor: getStatusColor(user.status) }]} />
              </View>
              
              <View style={styles.userDetails}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <Text style={styles.userLocation}>{user.location}</Text>
                
                <View style={styles.userMeta}>
                  <View style={[styles.roleTag, { backgroundColor: getRoleColor(user.role) }]}>
                    <Text style={styles.roleText}>{user.role}</Text>
                  </View>
                  <Text style={styles.lastActive}>Last active: {user.lastActive}</Text>
                </View>
              </View>
            </View>

            <View style={styles.userActions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleUserAction(user, 'view')}
              >
                <Ionicons name="eye" size={16} color="#4169E1" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleUserAction(user, 'edit')}
              >
                <Ionicons name="create" size={16} color="#32CD32" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleUserAction(user, 'message')}
              >
                <Ionicons name="mail" size={16} color="#9370DB" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleUserAction(user, 'suspend')}
              >
                <Ionicons name="ban" size={16} color="#FF6347" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* User Detail Modal */}
      <Modal
        visible={showUserModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowUserModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>User Details</Text>
              <TouchableOpacity onPress={() => setShowUserModal(false)}>
                <Ionicons name="close" size={24} color="#666666" />
              </TouchableOpacity>
            </View>
            
            {selectedUser && (
              <ScrollView style={styles.modalBody}>
                <View style={styles.userProfile}>
                  <Ionicons name="person-circle" size={80} color="#4169E1" />
                  <Text style={styles.profileName}>{selectedUser.name}</Text>
                  <Text style={styles.profileEmail}>{selectedUser.email}</Text>
                </View>
                
                <View style={styles.profileDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Phone:</Text>
                    <Text style={styles.detailValue}>{selectedUser.phone}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Location:</Text>
                    <Text style={styles.detailValue}>{selectedUser.location}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Role:</Text>
                    <Text style={styles.detailValue}>{selectedUser.role}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Status:</Text>
                    <Text style={[styles.detailValue, { color: getStatusColor(selectedUser.status) }]}>
                      {selectedUser.status}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Join Date:</Text>
                    <Text style={styles.detailValue}>{selectedUser.joinDate}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Last Active:</Text>
                    <Text style={styles.detailValue}>{selectedUser.lastActive}</Text>
                  </View>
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
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#666666',
    textAlign: 'center',
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 2,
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
    backgroundColor: '#4169E1',
  },
  filterText: {
    fontSize: 12,
    color: '#4169E1',
    fontWeight: '600',
    marginLeft: 6,
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  usersList: {
    flex: 1,
    padding: 20,
  },
  userCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 2,
  },
  userLocation: {
    fontSize: 11,
    color: '#999999',
    marginBottom: 8,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roleTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  roleText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  lastActive: {
    fontSize: 10,
    color: '#999999',
  },
  userActions: {
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: '#F0F0F0',
    padding: 8,
    borderRadius: 6,
    marginLeft: 6,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: '90%',
    maxHeight: '80%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  modalBody: {
    padding: 20,
  },
  userProfile: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginTop: 10,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666666',
  },
  profileDetails: {
    marginTop: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  detailValue: {
    fontSize: 14,
    color: '#2C2C2C',
  },
});
