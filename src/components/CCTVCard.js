import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CCTVCardStyles } from '../styles/componenStyles';

const CCTVCard = ({ title, status, recording, onPress }) => {
  return (
    <TouchableOpacity style={CCTVCardStyles.container} onPress={onPress}>
      <Text style={CCTVCardStyles.title}>{title}</Text>
      
      {/* Status */}
      <View style={CCTVCardStyles.statusContainer}>
        <View style={[
          CCTVCardStyles.statusDot,
          status === 'active' ? CCTVCardStyles.statusActive : CCTVCardStyles.statusInactive
        ]} />
        <Text style={CCTVCardStyles.statusText}>
          {status === 'active' ? 'Online' : 'Offline'}
        </Text>
      </View>
      
      {/* Recording Status */}
      <View style={CCTVCardStyles.recordingContainer}>
        {recording && <View style={CCTVCardStyles.recordingDot} />}
        <Text style={CCTVCardStyles.recordingText}>
          {recording ? 'Recording' : 'Not Recording'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CCTVCard;