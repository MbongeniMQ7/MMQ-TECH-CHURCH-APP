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

export default function ChatModerationScreen() {
  const [activeTab, setActiveTab] = useState('messages');
  const [searchText, setSearchText] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);

  const moderationData = {
    flaggedMessages: [
      {
        id: 1,
        user: 'John Mbeki',
        message: 'This is an inappropriate message that needs review',
        room: 'General Fellowship',
        timestamp: '2024-08-01 14:30',
        reason: 'Inappropriate content',
        status: 'Pending',
        reports: 3,
        userId: 'user123',
      },
      {
        id: 2,
        user: 'Sarah Ndlovu',
        message: 'Spam message with external links',
        room: 'Prayer Requests',
        timestamp: '2024-08-01 13:15',
        reason: 'Spam/Links',
        status: 'Under Review',
        reports: 5,
        userId: 'user456',
      },
      {
        id: 3,
        user: 'Mike Dlamini',
        message: 'Off-topic political discussion',
        room: 'Bible Study',
        timestamp: '2024-08-01 12:45',
        reason: 'Off-topic',
        status: 'Resolved',
        reports: 2,
        userId: 'user789',
      },
    ],
    blockedUsers: [
      {
        id: 1,
        name: 'Alex Johnson',
        email: 'alex@email.com',
        blockedDate: '2024-07-25',
        reason: 'Repeated violations',
        violations: 5,
        lastViolation: '2024-07-24',
        status: 'Permanently Blocked',
      },
      {
        id: 2,
        name: 'Lisa Brown',
        email: 'lisa@email.com',
        blockedDate: '2024-07-30',
        reason: 'Inappropriate behavior',
        violations: 3,
        lastViolation: '2024-07-29',
        status: 'Temporarily Blocked',
      },
    ],
    chatRooms: [
      {
        id: 1,
        name: 'General Fellowship',
        members: 245,
        moderators: ['Rev MJK Sengwayo', 'Elder T Moyo'],
        status: 'Active',
        lastActivity: '2024-08-01 15:30',
        settings: {
          allowFiles: true,
          allowLinks: false,
          moderationLevel: 'Medium',
        },
      },
      {
        id: 2,
        name: 'Prayer Requests',
        members: 189,
        moderators: ['Deacon S Ncube'],
        status: 'Active',
        lastActivity: '2024-08-01 15:25',
        settings: {
          allowFiles: false,
          allowLinks: false,
          moderationLevel: 'High',
        },
      },
      {
        id: 3,
        name: 'Bible Study',
        members: 156,
        moderators: ['Rev PM Sibanda', 'Elder M Khumalo'],
        status: 'Active',
        lastActivity: '2024-08-01 14:45',
        settings: {
          allowFiles: true,
          allowLinks: true,
          moderationLevel: 'Low',
        },
      },
    ],
  };

  const moderationStats = [
    { label: 'Flagged Messages', value: '12', icon: 'flag', color: '#FF6B6B' },
    { label: 'Blocked Users', value: '8', icon: 'ban', color: '#FF8E53' },
    { label: 'Active Rooms', value: '15', icon: 'chatbubbles', color: '#4ECDC4' },
    { label: 'Reports Today', value: '3', icon: 'alert-circle', color: '#45B7D1' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#FF6B6B';
      case 'Under Review': return '#FFD93D';
      case 'Resolved': return '#6BCF7F';
      case 'Active': return '#4ECDC4';
      case 'Permanently Blocked': return '#FF6B6B';
      case 'Temporarily Blocked': return '#FF8E53';
      default: return '#999999';
    }
  };

  const getModerationLevelColor = (level) => {
    switch (level) {
      case 'High': return '#FF6B6B';
      case 'Medium': return '#FFD93D';
      case 'Low': return '#6BCF7F';
      default: return '#999999';
    }
  };

  const handleMessageAction = (message, action) => {
    switch (action) {
      case 'approve':
        Alert.alert('Approve Message', `Approve message from ${message.user}?`);
        break;
      case 'delete':
        Alert.alert('Delete Message', `Delete message from ${message.user}?`);
        break;
      case 'warn':
        Alert.alert('Warn User', `Send warning to ${message.user}?`);
        break;
      case 'block':
        Alert.alert('Block User', `Block ${message.user} from chat?`);
        break;
      case 'details':
        setSelectedMessage(message);
        setShowMessageModal(true);
        break;
    }
  };

  const handleUserAction = (user, action) => {
    switch (action) {
      case 'unblock':
        Alert.alert('Unblock User', `Unblock ${user.name}?`);
        break;
      case 'extend':
        Alert.alert('Extend Block', `Extend block for ${user.name}?`);
        break;
      case 'permanent':
        Alert.alert('Permanent Block', `Permanently block ${user.name}?`);
        break;
      case 'history':
        Alert.alert('User History', `View violation history for ${user.name}`);
        break;
    }
  };

  const handleRoomAction = (room, action) => {
    switch (action) {
      case 'settings':
        Alert.alert('Room Settings', `Modify settings for ${room.name}`);
        break;
      case 'moderate':
        Alert.alert('Moderation', `View moderation tools for ${room.name}`);
        break;
      case 'members':
        Alert.alert('Manage Members', `Manage members of ${room.name}`);
        break;
      case 'archive':
        Alert.alert('Archive Room', `Archive ${room.name}?`);
        break;
    }
  };

  const renderFlaggedMessages = () => (
    <View style={styles.contentList}>
      {moderationData.flaggedMessages
        .filter(msg => msg.message.toLowerCase().includes(searchText.toLowerCase()) ||
                      msg.user.toLowerCase().includes(searchText.toLowerCase()))
        .map(message => (
        <View key={message.id} style={styles.messageCard}>
          <View style={styles.messageHeader}>
            <View style={styles.userInfo}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{message.user.charAt(0)}</Text>
              </View>
              <View style={styles.messageDetails}>
                <Text style={styles.userName}>{message.user}</Text>
                <Text style={styles.roomName}>{message.room}</Text>
                <Text style={styles.timestamp}>{message.timestamp}</Text>
              </View>
            </View>
            
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(message.status) }]}>
                <Text style={styles.statusText}>{message.status}</Text>
              </View>
              <View style={styles.reportsBadge}>
                <Ionicons name="flag" size={12} color="#FF6B6B" />
                <Text style={styles.reportsText}>{message.reports}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.messageContent}>
            <Text style={styles.messageText} numberOfLines={2}>{message.message}</Text>
            <Text style={styles.reasonText}>Reason: {message.reason}</Text>
          </View>
          
          <View style={styles.messageActions}>
            <TouchableOpacity 
              style={[styles.actionBtn, styles.approveBtn]}
              onPress={() => handleMessageAction(message, 'approve')}
            >
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              <Text style={styles.actionText}>Approve</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, styles.deleteBtn]}
              onPress={() => handleMessageAction(message, 'delete')}
            >
              <Ionicons name="trash" size={16} color="#FFFFFF" />
              <Text style={styles.actionText}>Delete</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, styles.warnBtn]}
              onPress={() => handleMessageAction(message, 'warn')}
            >
              <Ionicons name="warning" size={16} color="#FFFFFF" />
              <Text style={styles.actionText}>Warn</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, styles.detailsBtn]}
              onPress={() => handleMessageAction(message, 'details')}
            >
              <Ionicons name="eye" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderBlockedUsers = () => (
    <View style={styles.contentList}>
      {moderationData.blockedUsers
        .filter(user => user.name.toLowerCase().includes(searchText.toLowerCase()))
        .map(user => (
        <View key={user.id} style={styles.userCard}>
          <View style={styles.userHeader}>
            <View style={styles.userInfo}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
              </View>
              <View style={styles.userDetails}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <Text style={styles.blockDate}>Blocked: {user.blockedDate}</Text>
              </View>
            </View>
            
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(user.status) }]}>
                <Text style={styles.statusText}>{user.status}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.violationInfo}>
            <View style={styles.violationItem}>
              <Ionicons name="warning" size={16} color="#FF6B6B" />
              <Text style={styles.violationText}>{user.violations} violations</Text>
            </View>
            <View style={styles.violationItem}>
              <Ionicons name="time" size={16} color="#999999" />
              <Text style={styles.violationText}>Last: {user.lastViolation}</Text>
            </View>
            <Text style={styles.reasonText}>Reason: {user.reason}</Text>
          </View>
          
          <View style={styles.userActions}>
            <TouchableOpacity 
              style={[styles.actionBtn, styles.unblockBtn]}
              onPress={() => handleUserAction(user, 'unblock')}
            >
              <Ionicons name="unlock" size={16} color="#FFFFFF" />
              <Text style={styles.actionText}>Unblock</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, styles.extendBtn]}
              onPress={() => handleUserAction(user, 'extend')}
            >
              <Ionicons name="time" size={16} color="#FFFFFF" />
              <Text style={styles.actionText}>Extend</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, styles.historyBtn]}
              onPress={() => handleUserAction(user, 'history')}
            >
              <Ionicons name="list" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderChatRooms = () => (
    <View style={styles.contentList}>
      {moderationData.chatRooms
        .filter(room => room.name.toLowerCase().includes(searchText.toLowerCase()))
        .map(room => (
        <View key={room.id} style={styles.roomCard}>
          <View style={styles.roomHeader}>
            <View style={styles.roomInfo}>
              <Ionicons name="chatbubbles" size={24} color="#4ECDC4" />
              <View style={styles.roomDetails}>
                <Text style={styles.roomName}>{room.name}</Text>
                <Text style={styles.roomMembers}>{room.members} members</Text>
                <Text style={styles.lastActivity}>Active: {room.lastActivity}</Text>
              </View>
            </View>
            
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(room.status) }]}>
                <Text style={styles.statusText}>{room.status}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.moderatorsList}>
            <Text style={styles.moderatorsLabel}>Moderators:</Text>
            {room.moderators.map((moderator, index) => (
              <Text key={index} style={styles.moderatorName}>{moderator}</Text>
            ))}
          </View>
          
          <View style={styles.roomSettings}>
            <View style={styles.settingItem}>
              <Ionicons 
                name={room.settings.allowFiles ? "checkmark-circle" : "close-circle"} 
                size={16} 
                color={room.settings.allowFiles ? "#6BCF7F" : "#FF6B6B"} 
              />
              <Text style={styles.settingText}>File Sharing</Text>
            </View>
            <View style={styles.settingItem}>
              <Ionicons 
                name={room.settings.allowLinks ? "checkmark-circle" : "close-circle"} 
                size={16} 
                color={room.settings.allowLinks ? "#6BCF7F" : "#FF6B6B"} 
              />
              <Text style={styles.settingText}>Links</Text>
            </View>
            <View style={styles.settingItem}>
              <View style={[
                styles.moderationBadge, 
                { backgroundColor: getModerationLevelColor(room.settings.moderationLevel) }
              ]}>
                <Text style={styles.moderationText}>{room.settings.moderationLevel}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.roomActions}>
            <TouchableOpacity 
              style={[styles.actionBtn, styles.settingsBtn]}
              onPress={() => handleRoomAction(room, 'settings')}
            >
              <Ionicons name="settings" size={16} color="#FFFFFF" />
              <Text style={styles.actionText}>Settings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, styles.moderateBtn]}
              onPress={() => handleRoomAction(room, 'moderate')}
            >
              <Ionicons name="shield" size={16} color="#FFFFFF" />
              <Text style={styles.actionText}>Moderate</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, styles.membersBtn]}
              onPress={() => handleRoomAction(room, 'members')}
            >
              <Ionicons name="people" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'messages': return renderFlaggedMessages();
      case 'users': return renderBlockedUsers();
      case 'rooms': return renderChatRooms();
      default: return renderFlaggedMessages();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#FF6B6B', '#FF8E53']}
        style={styles.header}
      >
        <Ionicons name="shield-checkmark" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>Chat Moderation</Text>
        <Text style={styles.headerSubtitle}>
          Monitor and manage chat communications
        </Text>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {moderationStats.map((stat, index) => (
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
          style={[styles.tab, activeTab === 'messages' && styles.activeTab]}
          onPress={() => setActiveTab('messages')}
        >
          <Ionicons name="flag" size={18} color={activeTab === 'messages' ? '#FFFFFF' : '#FF6B6B'} />
          <Text style={[styles.tabText, activeTab === 'messages' && styles.activeTabText]}>Messages</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'users' && styles.activeTab]}
          onPress={() => setActiveTab('users')}
        >
          <Ionicons name="ban" size={18} color={activeTab === 'users' ? '#FFFFFF' : '#FF6B6B'} />
          <Text style={[styles.tabText, activeTab === 'users' && styles.activeTabText]}>Blocked</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'rooms' && styles.activeTab]}
          onPress={() => setActiveTab('rooms')}
        >
          <Ionicons name="chatbubbles" size={18} color={activeTab === 'rooms' ? '#FFFFFF' : '#FF6B6B'} />
          <Text style={[styles.tabText, activeTab === 'rooms' && styles.activeTabText]}>Rooms</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#666666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages, users, or rooms..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {renderContent()}
      </ScrollView>

      {/* Message Details Modal */}
      <Modal
        visible={showMessageModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowMessageModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Message Details</Text>
              <TouchableOpacity onPress={() => setShowMessageModal(false)}>
                <Ionicons name="close" size={24} color="#999999" />
              </TouchableOpacity>
            </View>
            
            {selectedMessage && (
              <View style={styles.modalBody}>
                <Text style={styles.modalUser}>{selectedMessage.user}</Text>
                <Text style={styles.modalRoom}>{selectedMessage.room}</Text>
                <Text style={styles.modalTimestamp}>{selectedMessage.timestamp}</Text>
                <Text style={styles.modalMessage}>{selectedMessage.message}</Text>
                <Text style={styles.modalReason}>Reported for: {selectedMessage.reason}</Text>
                <Text style={styles.modalReports}>{selectedMessage.reports} reports</Text>
              </View>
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
    backgroundColor: '#FF6B6B',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B6B',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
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
  content: {
    flex: 1,
  },
  contentList: {
    padding: 20,
  },
  messageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  userInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B6B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  messageDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  roomName: {
    fontSize: 12,
    color: '#4ECDC4',
    marginTop: 2,
  },
  timestamp: {
    fontSize: 11,
    color: '#999999',
    marginTop: 2,
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  reportsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  reportsText: {
    fontSize: 10,
    color: '#FF6B6B',
    marginLeft: 2,
    fontWeight: 'bold',
  },
  messageContent: {
    marginBottom: 10,
  },
  messageText: {
    fontSize: 13,
    color: '#2C2C2C',
    marginBottom: 6,
    lineHeight: 18,
  },
  reasonText: {
    fontSize: 11,
    color: '#FF6B6B',
    fontStyle: 'italic',
  },
  messageActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 10,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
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
  approveBtn: {
    backgroundColor: '#6BCF7F',
  },
  deleteBtn: {
    backgroundColor: '#FF6B6B',
  },
  warnBtn: {
    backgroundColor: '#FFD93D',
  },
  detailsBtn: {
    backgroundColor: '#45B7D1',
    minWidth: 35,
  },
  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  userDetails: {
    flex: 1,
  },
  userEmail: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  blockDate: {
    fontSize: 11,
    color: '#999999',
    marginTop: 2,
  },
  violationInfo: {
    marginBottom: 10,
  },
  violationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  violationText: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 6,
  },
  userActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 10,
  },
  unblockBtn: {
    backgroundColor: '#6BCF7F',
  },
  extendBtn: {
    backgroundColor: '#FFD93D',
  },
  historyBtn: {
    backgroundColor: '#45B7D1',
    minWidth: 35,
  },
  roomCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  roomInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  roomDetails: {
    flex: 1,
    marginLeft: 12,
  },
  roomMembers: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  lastActivity: {
    fontSize: 11,
    color: '#999999',
    marginTop: 2,
  },
  moderatorsList: {
    marginBottom: 10,
  },
  moderatorsLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  moderatorName: {
    fontSize: 11,
    color: '#4ECDC4',
    marginBottom: 2,
  },
  roomSettings: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 10,
    color: '#666666',
    marginLeft: 4,
  },
  moderationBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  moderationText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  roomActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 10,
  },
  settingsBtn: {
    backgroundColor: '#45B7D1',
  },
  moderateBtn: {
    backgroundColor: '#FF6B6B',
  },
  membersBtn: {
    backgroundColor: '#4ECDC4',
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
    width: '90%',
    maxHeight: '80%',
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
    paddingVertical: 10,
  },
  modalUser: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 5,
  },
  modalRoom: {
    fontSize: 14,
    color: '#4ECDC4',
    marginBottom: 5,
  },
  modalTimestamp: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 15,
  },
  modalMessage: {
    fontSize: 14,
    color: '#2C2C2C',
    lineHeight: 20,
    marginBottom: 15,
    backgroundColor: '#F8F8F8',
    padding: 10,
    borderRadius: 8,
  },
  modalReason: {
    fontSize: 12,
    color: '#FF6B6B',
    marginBottom: 5,
  },
  modalReports: {
    fontSize: 12,
    color: '#999999',
  },
});
