// dummyData.js - Add this to your existing dummyData file

export const dummyData = {
  user: {
    name: 'Rizkie Buddy',
    email: 'Rizkiebuddy@gmail.com',
    avatar: null
  },
  
  cctv: {
    ruangDepan: {
      status: 'active',
      recording: false,
      lastUpdate: '2024-01-15 08:30:00'
    },
    ruangBelakang: {
      status: 'active', 
      recording: true,
      lastUpdate: '2024-01-15 08:30:00'
    }
  },

  devices: [
    {
      id: 1,
      name: 'Smart Lock Pintu Utama',
      type: 'Smart Lock',
      status: 'Locked',
      battery: 85,
      lastUpdate: '2024-01-15 08:00:00'
    },
    {
      id: 2,
      name: 'Motion Sensor Ruang Tamu',
      type: 'Motion Sensor', 
      status: 'Active',
      battery: 92,
      lastUpdate: '2024-01-15 07:45:00'
    },
    {
      id: 3,
      name: 'Smoke Detector Dapur',
      type: 'Smoke Detector',
      status: 'Normal',
      battery: 78,
      lastUpdate: '2024-01-15 07:30:00'
    },
    {
      id: 4,
      name: 'Window Sensor Kamar',
      type: 'Window Sensor',
      status: 'Closed',
      battery: 65,
      lastUpdate: '2024-01-15 06:00:00'
    }
  ],

  // NEW: Emergency Call Data
  emergencyContacts: {
    quickAccess: [
      {
        id: 'police',
        name: 'Police',
        number: '110',
        icon: '🚔',
        description: 'Emergency police services',
        priority: 1,
        available24h: true
      },
      {
        id: 'medical',
        name: 'Fire/Medical',
        number: '119',
        icon: '🚑',
        description: 'Fire department & medical emergency',
        priority: 1,
        available24h: true
      }
    ],
    
    contacts: [
      {
        id: 1,
        name: 'Building Security',
        number: '081987654321',
        icon: '🛡️',
        description: 'Building security office',
        priority: 2,
        available24h: true,
        location: 'Ground Floor - Security Post',
        responseTime: '2-3 minutes'
      },
      {
        id: 2,
        name: 'Family Emergency',
        number: '085117351120',
        icon: '👨‍👩‍👧‍👦',
        description: 'Primary family contact',
        priority: 3,
        available24h: true,
        relationship: 'Spouse',
        responseTime: '10-15 minutes'
      },
      {
        id: 3,
        name: 'Police',
        number: '110',
        icon: '🚔',
        description: 'Trusted neighbor contact',
        priority: 4,
        available24h: false,
        availableHours: '06:00 - 22:00',
        responseTime: '1-2 minutes'
      },
      {
        id: 4,
        name: 'Hospital Nearby',
        number: '119',
        icon: '🏥',
        description: 'Rumah Sakit ABC - Emergency Room',
        priority: 2,
        available24h: true,
        location: 'Jl. Kesehatan No. 123',
        distance: '2.5 km'
      }
    ],

    lastCalled: {
      contact: 'Building Security',
      number: '081234567890',
      timestamp: '2024-01-14 23:45:00',
      duration: '2 minutes',
      reason: 'Suspicious activity reported'
    },

    emergencySettings: {
      autoCallPolice: false,
      sendLocationSMS: true,
      notifyAllContacts: false,
      emergencyCode: '1234'
    }
  },

  smartMeter: {
    electricity: {
      usage: 125.5,
      unit: 'kWh',
      cost: 187250,
      status: 'normal'
    },
    water: {
      usage: 15.2,
      unit: 'm³',
      cost: 45600,
      status: 'normal'
    },
    gas: {
      usage: 8.7,
      unit: 'm³', 
      cost: 52200,
      status: 'warning'
    }
  },

  notifications: [
    {
      id: 1,
      type: 'motion',
      title: 'Motion Detected',
      message: 'Movement detected in living room',
      timestamp: '07:45',
      priority: 'high',
      icon: '⚠️',
      read: false
    },
    {
      id: 2,
      type: 'security',
      title: 'Smart Lock Status',
      message: 'Front door has been locked',
      timestamp: '07:30',
      priority: 'medium',
      icon: '🔒',
      read: true
    },
    {
      id: 3,
      type: 'battery',
      title: 'Low Battery Warning',
      message: 'Window sensor battery is below 70%',
      timestamp: '07:15',
      priority: 'high',
      icon: '🔋',
      read: false
    },
    {
      id: 4,
      type: 'system',
      title: 'System Update',
      message: 'Smart home system updated successfully',
      timestamp: '06:00',
      priority: 'low',
      icon: '✅',
      read: true
    }
  ]
};