const mongoose = require('mongoose');

const payrollSchema = new mongoose.Schema({
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    baseSalary: {
        type: Number,
        required: true
    },
    allowances: {
        type: Number,
        default: 0
    },
    deductions: {
        type: Number,
        default: 0
    },
    month: {
        type: Number,
        required: true,
        min: 1,
        max: 12
    },
    year: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Processed', 'Paid'],
        default: 'Pending'
    },
    processedAt: {
        type: Date
    },
    paidAt: {
        type: Date
    },
    totalAmount: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

// Create a compound index for employee and month/year to prevent duplicates
payrollSchema.index({ employeeId: 1, month: 1, year: 1 }, { unique: true });

// Calculate total amount before saving
payrollSchema.pre('save', function(next) {
    this.totalAmount = this.baseSalary + this.allowances - this.deductions;
    next();
});

module.exports = mongoose.model('Payroll', payrollSchema);