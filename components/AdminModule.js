'use client';
import React, { useState } from 'react';

function AdminModule({ students, addStudent, markAttendance, deleteStudent, attendanceRecords }) {
    const [studentName, setStudentName] = useState('');
    const [rollNumber, setRollNumber] = useState('');
    const [message, setMessage] = useState('');
    const [attendanceDate, setAttendanceDate] = useState('');
    const [attendanceStatus, setAttendanceStatus] = useState({});

    const handleAddStudent = async (e) => {
        e.preventDefault();
        if (!studentName.trim() || !rollNumber.trim()) {
            setMessage('Please fill all fields');
            return;
        }

        const exists = students.find(s => s.rollNumber === rollNumber);
        if (exists) {
            setMessage('Roll number already exists');
            return;
        }

        const result = await addStudent(studentName, rollNumber);
        if (result.success) {
            setStudentName('');
            setRollNumber('');
            setMessage('Student added successfully!');
        } else {
            setMessage(result.error || 'Failed to add student');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    const handleAttendanceChange = (rollNumber, status) => {
        setAttendanceStatus({
            ...attendanceStatus,
            [rollNumber]: status
        });
    };

    const handleSubmitAttendance = async (e) => {
        e.preventDefault();
        if (!attendanceDate) {
            setMessage('Please select a date');
            return;
        }

        const fullAttendance = {};
        students.forEach(student => {
            fullAttendance[student.rollNumber] = attendanceStatus[student.rollNumber] || 'absent';
        });

        const result = await markAttendance(attendanceDate, fullAttendance);
        if (result.success) {
            setAttendanceStatus({});
            setAttendanceDate('');
            setMessage('Attendance marked successfully!');
        } else {
            setMessage(result.error || 'Failed to mark attendance');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    const handleDeleteStudent = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            const result = await deleteStudent(id);
            if (result.success) {
                setMessage('Student deleted successfully!');
            } else {
                setMessage(result.error || 'Failed to delete student');
            }
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="container" suppressHydrationWarning>
            <h2>Admin Panel</h2>
            {message && (
                <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            <div className="admin-section">
                <h3>Add New Student</h3>
                <form onSubmit={handleAddStudent}>
                    <div className="form-group">
                        <label>Student Name:</label>
                        <input
                            type="text"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                            placeholder="Enter student name"
                        />
                    </div>
                    <div className="form-group">
                        <label>Roll Number:</label>
                        <input
                            type="text"
                            value={rollNumber}
                            onChange={(e) => setRollNumber(e.target.value)}
                            placeholder="Enter roll number"
                        />
                    </div>
                    <button type="submit" className="btn-success">Add Student</button>
                </form>
            </div>

            <div className="admin-section">
                <h3>Students List ({students.length})</h3>
                {students.length === 0 ? (
                    <p>No students added yet.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Sr. No.</th>
                                <th>Name</th>
                                <th>Roll Number</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student, index) => (
                                <tr key={student._id || index}>
                                    <td>{index + 1}</td>
                                    <td>{student.name}</td>
                                    <td>{student.rollNumber}</td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteStudent(student._id)}
                                            className="btn-danger"
                                            style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <div className="admin-section">
                <h3>Mark Attendance</h3>
                {students.length === 0 ? (
                    <p>Please add students first.</p>
                ) : (
                    <form onSubmit={handleSubmitAttendance}>
                        <div className="form-group">
                            <label>Select Date:</label>
                            <input
                                type="date"
                                value={attendanceDate}
                                onChange={(e) => setAttendanceDate(e.target.value)}
                            />
                        </div>

                        <h4>Mark Students:</h4>
                        {students.map(student => (
                            <div key={student._id || student.rollNumber} className="attendance-row">
                                <span>{student.name} ({student.rollNumber})</span>
                                <button
                                    type="button"
                                    className={attendanceStatus[student.rollNumber] === 'present' ? 'btn-success' : 'btn-secondary'}
                                    onClick={() => handleAttendanceChange(student.rollNumber, 'present')}
                                >
                                    Present
                                </button>
                                <button
                                    type="button"
                                    className={attendanceStatus[student.rollNumber] === 'absent' ? 'btn-danger' : 'btn-secondary'}
                                    onClick={() => handleAttendanceChange(student.rollNumber, 'absent')}
                                >
                                    Absent
                                </button>
                            </div>
                        ))}

                        <button type="submit" className="btn-primary" style={{ marginTop: '15px' }}>
                            Submit Attendance
                        </button>
                    </form>
                )}
            </div>

            <div className="admin-section">
                <h3>Attendance History</h3>
                {attendanceRecords.length === 0 ? (
                    <p>No attendance records yet.</p>
                ) : (
                    <div>
                        {attendanceRecords.map(record => (
                            <div key={record._id || record.date} style={{ marginBottom: '20px' }}>
                                <h4>Date: {record.date}</h4>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Roll Number</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Object.entries(record.attendance).map(([rollNumber, status]) => {
                                            const student = students.find(s => s.rollNumber === rollNumber);
                                            return (
                                                <tr key={rollNumber}>
                                                    <td>{student ? student.name : 'Unknown'} ({rollNumber})</td>
                                                    <td style={{
                                                        color: status === 'present' ? '#27ae60' : '#e74c3c',
                                                        fontWeight: 'bold'
                                                    }}>
                                                        {status.toUpperCase()}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminModule;
