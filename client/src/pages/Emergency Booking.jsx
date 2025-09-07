import React, { useState, useEffect } from 'react';

const EmergencyBooking = () => {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Fetch available doctors
        const fetchDoctors = async () => {
            const response = await fetch('/api/doctors');
            const data = await response.json();
            setDoctors(data);
        };
        fetchDoctors();
    }, []);

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!selectedDoctor || !selectedDate) {
            setMessage('Please select a doctor and a date.');
            return;
        }

        try {
            const response = await fetch('/api/emergency/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    patientId: '12345', // Replace with logged-in patient ID
                    doctorId: selectedDoctor,
                    selectedDate,
                }),
            });

            const result = await response.json();
            if (response.ok) {
                setMessage(`Success: ${result.message}`);
            } else {
                setMessage(`Error: ${result.message}`);
            }
        } catch (error) {
            setMessage('An error occurred. Please try again.');
        }
    };

    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(new Date().setDate(new Date().getDate() + 1))
        .toISOString()
        .split('T')[0];

    return (
        <div>
            <h2>Emergency Appointment Booking</h2>
            <form onSubmit={handleBooking}>
                <label htmlFor="doctor">Select Doctor:</label>
                <select
                    id="doctor"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    required
                >
                    <option value="">-- Choose a Doctor --</option>
                    {doctors.map((doctor) => (
                        <option key={doctor._id} value={doctor._id}>
                            {doctor.name}
                        </option>
                    ))}
                </select>

                <label htmlFor="date">Select Date:</label>
                <select
                    id="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    required
                >
                    <option value="">-- Choose a Date --</option>
                    <option value={today}>Today</option>
                    <option value={tomorrow}>Tomorrow</option>
                </select>

                <button type="submit">Book Appointment</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
};

export default EmergencyBooking;
