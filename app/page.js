'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';

export default function Home() {
  const [stats, setStats] = useState({ students: 0, attendance: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [studentsRes, attendanceRes] = await Promise.all([
          axios.get('/api/students'),
          axios.get('/api/attendance')
        ]);
        setStats({
          students: studentsRes.data.length,
          attendance: attendanceRes.data.length
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="nav">
        <h1>Student Attendance Tracker</h1>
        <div className="nav-buttons">
          <Link href="/"><button className="btn-primary">Home</button></Link>
          <Link href="/admin"><button className="btn-success">Admin Panel</button></Link>
          <Link href="/student"><button className="btn-primary">Student View</button></Link>
        </div>
      </div>

      <div className="container">
        <h2>Welcome to Attendance Tracker</h2>
        <p>Select a module:</p>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li><strong>Admin Panel:</strong> Add students and mark attendance</li>
          <li><strong>Student View:</strong> Check your attendance records</li>
        </ul>

        {loading ? (
          <div className="message" style={{ marginTop: '20px' }}>Loading stats...</div>
        ) : (
          <div className="message" style={{ marginTop: '20px' }}>
            📊 <strong>Current Stats:</strong> {stats.students} students, {stats.attendance} attendance records
          </div>
        )}
      </div>
    </div>
  );
}
