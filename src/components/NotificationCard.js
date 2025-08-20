import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { NotificationCardStyles } from '../styles/componenStyles';

const NotificationCard = ({ notifications = [] }) => {
  const getIconStyle = (type) => {
    switch (type) {
      case 'warning':
        return NotificationCardStyles.notificationIconWarning;
      case 'info':
        return NotificationCardStyles.notificationIconInfo;
      case 'success':
        return NotificationCardStyles.notificationIconSuccess;
      case 'error':
        return NotificationCardStyles.notificationIconError;
      default:
        return NotificationCardStyles.notificationIconInfo;
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      default:
        return 'ℹ️';
    }
  };

  const formatTime = (timestamp) => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return timestamp;
    }
  };

  // Show only recent notifications (max 5)
  const recentNotifications = notifications.slice(0, 5);

  return (
    <View style={NotificationCardStyles.container}>
      {recentNotifications.map((notification, index) => (
        <View 
          key={notification.id || index}
          style={[
            NotificationCardStyles.notificationItem,
            index === recentNotifications.length - 1 && { borderBottomWidth: 0 }
          ]}
        >
          <View style={[
            NotificationCardStyles.notificationIcon,
            getIconStyle(notification.type)
          ]}>
            <Text style={{ fontSize: 16 }}>
              {getIcon(notification.type)}
            </Text>
          </View>
          
          <View style={NotificationCardStyles.notificationContent}>
            <Text style={NotificationCardStyles.notificationTitle}>
              {notification.title}
            </Text>
            <Text style={NotificationCardStyles.notificationMessage}>
              {notification.message}
            </Text>
            <Text style={NotificationCardStyles.notificationTime}>
              {formatTime(notification.timestamp)}
            </Text>
          </View>
          
          {!notification.read && (
            <View style={NotificationCardStyles.unreadIndicator} />
          )}
        </View>
      ))}
      
      {recentNotifications.length === 0 && (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={NotificationCardStyles.notificationMessage}>
            No notifications
          </Text>
        </View>
      )}
    </View>
  );
};

export default NotificationCard;