import React from 'react';
import { View, Text } from 'react-native';
import { SmartMeterStyles } from '../styles/componenStyles';

const SmartMeterCard = ({ meterData = {} }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const meterItems = [
    {
      key: 'electricity',
      title: 'Electricity',
      icon: '⚡',
      color: '#FF9800',
      data: meterData.electricity,
    },
    {
      key: 'water',
      title: 'Water',
      icon: '💧',
      color: '#2196F3',
      data: meterData.water,
    },
    {
      key: 'gas',
      title: 'Gas',
      icon: '🔥',
      color: '#F44336',
      data: meterData.gas,
    },
  ];

  return (
    <View style={SmartMeterStyles.container}>
      <View style={SmartMeterStyles.meterGrid}>
        {meterItems.map((item) => (
          <View key={item.key} style={SmartMeterStyles.meterItem}>
            <View style={[SmartMeterStyles.meterIcon, { backgroundColor: item.color }]}>
              <Text style={{ fontSize: 18 }}>{item.icon}</Text>
            </View>
            
            <Text style={SmartMeterStyles.meterTitle}>{item.title}</Text>
            
            <Text style={SmartMeterStyles.meterValue}>
              {item.data?.usage || 0}
            </Text>
            
            <Text style={SmartMeterStyles.meterUnit}>
              {item.data?.unit || 'unit'}
            </Text>
            
            {item.data?.cost && (
              <Text style={SmartMeterStyles.meterCost}>
                {formatCurrency(item.data.cost)}
              </Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default SmartMeterCard;