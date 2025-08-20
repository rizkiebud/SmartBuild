// src/utils/phoneCall.js
import { Linking, Alert, Platform } from 'react-native';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';

export const makePhoneCall = async (phoneNumber) => {
  try {
    if (Platform.OS === 'android') {
      const permission = await request(PERMISSIONS.ANDROID.CALL_PHONE);
      if (permission === RESULTS.GRANTED) {
        Linking.openURL(`tel:${phoneNumber}`);
      } else {
        Alert.alert('Permission denied', 'Cannot make phone calls');
      }
    } else {
      Linking.openURL(`tel:${phoneNumber}`);
    }
  } catch (error) {
    console.error('Error making phone call:', error);
  }
};