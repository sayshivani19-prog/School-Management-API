const { pool } = require('../config/database');

/**
 * Calculate Haversine distance between two coordinates (in km)
 */
const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * POST /addSchool
 * Adds a new school to the database
 */
const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    const [result] = await pool.query(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name.trim(), address.trim(), parseFloat(latitude), parseFloat(longitude)]
    );

    return res.status(201).json({
      success: true,
      message: 'School added successfully',
      data: {
        id: result.insertId,
        name: name.trim(),
        address: address.trim(),
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      },
    });
  } catch (error) {
    console.error('Error adding school:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error while adding school',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * GET /listSchools
 * Returns all schools sorted by proximity to user's location
 */
const listSchools = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    const [schools] = await pool.query(
      'SELECT id, name, address, latitude, longitude, created_at FROM schools'
    );

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No schools found',
        data: [],
        total: 0,
        userLocation: { latitude: userLat, longitude: userLon },
      });
    }

    // Attach distance and sort
    const schoolsWithDistance = schools.map((school) => ({
      ...school,
      distance_km: parseFloat(
        haversineDistance(
          userLat,
          userLon,
          school.latitude,
          school.longitude
        ).toFixed(2)
      ),
    }));

    schoolsWithDistance.sort((a, b) => a.distance_km - b.distance_km);

    return res.status(200).json({
      success: true,
      message: 'Schools retrieved successfully',
      data: schoolsWithDistance,
      total: schoolsWithDistance.length,
      userLocation: { latitude: userLat, longitude: userLon },
    });
  } catch (error) {
    console.error('Error listing schools:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error while fetching schools',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

module.exports = { addSchool, listSchools };
