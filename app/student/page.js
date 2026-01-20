'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import StudentModule from '../../components/StudentModule';

export default function StudentPage() {
    const [students, setStudents] = useState([]);
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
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
        fetchData();
    }, []);

    return (
        <div>
            <div className="nav">
                <h1>Student Portal</h1>
                <div className="nav-buttons">
                    <Link href="/"><button className="btn-primary">Home</button></Link>
                    <Link href="/admin"><button className="btn-success">Admin Panel</button></Link>
                </div>
            </div>
            {loading ? (
                <div className="container"><h2>Loading records...</h2></div>
            ) : (
                <StudentModule
                    students={students}
                    attendanceRecords={attendanceRecords}
                />
            )}
        </div>
    );
}
