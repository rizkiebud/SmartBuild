import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

// Import Components
import Dashboard from '../components/Dashboard';
import CCTVCard from '../components/CCTVCard';
import DeviceStatus from '../components/DeviceStatus';
import NotificationCard from '../components/NotificationCard';
import SmartMeterCard from '../components/SmartMeterCard';

const AppNavigator = ({ user, onLogout, onEmergencyCall, dummyData }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} dummyData={dummyData} />;
      case 'cctv':
        return (
          <ScrollView style={styles.content}>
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
          </ScrollView>
        );
      case 'devices':
        return (
          <ScrollView style={styles.content}>
            <DeviceStatus 
              devices={dummyData?.devices || []}
            />
          </ScrollView>
        );
      case 'notifications':
        return (
          <ScrollView style={styles.content}>
            <NotificationCard 
              notifications={dummyData?.notifications || []}
            />
          </ScrollView>
        );
      case 'smartmeter':
        return (
          <ScrollView style={styles.content}>
            <SmartMeterCard 
              meterData={dummyData?.smartMeter || {}}
            />
          </ScrollView>
        );
      default:
        return <Dashboard user={user} dummyData={dummyData} />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Emergency Call Button */}
      
      {/* Main Content */}
      <View style={styles.mainContent}>
        {renderContent()}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'dashboard' && styles.activeNavItem]}
          onPress={() => setActiveTab('dashboard')}
        >
          <Text style={[styles.navText, activeTab === 'dashboard' && styles.activeNavText]}>
            Dashboard
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'cctv' && styles.activeNavItem]}
          onPress={() => setActiveTab('cctv')}
        >
          <Text style={[styles.navText, activeTab === 'cctv' && styles.activeNavText]}>
            CCTV
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'devices' && styles.activeNavItem]}
          onPress={() => setActiveTab('devices')}
        >
          <Text style={[styles.navText, activeTab === 'devices' && styles.activeNavText]}>
            Devices
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'notifications' && styles.activeNavItem]}
          onPress={() => setActiveTab('notifications')}
        >
          <Text style={[styles.navText, activeTab === 'notifications' && styles.activeNavText]}>
            Alerts
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'smartmeter' && styles.activeNavItem]}
          onPress={() => setActiveTab('smartmeter')}
        >
          <Text style={[styles.navText, activeTab === 'smartmeter' && styles.activeNavText]}>
            Meter
          </Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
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
  mainContent: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  activeNavItem: {
    backgroundColor: '#2196F3',
  },
  navText: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
  },
  activeNavText: {
    color: '#FFFFFF',
  },
  logoutButton: {
    backgroundColor: '#F44336',
    margin: 16,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AppNavigator;