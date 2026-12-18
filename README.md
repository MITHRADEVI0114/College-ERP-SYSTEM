# CampusFlow – Role-Based College ERP

React + Vite college ERP prototype with a Midnight Dark theme and separate Student, Faculty and Admin workspaces.

## Run in Windows PowerShell

```powershell
npm.cmd install
npm.cmd run dev
```

Open the localhost URL printed by Vite.

## Demo access

The sign-in screen accepts a valid-looking email and any password of at least four characters. Choose Student, Faculty or Admin before signing in. This is **demo role selection**, not secure authentication.

## Role workspaces

### Student
Dashboard, My Profile, My Attendance, My Timetable, My Courses, Exam Schedule, My Results, Fee Details, Assignments, Leave Requests, Study Materials, Notices and Messages.

### Faculty
Dashboard, My Classes, Attendance, Marks Entry, Timetable, Assignments, Study Materials, Leave Requests, Notices and Messages.

### Admin
Dashboard, Students, Faculty, Departments & Courses, Attendance Reports, Timetable, Examinations, Results, Fees & Payments, Notices, Reports and Messages.

## Important limitations

This is a front-end prototype. Some screens contain clearly labelled illustrative/sample data. Role selection controls the menus in the browser but does not provide real security. Records are not shared between users or devices. There is no backend API, MySQL database, secure authentication/authorization, file storage, live messaging, real assignment submission, or payment gateway. Do not enter real student information or use this as a production ERP until a secure backend and server-side permissions are implemented.
