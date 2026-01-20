import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/mongodb';
import Student from '../../../lib/models/Student';

export async function GET() {
    try {
        await dbConnect();
        const students = await Student.find({}).sort({ createdAt: -1 });
        return NextResponse.json(students);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await dbConnect();
        const { name, rollNumber } = await request.json();

        if (!name || !rollNumber) {
            return NextResponse.json({ message: 'Name and roll number are required' }, { status: 400 });
        }

        const existingStudent = await Student.findOne({ rollNumber });
        if (existingStudent) {
            return NextResponse.json({ message: 'Student with this roll number already exists' }, { status: 400 });
        }

        const student = await Student.create({ name, rollNumber });
        return NextResponse.json(student, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
