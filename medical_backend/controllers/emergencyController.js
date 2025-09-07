const express = require('express');
const router = express.Router();
const { bookEmergencyAppointment, getEmergencyAppointments } = require('../controllers/emergencyController');

// Route to book an emergency appointment
router.post('/book', bookEmergencyAppointment);

// Route to fetch all emergency appointments (optional, for admin or doctors)
router.get('/list', getEmergencyAppointments);

module.exports = router;
