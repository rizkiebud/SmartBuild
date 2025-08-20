import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet, // Added missing import
} from 'react-native';

// Import komponen dari folder yang sama (tanpa ./components/)
import CCTVCard from './CCTVCard';
import DeviceStatus from './DeviceStatus';
import SmartMeterCard from './SmartMeterCard';
import EmergencyCall from './EmergencyCall';
import NotificationCard from './NotificationCard';

// Import data dan styles
import { dummyData } from '../data/dummyData';
// Removed import of DashboardStyles since we're defining styles locally

const Dashboard = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('home');

  const handleLogout = () => {
    navigation.replace('Login');
  };

  const handleEmergencyCall = () => {
    // Handle emergency call logic - now handled by EmergencyCall component
    console.log('Emergency call triggered from Dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        {/* Header - Fixed the corrupted JSX */}
        <View style={styles.header}>
          <Text style={styles.userName}>{dummyData?.user?.name || 'User'}</Text>
        </View>

        {/* Alert Banner */}
        <View style={styles.alertBanner}>
          <Text style={styles.alertMessage}>
            Terdeteksi! Pergerakan, Cek sekarang!
          </Text>
        </View>

        {/* CCTV Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CCTV</Text>
          <View style={styles.cctvGrid}>
            <CCTVCard
              title="CCTV Ruang Depan"
              status={dummyData?.cctv?.ruangDepan?.status || 'active'}
              recording={dummyData?.cctv?.ruangDepan?.recording || false}
            />
            <CCTVCard
              title="CCTV Ruang Belakang"
              status={dummyData?.cctv?.ruangBelakang?.status || 'active'}
              recording={dummyData?.cctv?.ruangBelakang?.recording || true}
            />
          </View>
        </View>

        {/* Device Status Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Device Status</Text>
          <DeviceStatus devices={dummyData?.devices || []} />
        </View>

        {/* Emergency Call Section - Only one emergency button */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Call</Text>
          <EmergencyCall 
            emergencyData={dummyData?.emergencyContacts || {}}
            onPress={handleEmergencyCall} 
          />
        </View>

        {/* Smart Meter Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Smart Meter</Text>
          <SmartMeterCard meterData={dummyData?.smartMeter || {}} />
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Notifications</Text>
          <NotificationCard notifications={dummyData?.notifications || []} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#2196F3',
    padding: 16,
    borderRadius: 12,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  logoutText: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  alertBanner: {
    backgroundColor: '#FF5722',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  alertMessage: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  cctvGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
});

export default Dashboard;