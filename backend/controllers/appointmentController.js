const Appointment = require('../models/Appointment');

const createAppointment = async (req, res) => {
  try {
    const { staff, service, date, startTime, endTime, totalAmount } = req.body;

    const appointment = new Appointment({
      user: req.user._id,
      staff,
      service,
      date,
      startTime,
      endTime,
      totalAmount
    });

    const createdAppointment = await appointment.save();
    res.status(201).json(createdAppointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id })
      .populate('staff')
      .populate('service');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createAppointment, getMyAppointments };
