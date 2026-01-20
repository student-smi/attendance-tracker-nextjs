import './globals.css';

export const metadata = {
  title: 'Student Attendance Tracker',
  description: 'Manage and track student attendance with MongoDB',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="app">
          {children}
        </div>
      </body>
    </html>
  );
}
