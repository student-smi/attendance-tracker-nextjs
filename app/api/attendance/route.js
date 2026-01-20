import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/mongodb';
import Attendance from '../../../lib/models/Attendance';

export async function GET() {
    try {
        await dbConnect();
        const records = await Attendance.find({}).sort({ date: -1 });
        return NextResponse.json(records);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await dbConnect();
        const { date, attendance } = await request.json();

        if (!date || !attendance) {
            return NextResponse.json({ message: 'Date and attendance data are required' }, { status: 400 });
        }

        let record = await Attendance.findOne({ date });
        if (record) {
            record.attendance = attendance;
            await record.save();
            return NextResponse.json({ message: 'Attendance updated', record });
        } else {
            record = await Attendance.create({ date, attendance });
            return NextResponse.json(record, { status: 201 });
        }
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
