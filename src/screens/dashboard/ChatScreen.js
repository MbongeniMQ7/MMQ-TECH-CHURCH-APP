import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ChatScreen() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [loginCredentials, setLoginCredentials] = useState({ username: '', password: '' });

  const chatRooms = [
    {
      id: 1,
      name: 'AFMA Chat',
      description: 'Chat platform for those with the app',
      type: 'public',
      icon: 'people',
      color: '#32CD32',
      gradient: ['#32CD32', '#90EE90'],
      members: '2.4k',
      status: 'open',
      access: 'app_user',
    },
    {
      id: 2,
      name: 'Choiristers Forum',
      description: 'For choir directors and choir members only',
      type: 'restricted',
      icon: 'musical-notes',
      color: '#FF6347',
      gradient: ['#FF6347', '#FF7F50'],
      members: '147',
      status: 'login_required',
      access: 'choir_member',
    },
    {
      id: 3,
      name: 'Pastors Chat Room',
      description: 'Facilitates chat between congregants and Pastor',
      type: 'moderated',
      icon: 'person',
      color: '#4169E1',
      gradient: ['#4169E1', '#6495ED'],
      members: '89',
      status: 'request_access',
      access: 'pastor_approval',
    },
    {
      id: 4,
      name: 'Overseer Chat Room',
      description: 'Access granted through Pastor approval',
      type: 'exclusive',
      icon: 'shield-checkmark',
      color: '#8B4513',
      gradient: ['#8B4513', '#A0522D'],
      members: '23',
      status: 'waiting_approval',
      access: 'overseer_approval',
    },
  ];

  const handleChatAccess = (chat) => {
    switch (chat.access) {
      case 'app_user':
        setSelectedChat(chat);
        break;
      case 'choir_member':
        Alert.alert(
          'Login Required',
          'Please enter your choir member credentials to access this forum.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Login', onPress: () => showLoginModal(chat) }
          ]
        );
        break;
      case 'pastor_approval':
        Alert.alert(
          'Request Access',
          'This chat room requires Pastor approval. Would you like to send a request?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Send Request', onPress: () => sendAccessRequest(chat) }
          ]
        );
        break;
      case 'overseer_approval':
        Alert.alert(
          'Restricted Access',
          'This chat room is for Overseers only. Access requires special approval from the Pastor.',
          [{ text: 'OK' }]
        );
        break;
    }
  };

  const showLoginModal = (chat) => {
    // Here you would show a modal for login
    console.log(`Showing login modal for ${chat.name}`);
  };

  const sendAccessRequest = (chat) => {
    Alert.alert(
      'Request Sent',
      'Your access request has been sent to the Pastor. You will receive a notification when it\'s approved.',
      [{ text: 'OK' }]
    );
  };

  const renderChatRoomsList = () => (
    <ScrollView style={styles.content}>
      <Text style={styles.description}>
        Connect with fellow believers through our various chat platforms
      </Text>

      <View style={styles.chatRoomsList}>
        {chatRooms.map((chat) => (
          <TouchableOpacity
            key={chat.id}
            style={styles.chatCard}
            onPress={() => handleChatAccess(chat)}
          >
            <LinearGradient
              colors={chat.gradient}
              style={styles.chatGradient}
            >
              <View style={styles.chatHeader}>
                <View style={styles.chatIcon}>
                  <Ionicons name={chat.icon} size={30} color="#FFFFFF" />
                </View>
                <View style={styles.chatStatus}>
                  <View style={[styles.statusIndicator, 
                    chat.status === 'open' && styles.openStatus,
                    chat.status === 'login_required' && styles.loginStatus,
                    chat.status === 'request_access' && styles.requestStatus,
                    chat.status === 'waiting_approval' && styles.waitingStatus
                  ]} />
                </View>
              </View>

              <Text style={styles.chatName}>{chat.name}</Text>
              <Text style={styles.chatDescription}>{chat.description}</Text>

              <View style={styles.chatFooter}>
                <View style={styles.membersInfo}>
                  <Ionicons name="people" size={16} color="#FFFFFF" />
                  <Text style={styles.membersText}>{chat.members} members</Text>
                </View>
                
                <View style={styles.accessInfo}>
                  <Ionicons 
                    name={
                      chat.access === 'app_user' ? 'checkmark-circle' :
                      chat.access === 'choir_member' ? 'log-in' :
                      chat.access === 'pastor_approval' ? 'hand-left' :
                      'shield-checkmark'
                    } 
                    size={16} 
                    color="#FFFFFF" 
                  />
                  <Text style={styles.accessText}>
                    {
                      chat.access === 'app_user' ? 'Open' :
                      chat.access === 'choir_member' ? 'Login' :
                      chat.access === 'pastor_approval' ? 'Request' :
                      'Restricted'
                    }
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Chat Guidelines */}
      <View style={styles.guidelinesSection}>
        <Text style={styles.sectionTitle}>Chat Guidelines</Text>
        
        <View style={styles.guidelineCard}>
          <Ionicons name="heart" size={20} color="#D4AF37" />
          <Text style={styles.guidelineText}>
            Show love and respect to all members
          </Text>
        </View>
        
        <View style={styles.guidelineCard}>
          <Ionicons name="book" size={20} color="#D4AF37" />
          <Text style={styles.guidelineText}>
            Keep discussions biblically centered
          </Text>
        </View>
        
        <View style={styles.guidelineCard}>
          <Ionicons name="shield-checkmark" size={20} color="#D4AF37" />
          <Text style={styles.guidelineText}>
            Maintain appropriate language and behavior
          </Text>
        </View>
        
        <View style={styles.guidelineCard}>
          <Ionicons name="time" size={20} color="#D4AF37" />
          <Text style={styles.guidelineText}>
            Be patient and understanding with others
          </Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="help-circle" size={20} color="#4169E1" />
          <Text style={styles.actionText}>Chat Support</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="settings" size={20} color="#4169E1" />
          <Text style={styles.actionText}>Notification Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="flag" size={20} color="#4169E1" />
          <Text style={styles.actionText}>Report an Issue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderChatRoom = () => (
    <View style={styles.chatRoomContainer}>
      {/* Chat Header */}
      <View style={styles.chatRoomHeader}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setSelectedChat(null)}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.chatRoomTitle}>{selectedChat.name}</Text>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-vertical" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Messages Area */}
      <ScrollView style={styles.messagesContainer}>
        <View style={styles.messageBubble}>
          <Text style={styles.senderName}>Pastor John</Text>
          <Text style={styles.messageText}>
            Welcome everyone to today's discussion. Let's share testimonies of God's goodness.
          </Text>
          <Text style={styles.messageTime}>10:30 AM</Text>
        </View>
        
        <View style={[styles.messageBubble, styles.myMessage]}>
          <Text style={styles.messageText}>
            Praise the Lord! God has been faithful in my life this week.
          </Text>
          <Text style={styles.messageTime}>10:32 AM</Text>
        </View>
      </ScrollView>

      {/* Message Input */}
      <View style={styles.messageInputContainer}>
        <TextInput
          style={styles.messageInput}
          placeholder="Type your message..."
          placeholderTextColor="#999999"
          multiline
        />
        <TouchableOpacity style={styles.sendButton}>
          <Ionicons name="send" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      {!selectedChat && (
        <LinearGradient
          colors={['#FF6347', '#FF7F50']}
          style={styles.header}
        >
          <Ionicons name="chatbubbles" size={40} color="#FFFFFF" />
          <Text style={styles.headerTitle}>Chat Rooms</Text>
          <Text style={styles.headerSubtitle}>
            Connect and fellowship with the global MMQ community
          </Text>
        </LinearGradient>
      )}

      {selectedChat ? renderChatRoom() : renderChatRoomsList()}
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
  content: {
    flex: 1,
  },
  description: {
    fontSize: 14,
    color: '#666666',
    margin: 20,
    lineHeight: 20,
    textAlign: 'center',
  },
  chatRoomsList: {
    padding: 20,
  },
  chatCard: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  chatGradient: {
    padding: 20,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  chatIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 8,
  },
  chatStatus: {},
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  openStatus: {
    backgroundColor: '#32CD32',
  },
  loginStatus: {
    backgroundColor: '#FFD700',
  },
  requestStatus: {
    backgroundColor: '#FF6347',
  },
  waitingStatus: {
    backgroundColor: '#DC143C',
  },
  chatName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  chatDescription: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 16,
    marginBottom: 15,
  },
  chatFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  membersInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  membersText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 6,
  },
  accessInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accessText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 6,
    fontWeight: '600',
  },
  guidelinesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 15,
  },
  guidelineCard: {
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
  guidelineText: {
    fontSize: 14,
    color: '#2C2C2C',
    marginLeft: 15,
    flex: 1,
  },
  quickActions: {
    padding: 20,
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
  },
  actionText: {
    fontSize: 14,
    color: '#4169E1',
    marginLeft: 15,
    fontWeight: '600',
  },
  // Chat Room Styles
  chatRoomContainer: {
    flex: 1,
  },
  chatRoomHeader: {
    backgroundColor: '#FF6347',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    paddingTop: 50,
  },
  backButton: {
    marginRight: 15,
  },
  chatRoomTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  moreButton: {},
  messagesContainer: {
    flex: 1,
    padding: 20,
  },
  messageBubble: {
    backgroundColor: '#E5E5EA',
    padding: 12,
    borderRadius: 18,
    marginBottom: 10,
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  myMessage: {
    backgroundColor: '#007AFF',
    alignSelf: 'flex-end',
  },
  senderName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 14,
    color: '#000000',
    lineHeight: 18,
  },
  messageTime: {
    fontSize: 10,
    color: '#666666',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  messageInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 20,
  },
});
