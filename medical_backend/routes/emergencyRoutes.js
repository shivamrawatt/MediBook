const Appointment = require('../models/Appointment'); // Reuse existing Appointment model
const moment = require('moment');

// Controller to handle emergency appointment booking
exports.bookEmergencyAppointment = async (req, res) => {
    try {
        const { patientId, doctorId, selectedDate } = req.body;

        // Validate the date for "Today" or "Tomorrow"
        const today = moment().startOf('day');
        const tomorrow = moment().add(1, 'day').startOf('day');
        const validDates = [today.format('YYYY-MM-DD'), tomorrow.format('YYYY-MM-DD')];

        if (!validDates.includes(moment(selectedDate).format('YYYY-MM-DD'))) {
            return res.status(400).json({ message: "Only 'Today' and 'Tomorrow' are allowed for emergency bookings." });
        }

        // Check doctor availability
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        // Check existing appointments for the doctor on the selected date
        const appointments = await Appointment.find({
            doctorId,
            date: selectedDate,
        });

        if (appointments.length >= doctor.maxPatientsPerDay) {
            return res.status(400).json({ message: 'No slots available for this doctor on the selected date.' });
        }

        // Save emergency appointment
        const newAppointment = new Appointment({
            patientId,
            doctorId,
            date: selectedDate,
            isEmergency: true,
        });

        await newAppointment.save();
        res.status(201).json({ message: 'Emergency appointment booked successfully', appointment: newAppointment });
    } catch (error) {
        res.status(500).json({ message: 'Error booking emergency appointment', error: error.message });
    }
};

// Optional: Fetch emergency appointments
exports.getEmergencyAppointments = async (req, res) => {
    try {
        const emergencyAppointments = await Appointment.find({ isEmergency: true }).populate('doctorId').populate('patientId');
        res.status(200).json(emergencyAppointments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching emergency appointments', error: error.message });
    }
};
