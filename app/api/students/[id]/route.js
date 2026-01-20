import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongodb';
import Student from '../../../../lib/models/Student';

export async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        await dbConnect();
        const student = await Student.findById(id);
        if (!student) {
            return NextResponse.json({ message: 'Student not found' }, { status: 404 });
        }

        const rollNumber = student.rollNumber;

        // Remove student from all attendance maps
        const Attendance = (await import('../../../../lib/models/Attendance')).default;
        await Attendance.updateMany(
            {},
            { $unset: { [`attendance.${rollNumber}`]: "" } }
        );

        await Student.findByIdAndDelete(id);

        return NextResponse.json({ message: 'Student deleted successfully' });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
