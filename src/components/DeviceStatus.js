import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { DeviceStatusStyles } from '../styles/componenStyles';

const DeviceStatus = ({ devices = [] }) => {
  const getStatusStyle = (status) => {
    switch (status) {
      case 'active':
      case 'locked':
      case 'closed':
        return DeviceStatusStyles.statusActive;
      case 'normal':
        return DeviceStatusStyles.statusNormal;
      default:
        return DeviceStatusStyles.statusInactive;
    }
  };

  const getStatusText = (device) => {
    switch (device.status) {
      case 'active':
        return 'Active';
      case 'locked':
        return 'Locked';
      case 'closed':
        return 'Closed';
      case 'normal':
        return 'Normal';
      default:
        return 'Inactive';
    }
  };

  const getDeviceTypeText = (type) => {
    switch (type) {
      case 'lock':
        return 'Smart Lock';
      case 'sensor':
        return 'Motion Sensor';
      case 'smoke_detector':
        return 'Smoke Detector';
      case 'window_sensor':
        return 'Window Sensor';
      default:
        return 'Device';
    }
  };

  return (
    <View style={DeviceStatusStyles.container}>
      {devices.map((device, index) => (
        <View 
          key={device.id || index} 
          style={[
            DeviceStatusStyles.deviceItem,
            index === devices.length - 1 && { borderBottomWidth: 0 }
          ]}
        >
          <View style={DeviceStatusStyles.deviceInfo}>
            <Text style={DeviceStatusStyles.deviceName}>{device.name}</Text>
            <Text style={DeviceStatusStyles.deviceType}>
              {getDeviceTypeText(device.type)}
            </Text>
          </View>
          
          <View style={DeviceStatusStyles.deviceStatus}>
            <View style={[
              DeviceStatusStyles.statusBadge,
              getStatusStyle(device.status)
            ]}>
              <Text style={DeviceStatusStyles.statusText}>
                {getStatusText(device)}
              </Text>
            </View>
            
            {device.battery && (
              <Text style={DeviceStatusStyles.batteryText}>
                Battery: {device.battery}%
              </Text>
            )}
          </View>
        </View>
      ))}
      
      {devices.length === 0 && (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={DeviceStatusStyles.deviceType}>
            No devices found
          </Text>
        </View>
      )}
    </View>
  );
};

export default DeviceStatus;