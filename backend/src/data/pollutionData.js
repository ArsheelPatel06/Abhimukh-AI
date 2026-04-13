/**
 * pollutionData.js
 * -----------------
 * Mock dataset generator for major Indian cities.
 * Serves as the database mock for the backend.
 */

const now = Date.now();
const getPastTime = (hoursAgo) => new Date(now - hoursAgo * 3600000).toISOString();

// Helper to generate random coordinates within a small radius (~10-20km) around a central point
const randomOffset = (baseLat, baseLng, offsetDeg = 0.15) => ({
  latitude: baseLat + (Math.random() * offsetDeg * 2 - offsetDeg),
  longitude: baseLng + (Math.random() * offsetDeg * 2 - offsetDeg)
});

const generatePoints = (cityLat, cityLng, profiles, count) => {
  const points = [];
  const typeNames = {
    traffic: ['NH-48 Corridor', 'Central Arterial Road', 'Downtown Intersection', 'Expressway Toll Plaza', 'Ring Road Sector'],
    construction: ['Metro Line Ext.', 'High-Rise Dev Site', 'Commercial Complex Build', 'Stadium Renovation', 'Bridge Overpass Work'],
    biomass: ['Agricultural Field', 'Municipal Waste Dump', 'Suburban Brush Fire', 'Crop Stubble Zone', 'Forest Periphery'],
    industry: ['Chemical Plant Zone', 'Steel Manufacturing', 'Textile Dyeing Unit', 'Automotive Assembly Belt', 'Heavy Machinery Park'],
    administrative: ['City Hall Sector', 'State Assembly Area', 'Govt Secretariat', 'High Security Zone'],
    residential: ['Urban Housing Society', 'Suburban Blocks', 'Downtown Apartments'],
    infrastructure: ['Power Grid Station', 'Water Treatment Plant', 'Telecom Hub'],
    healthcare: ['General Hospital Sector', 'Medical Research Lab', 'Quarantine Facility'],
    commercial: ['City Tech Park', 'Central Shopping District', 'Financial Hub']
  };

  const genericImages = [
    'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1545601445-4d6a0a0565f0?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518623489648-a173ef7824f3?w=800&q=80&auto=format&fit=crop'
  ];

  for (let i = 0; i < count; i++) {
    const profile = profiles[Math.floor(Math.random() * profiles.length)];
    const coords = randomOffset(cityLat, cityLng);
    const severities = profile.highProb ? ['medium', 'high', 'high'] : ['low', 'low', 'medium', 'high'];
    const severity = severities[Math.floor(Math.random() * severities.length)];
    const hoursAgo = Math.random() * 72;
    
    const possibleNames = typeNames[profile.type] || ['Unknown Sector'];
    const name = possibleNames[Math.floor(Math.random() * possibleNames.length)];
    
    let image = genericImages[Math.floor(Math.random() * genericImages.length)];
    if (profile.type === 'residential') {
      const resImages = ['/images/residential.png', '/images/residential1.png'];
      image = resImages[Math.floor(Math.random() * resImages.length)];
    }

    points.push({
      id: `gen-${Math.random().toString(36).substr(2, 9)}`,
      type: profile.type,
      name: name,
      imageUrl: image,
      latitude: coords.latitude,
      longitude: coords.longitude,
      severity: severity,
      timestamp: getPastTime(hoursAgo),
    });
  }
  return points;
};

// Major Indian Cities and their typical pollution profiles for mock data
const CITY_PROFILES = {
  // Delhi - Known for severe winter biomass (stubble burning), extreme traffic, and construction
  delhi: {
    lat: 28.6139,
    lng: 77.2090,
    pointCount: 120, // High density
    profiles: [
      { type: 'biomass', highProb: true },
      { type: 'traffic', highProb: true },
      { type: 'construction', highProb: true },
      { type: 'industry', highProb: false },
      { type: 'residential', highProb: true }
    ]
  },
  // Mumbai - Coastal, massive infrastructure construction, heavy traffic
  mumbai: {
    lat: 19.0760,
    lng: 72.8777,
    pointCount: 100,
    profiles: [
      { type: 'construction', highProb: true },
      { type: 'traffic', highProb: true },
      { type: 'industry', highProb: false },
      { type: 'residential', highProb: true },
      { type: 'biomass', highProb: false }
    ]
  },
  // Bangalore - Infamous traffic and continuous IT park constructions
  bangalore: {
    lat: 12.9716,
    lng: 77.5946,
    pointCount: 80,
    profiles: [
      { type: 'traffic', highProb: true },
      { type: 'construction', highProb: true },
      { type: 'industry', highProb: false }
    ]
  },
  // Chennai - Heavy industries and auto manufacturing lines
  chennai: {
    lat: 13.0827,
    lng: 80.2707,
    pointCount: 70,
    profiles: [
      { type: 'industry', highProb: true },
      { type: 'traffic', highProb: false },
      { type: 'construction', highProb: false }
    ]
  },
  // Kolkata - High density traffic, older industrial zones
  kolkata: {
    lat: 22.5726,
    lng: 88.3639,
    pointCount: 75,
    profiles: [
      { type: 'traffic', highProb: true },
      { type: 'industry', highProb: true },
      { type: 'biomass', highProb: false }
    ]
  },
  // Hyderabad - Rapid construction and traffic
  hyderabad: {
    lat: 17.3850,
    lng: 78.4867,
    pointCount: 60,
    profiles: [
      { type: 'traffic', highProb: true },
      { type: 'construction', highProb: true }
    ]
  },
  // Pune - Traffic and industrial belts
  pune: {
    lat: 18.5204,
    lng: 73.8567,
    pointCount: 50,
    profiles: [
      { type: 'traffic', highProb: false },
      { type: 'industry', highProb: true },
      { type: 'construction', highProb: false }
    ]
  },
  // Ahmedabad - Heavy manufacturing and construction
  ahmedabad: {
    lat: 23.0225,
    lng: 72.5714,
    pointCount: 65,
    profiles: [
      { type: 'industry', highProb: true },
      { type: 'construction', highProb: true },
      { type: 'traffic', highProb: false }
    ]
  }
};

let pollutionData = [];

// Generate combined dataset across all cities
Object.values(CITY_PROFILES).forEach(city => {
  const cityPoints = generatePoints(city.lat, city.lng, city.profiles, city.pointCount);
  pollutionData = pollutionData.concat(cityPoints);
});

module.exports = pollutionData;
