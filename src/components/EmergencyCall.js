import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert, Linking } from 'react-native';

const EmergencyCall = ({ emergencyData, onPress }) => {
  // Use data from props or fallback to default
  const quickAccessContacts = emergencyData?.quickAccess || [
    { id: 'police', name: 'Police', number: '110', icon: '🚔', description: 'Emergency police services' },
    { id: 'medical', name: 'Fire/Medical', number: '119', icon: '🚑', description: 'Fire department & medical emergency' }
  ];

  const emergencyContacts = emergencyData?.contacts || [
    { id: 1, name: 'Security Guard', number: '081234567890', icon: '🛡️', description: 'Building security' },
    { id: 2, name: 'Family Contact', number: '085117351120', icon: '👨‍👩‍👧‍👦', description: 'Emergency family contact' }
  ];

  const lastCalled = emergencyData?.lastCalled;

  const makePhoneCall = (phoneNumber, contactName) => {
    const phoneUrl = `tel:${phoneNumber}`;
    
    Alert.alert(
      "Call Confirmation",
      `Do you want to call ${contactName} (${phoneNumber})?`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Call Now",
          onPress: () => {
            Linking.canOpenURL(phoneUrl)
              .then((supported) => {
                if (supported) {
                  return Linking.openURL(phoneUrl);
                } else {
                  Alert.alert("Error", "Phone calls are not supported on this device");
                }
              })
              .catch((err) => {
                console.error('Error making phone call:', err);
                Alert.alert("Error", "Failed to make phone call");
              });
          }
        }
      ]
    );

    // Call the parent onPress if provided
    if (onPress) {
      onPress();
    }
  };

  const handleQuickEmergency = () => {
    Alert.alert(
      "Quick Emergency Call",
      "Choose emergency service:",
      [
        ...quickAccessContacts.map(contact => ({
          text: `${contact.name} (${contact.number})`,
          onPress: () => makePhoneCall(contact.number, contact.name)
        })),
        {
          text: "Cancel",
          style: "cancel"
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Emergency Contacts List */}
      <View style={styles.contactsContainer}>
        {emergencyContacts.map((contact) => (
          <TouchableOpacity
            key={contact.id}
            style={styles.contactCard}
            onPress={() => makePhoneCall(contact.number, contact.name)}
          >
            <View style={styles.contactInfo}>
              <Text style={styles.contactIcon}>{contact.icon}</Text>
              <View style={styles.contactDetails}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactDescription}>{contact.description}</Text>
              </View>
            </View>
            <View style={styles.contactRight}>
              <Text style={styles.contactNumber}>{contact.number}</Text>
              <Text style={styles.callIcon}>📞</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickEmergencyButton: {
    backgroundColor: '#FF5722',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  quickEmergencyIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickEmergencyText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  quickEmergencySubtext: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  contactsContainer: {
    marginBottom: 16,
  },
  contactsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  contactCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  contactDetails: {
    flex: 1,
  },
  contactName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 2,
  },
  contactDescription: {
    fontSize: 12,
    color: '#666666',
  },
  contactRight: {
    alignItems: 'flex-end',
  },
  contactNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 2,
  },
  callIcon: {
    fontSize: 16,
  },
  emergencyInfo: {
    backgroundColor: '#FFF3E0',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  emergencyInfoText: {
    fontSize: 12,
    color: '#E65100',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default EmergencyCall;