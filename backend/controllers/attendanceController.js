// In backend/controllers/attendanceController.js
const Attendance = require('../models/Attendance');

// A helper function to get the start of the day
const getStartOfDay = (date) => {
  const newDate = new Date(date);
  newDate.setHours(0, 0, 0, 0);
  return newDate;
};

// @desc    Clock in
// @route   POST /api/attendance/clockin
// @access  Private
exports.clockIn = async (req, res) => {
  const today = getStartOfDay(new Date());

  try {
    // Check if user already clocked in today
    const existingAttendance = await Attendance.findOne({
      user: req.user.id,
      date: today,
    });

    if (existingAttendance) {
      return res.status(400).json({ msg: 'Already clocked in for today' });
    }

    const attendance = new Attendance({
      user: req.user.id,
      date: today,
      status: 'Present',
      checkInTime: new Date(),
    });

    const createdAttendance = await attendance.save();
    res.status(201).json(createdAttendance);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Clock out
// @route   POST /api/attendance/clockout
// @access  Private
exports.clockOut = async (req, res) => {
  const today = getStartOfDay(new Date());

  try {
    const attendance = await Attendance.findOne({
      user: req.user.id,
      date: today,
    });

    if (!attendance) {
      return res.status(404).json({ msg: 'Have not clocked in yet today' });
    }

    if (attendance.checkOutTime) {
      return res.status(400).json({ msg: 'Already clocked out for today' });
    }

    attendance.checkOutTime = new Date();

    // Calculate work duration in minutes
    const durationMs = attendance.checkOutTime - attendance.checkInTime;
    attendance.workDuration = Math.round(durationMs / 1000 / 60); 

    const updatedAttendance = await attendance.save();
    res.json(updatedAttendance);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get my attendance history
// @route   GET /api/attendance/my
// @access  Private
exports.getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ user: req.user.id }).sort({ date: -1 });
    res.json(attendance);
  } catch (error)
    {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get my attendance for today
// @route   GET /api/attendance/today
// @access  Private
exports.getTodayAttendance = async (req, res) => {
  const today = getStartOfDay(new Date());
  try {
    const attendance = await Attendance.findOne({
      user: req.user.id,
      date: today,
    });
    
    if (!attendance) {
      return res.json({ status: 'NotClockedIn' });
    }
    
    res.json(attendance);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};