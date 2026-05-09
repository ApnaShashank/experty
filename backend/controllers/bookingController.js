const Booking = require('../models/Booking');
const Expert = require('../models/Expert');

const createBooking = async (req, res) => {
  try {
    const { expert, name, email, phone, date, timeSlot, notes } = req.body;
    
    // Check for double booking
    const isDoubleBooked = await Booking.findOne({ expert, date, timeSlot });
    if (isDoubleBooked) {
      return res.status(400).json({ message: 'This slot has already been booked. Please choose another.' });
    }

    const newBooking = new Booking({
      expert,
      name, email, phone, date, timeSlot, notes,
      status: 'pending'
    });

    await newBooking.save();
    
    // Populate expert details before sending response
    const populatedBooking = await Booking.findById(newBooking._id).populate('expert');
    
    // Emit socket event to notify other clients
    req.io.emit('slotBooked', { expertId: expert, date, timeSlot });

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const { email } = req.query;
    const query = email ? { email } : {};
    const bookings = await Booking.find(query).populate('expert');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate('expert');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createBooking, getBookings, updateBookingStatus };

