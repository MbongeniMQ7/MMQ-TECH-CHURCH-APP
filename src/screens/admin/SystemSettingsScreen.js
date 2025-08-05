import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function SystemSettingsScreen() {
  const [settings, setSettings] = useState({
    // App Settings
    maintenanceMode: false,
    debugMode: false,
    analyticsEnabled: true,
    crashReporting: true,
    
    // User Settings
    userRegistration: true,
    emailVerification: true,
    socialLogin: true,
    guestAccess: true,
    
    // Content Settings
    autoModeration: true,
    contentApproval: false,
    allowComments: true,
    allowRatings: true,
    
    // Notification Settings
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    chatNotifications: true,
    
    // Security Settings
    twoFactorAuth: false,
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    passwordComplexity: true,
    
    // Chat Settings
    chatModeration: true,
    autoDeleteSpam: true,
    wordFilter: true,
    fileSharing: true,
    maxFileSize: 10,
    
    // Backup Settings
    autoBackup: true,
    backupFrequency: 'daily',
    retainBackups: 30,
    cloudBackup: true,
  });

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = () => {
    Alert.alert(
      'Save Settings',
      'Are you sure you want to save these changes?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Save', onPress: () => Alert.alert('Settings saved successfully!') }
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'This will reset all settings to default values. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: () => Alert.alert('Settings reset to defaults!') }
      ]
    );
  };

  const handleExportSettings = () => {
    setModalType('export');
    setShowModal(true);
  };

  const handleImportSettings = () => {
    setModalType('import');
    setShowModal(true);
  };

  const renderSettingItem = (title, subtitle, value, onPress, type = 'switch') => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {type === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onPress}
          trackColor={{ false: '#E0E0E0', true: '#4169E1' }}
          thumbColor={value ? '#FFFFFF' : '#FFFFFF'}
        />
      ) : (
        <TouchableOpacity onPress={onPress} style={styles.settingAction}>
          <Text style={styles.settingValue}>{value}</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
      )}
    </View>
  );

  const renderNumberInput = (title, value, onChangeText, unit = '') => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingTitle}>{title}</Text>
      </View>
      <View style={styles.numberInputContainer}>
        <TextInput
          style={styles.numberInput}
          value={value.toString()}
          onChangeText={onChangeText}
          keyboardType="numeric"
        />
        {unit && <Text style={styles.unitText}>{unit}</Text>}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#696969', '#808080']}
        style={styles.header}
      >
        <Ionicons name="settings" size={40} color="#FFFFFF" />
        <Text style={styles.headerTitle}>System Settings</Text>
        <Text style={styles.headerSubtitle}>
          Configure app behavior and preferences
        </Text>
      </LinearGradient>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleSaveSettings}>
          <Ionicons name="save" size={16} color="#FFFFFF" />
          <Text style={styles.actionText}>Save</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionBtn, styles.resetBtn]} onPress={handleResetSettings}>
          <Ionicons name="refresh" size={16} color="#FFFFFF" />
          <Text style={styles.actionText}>Reset</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionBtn, styles.exportBtn]} onPress={handleExportSettings}>
          <Ionicons name="download" size={16} color="#FFFFFF" />
          <Text style={styles.actionText}>Export</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionBtn, styles.importBtn]} onPress={handleImportSettings}>
          <Ionicons name="cloud-upload" size={16} color="#FFFFFF" />
          <Text style={styles.actionText}>Import</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* App Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="phone-portrait" size={20} color="#4169E1" />
            <Text style={styles.sectionTitle}>App Settings</Text>
          </View>
          
          {renderSettingItem(
            'Maintenance Mode',
            'Temporarily disable app access for maintenance',
            settings.maintenanceMode,
            (value) => handleSettingChange('maintenanceMode', value)
          )}
          
          {renderSettingItem(
            'Debug Mode',
            'Enable detailed logging for troubleshooting',
            settings.debugMode,
            (value) => handleSettingChange('debugMode', value)
          )}
          
          {renderSettingItem(
            'Analytics Tracking',
            'Collect usage analytics to improve the app',
            settings.analyticsEnabled,
            (value) => handleSettingChange('analyticsEnabled', value)
          )}
          
          {renderSettingItem(
            'Crash Reporting',
            'Automatically report app crashes',
            settings.crashReporting,
            (value) => handleSettingChange('crashReporting', value)
          )}
        </View>

        {/* User Management */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="people" size={20} color="#32CD32" />
            <Text style={styles.sectionTitle}>User Management</Text>
          </View>
          
          {renderSettingItem(
            'User Registration',
            'Allow new users to register',
            settings.userRegistration,
            (value) => handleSettingChange('userRegistration', value)
          )}
          
          {renderSettingItem(
            'Email Verification',
            'Require email verification for new accounts',
            settings.emailVerification,
            (value) => handleSettingChange('emailVerification', value)
          )}
          
          {renderSettingItem(
            'Social Login',
            'Enable login with Google, Facebook, etc.',
            settings.socialLogin,
            (value) => handleSettingChange('socialLogin', value)
          )}
          
          {renderSettingItem(
            'Guest Access',
            'Allow users to browse without registration',
            settings.guestAccess,
            (value) => handleSettingChange('guestAccess', value)
          )}
        </View>

        {/* Content Management */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="library" size={20} color="#FF6347" />
            <Text style={styles.sectionTitle}>Content Management</Text>
          </View>
          
          {renderSettingItem(
            'Auto Moderation',
            'Automatically filter inappropriate content',
            settings.autoModeration,
            (value) => handleSettingChange('autoModeration', value)
          )}
          
          {renderSettingItem(
            'Content Approval',
            'Require admin approval before publishing',
            settings.contentApproval,
            (value) => handleSettingChange('contentApproval', value)
          )}
          
          {renderSettingItem(
            'Allow Comments',
            'Enable comments on content',
            settings.allowComments,
            (value) => handleSettingChange('allowComments', value)
          )}
          
          {renderSettingItem(
            'Allow Ratings',
            'Enable content rating system',
            settings.allowRatings,
            (value) => handleSettingChange('allowRatings', value)
          )}
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="notifications" size={20} color="#9370DB" />
            <Text style={styles.sectionTitle}>Notifications</Text>
          </View>
          
          {renderSettingItem(
            'Push Notifications',
            'Send notifications to user devices',
            settings.pushNotifications,
            (value) => handleSettingChange('pushNotifications', value)
          )}
          
          {renderSettingItem(
            'Email Notifications',
            'Send notifications via email',
            settings.emailNotifications,
            (value) => handleSettingChange('emailNotifications', value)
          )}
          
          {renderSettingItem(
            'SMS Notifications',
            'Send notifications via SMS',
            settings.smsNotifications,
            (value) => handleSettingChange('smsNotifications', value)
          )}
          
          {renderSettingItem(
            'Chat Notifications',
            'Notify users of new chat messages',
            settings.chatNotifications,
            (value) => handleSettingChange('chatNotifications', value)
          )}
        </View>

        {/* Security */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-checkmark" size={20} color="#FF8C00" />
            <Text style={styles.sectionTitle}>Security</Text>
          </View>
          
          {renderSettingItem(
            'Two-Factor Authentication',
            'Require 2FA for admin accounts',
            settings.twoFactorAuth,
            (value) => handleSettingChange('twoFactorAuth', value)
          )}
          
          {renderNumberInput(
            'Session Timeout',
            settings.sessionTimeout,
            (value) => handleSettingChange('sessionTimeout', parseInt(value) || 30),
            'minutes'
          )}
          
          {renderNumberInput(
            'Max Login Attempts',
            settings.maxLoginAttempts,
            (value) => handleSettingChange('maxLoginAttempts', parseInt(value) || 5),
            'attempts'
          )}
          
          {renderSettingItem(
            'Password Complexity',
            'Enforce strong password requirements',
            settings.passwordComplexity,
            (value) => handleSettingChange('passwordComplexity', value)
          )}
        </View>

        {/* Chat Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="chatbubbles" size={20} color="#20B2AA" />
            <Text style={styles.sectionTitle}>Chat Settings</Text>
          </View>
          
          {renderSettingItem(
            'Chat Moderation',
            'Enable automatic chat moderation',
            settings.chatModeration,
            (value) => handleSettingChange('chatModeration', value)
          )}
          
          {renderSettingItem(
            'Auto Delete Spam',
            'Automatically delete spam messages',
            settings.autoDeleteSpam,
            (value) => handleSettingChange('autoDeleteSpam', value)
          )}
          
          {renderSettingItem(
            'Word Filter',
            'Filter inappropriate words in chat',
            settings.wordFilter,
            (value) => handleSettingChange('wordFilter', value)
          )}
          
          {renderSettingItem(
            'File Sharing',
            'Allow file sharing in chat rooms',
            settings.fileSharing,
            (value) => handleSettingChange('fileSharing', value)
          )}
          
          {renderNumberInput(
            'Max File Size',
            settings.maxFileSize,
            (value) => handleSettingChange('maxFileSize', parseInt(value) || 10),
            'MB'
          )}
        </View>

        {/* Backup Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="cloud" size={20} color="#4682B4" />
            <Text style={styles.sectionTitle}>Backup & Recovery</Text>
          </View>
          
          {renderSettingItem(
            'Auto Backup',
            'Automatically backup app data',
            settings.autoBackup,
            (value) => handleSettingChange('autoBackup', value)
          )}
          
          {renderSettingItem(
            'Backup Frequency',
            'How often to create backups',
            settings.backupFrequency,
            () => Alert.alert('Backup Frequency', 'Select backup frequency'),
            'action'
          )}
          
          {renderNumberInput(
            'Retain Backups',
            settings.retainBackups,
            (value) => handleSettingChange('retainBackups', parseInt(value) || 30),
            'days'
          )}
          
          {renderSettingItem(
            'Cloud Backup',
            'Store backups in cloud storage',
            settings.cloudBackup,
            (value) => handleSettingChange('cloudBackup', value)
          )}
        </View>

        {/* System Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={20} color="#666666" />
            <Text style={styles.sectionTitle}>System Information</Text>
          </View>
          
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>App Version:</Text>
              <Text style={styles.infoValue}>1.0.0</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Build Number:</Text>
              <Text style={styles.infoValue}>100</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Last Update:</Text>
              <Text style={styles.infoValue}>2024-08-01</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Database Version:</Text>
              <Text style={styles.infoValue}>2.1.0</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Modal for Import/Export */}
      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalType === 'export' ? 'Export Settings' : 'Import Settings'}
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Ionicons name="close" size={24} color="#999999" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalBody}>
              {modalType === 'export' ? (
                <View>
                  <Text style={styles.modalText}>
                    Export current settings as a backup file that can be imported later.
                  </Text>
                  <TouchableOpacity style={styles.modalButton}>
                    <Ionicons name="download" size={16} color="#FFFFFF" />
                    <Text style={styles.modalButtonText}>Download Settings File</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View>
                  <Text style={styles.modalText}>
                    Import settings from a previously exported file. This will overwrite current settings.
                  </Text>
                  <TouchableOpacity style={[styles.modalButton, styles.importButton]}>
                    <Ionicons name="cloud-upload" size={16} color="#FFFFFF" />
                    <Text style={styles.modalButtonText}>Choose Settings File</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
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
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4169E1',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 80,
    justifyContent: 'center',
  },
  resetBtn: {
    backgroundColor: '#FF6347',
  },
  exportBtn: {
    backgroundColor: '#32CD32',
  },
  importBtn: {
    backgroundColor: '#9370DB',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    borderRadius: 12,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginLeft: 10,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F8F8',
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C2C2C',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
  settingAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 14,
    color: '#4169E1',
    marginRight: 5,
  },
  numberInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  numberInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 14,
    color: '#2C2C2C',
    width: 60,
    textAlign: 'center',
  },
  unitText: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 8,
  },
  infoContainer: {
    padding: 15,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F8F8',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C2C2C',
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
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingBottom: 15,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  modalBody: {
    paddingVertical: 10,
  },
  modalText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4169E1',
    paddingVertical: 12,
    borderRadius: 8,
  },
  importButton: {
    backgroundColor: '#9370DB',
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
