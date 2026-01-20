'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import AdminModule from '../../components/AdminModule';

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [students, setStudents] = useState([]);
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isAuthenticated) {
            fetchData();
        }
    }, [isAuthenticated]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [studentsRes, attendanceRes] = await Promise.all([
                axios.get('/api/students'),
                axios.get('/api/attendance')
            ]);
            setStudents(studentsRes.data);
            setAttendanceRecords(attendanceRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        // In a real app, this would be an API call
        const correctPassword = '321020';
        if (passwordInput === correctPassword) {
            setIsAuthenticated(true);
            setPasswordError('');
        } else {
            setPasswordError('Incorrect password!');
        }
    };

    const addStudent = async (name, rollNumber) => {
        try {
            const res = await axios.post('/api/students', { name, rollNumber });
            setStudents(prev => [...prev, res.data]);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || 'Error occurred' };
        }
    };

    const markAttendance = async (date, attendance) => {
        try {
            await axios.post('/api/attendance', { date, attendance });
            fetchData(); // Refresh records
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || 'Error occurred' };
        }
    };

    const deleteStudent = async (id) => {
        try {
            await axios.delete(`/api/students/${id}`);
            setStudents(prev => prev.filter(s => s._id !== id));
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || 'Error occurred' };
        }
    };

    if (!isAuthenticated) {
        return (
            <div>
                <div className="nav">
                    <h1>Admin Portal</h1>
                    <Link href="/"><button className="btn-primary">Back Home</button></Link>
                </div>
                <div className="container" style={{ maxWidth: '400px', margin: '100px auto' }}>
                    <h2>Admin Login</h2>
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label>Password:</label>
                            <input
                                type="password"
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                placeholder="Enter password"
                                autoComplete="current-password"
                            />
                        </div>
                        {passwordError && <div className="message error">{passwordError}</div>}
                        <button type="submit" className="btn-success" style={{ width: '100%' }}>Login</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="nav">
                <h1>Admin Control Panel</h1>
                <div className="nav-buttons">
                    <Link href="/"><button className="btn-primary">Home</button></Link>
                    <button className="btn-danger" onClick={() => setIsAuthenticated(false)}>Logout</button>
                </div>
            </div>
            {loading ? (
                <div className="container"><h2>Loading data...</h2></div>
            ) : (
                <AdminModule
                    students={students}
                    addStudent={addStudent}
                    markAttendance={markAttendance}
                    deleteStudent={deleteStudent}
                    attendanceRecords={attendanceRecords}
                />
            )}
        </div>
    );
}
