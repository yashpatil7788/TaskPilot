const Payroll = require('../models/Payroll');
const User = require('../models/User');

// Get all payroll records (admin only)
exports.getAllPayrolls = async (req, res) => {
    try {
        const { month, year, status } = req.query;
        let query = {};

        // Filter by month and year if provided
        if (month) query.month = parseInt(month);
        if (year) query.year = parseInt(year);
        if (status) query.status = status;

        const payrolls = await Payroll.find(query)
            .populate('employeeId', 'name email department role')
            .sort({ createdAt: -1 });

        res.json(payrolls);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get payroll for a specific employee
exports.getEmployeePayroll = async (req, res) => {
    try {
        const { month, year } = req.query;
        let query = { employeeId: req.user._id };

        if (month) query.month = parseInt(month);
        if (year) query.year = parseInt(year);

        const payrolls = await Payroll.find(query).sort({ createdAt: -1 });
        res.json(payrolls);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create new payroll record (admin only)
exports.createPayroll = async (req, res) => {
    try {
        const { employeeId, baseSalary, allowances, deductions, month, year } = req.body;

        // Check if payroll already exists for this month and year
        const existingPayroll = await Payroll.findOne({ employeeId, month, year });
        if (existingPayroll) {
            return res.status(400).json({ message: 'Payroll already exists for this month' });
        }

        // Verify employee exists
        const employee = await User.findById(employeeId);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        const payroll = new Payroll({
            employeeId,
            baseSalary,
            allowances: allowances || 0,
            deductions: deductions || 0,
            month,
            year
        });

        const savedPayroll = await payroll.save();
        res.status(201).json(savedPayroll);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update payroll status (admin only)
exports.updatePayrollStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const payroll = await Payroll.findById(req.params.id);

        if (!payroll) {
            return res.status(404).json({ message: 'Payroll record not found' });
        }

        payroll.status = status;
        if (status === 'Processed') {
            payroll.processedAt = new Date();
        } else if (status === 'Paid') {
            payroll.paidAt = new Date();
        }

        const updatedPayroll = await payroll.save();
        res.json(updatedPayroll);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get payroll statistics (admin only)
exports.getPayrollStats = async (req, res) => {
    try {
        const { month, year } = req.query;
        let query = {};

        if (month) query.month = parseInt(month);
        if (year) query.year = parseInt(year);

        const stats = await Payroll.aggregate([
            { $match: query },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    totalAmount: { $sum: '$totalAmount' }
                }
            }
        ]);

        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};