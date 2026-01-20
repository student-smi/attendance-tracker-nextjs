import mongoose from 'mongoose';

const AttendanceSchema = new mongoose.Schema({
    date: {
        type: String,
        required: true,
        unique: true,
    },
    attendance: {
        type: Map,
        of: String, // rollNumber -> status
        required: true,
    },
}, {
    timestamps: true,
});

export default mongoose.models.Attendance || mongoose.model('Attendance', AttendanceSchema);
