'use client';
import React, { useState } from 'react';

function StudentModule({ students, attendanceRecords }) {
    const [selectedRollNumber, setSelectedRollNumber] = useState('');
    const [studentData, setStudentData] = useState(null);

    const handleViewAttendance = (e) => {
        e.preventDefault();

        if (!selectedRollNumber) {
            alert('Please select a roll number');
            return;
        }

        const student = students.find(s => s.rollNumber === selectedRollNumber);

        if (!student) {
            alert('Student not found');
            return;
        }

        const studentAttendance = attendanceRecords.map(record => ({
            date: record.date,
            status: record.attendance[selectedRollNumber] || 'N/A'
        }));

        const presentCount = studentAttendance.filter(a => a.status === 'present').length;
        const absentCount = studentAttendance.filter(a => a.status === 'absent').length;
        const totalDays = attendanceRecords.length;

        setStudentData({
            student: student,
            attendance: studentAttendance,
            stats: {
                present: presentCount,
                absent: absentCount,
                total: totalDays,
                percentage: totalDays > 0 ? ((presentCount / totalDays) * 100).toFixed(2) : 0
            }
        });
    };

    return (
        <div className="container student-view">
            <h2>Student Attendance View</h2>

            <form onSubmit={handleViewAttendance}>
                <div className="form-group">
                    <label>Select Your Roll Number:</label>
                    <select
                        value={selectedRollNumber}
                        onChange={(e) => setSelectedRollNumber(e.target.value)}
                    >
                        <option value="">-- Select Roll Number --</option>
                        {students.length === 0 ? (
                            <option disabled>No students added yet</option>
                        ) : (
                            students.map(student => (
                                <option key={student._id || student.rollNumber} value={student.rollNumber}>
                                    {student.rollNumber} - {student.name}
                                </option>
                            ))
                        )}
                    </select>
                </div>
                <button type="submit" className="btn-primary">View Attendance</button>
            </form>

            {studentData && (
                <div className="attendance-card">
                    <h3>Attendance Record for {studentData.student.name}</h3>
                    <p><strong>Roll Number:</strong> {studentData.student.rollNumber}</p>

                    <div className="attendance-summary">
                        <div className="summary-box present">
                            <h4>Present</h4>
                            <p>{studentData.stats.present}</p>
                        </div>
                        <div className="summary-box absent">
                            <h4>Absent</h4>
                            <p>{studentData.stats.absent}</p>
                        </div>
                        <div className="summary-box" style={{ backgroundColor: '#d1ecf1', color: '#0c5460' }}>
                            <h4>Total Days</h4>
                            <p>{studentData.stats.total}</p>
                        </div>
                        <div className="summary-box" style={{ backgroundColor: '#fff3cd', color: '#856404' }}>
                            <h4>Attendance %</h4>
                            <p>{studentData.stats.percentage}%</p>
                        </div>
                    </div>

                    {studentData.attendance.length === 0 ? (
                        <p style={{ marginTop: '20px' }}>No attendance records available.</p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {studentData.attendance.map((record, index) => (
                                    <tr key={index}>
                                        <td>{record.date}</td>
                                        <td style={{
                                            color: record.status === 'present' ? '#27ae60' : '#e74c3c',
                                            fontWeight: 'bold'
                                        }}>
                                            {record.status.toUpperCase()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}

export default StudentModule;
