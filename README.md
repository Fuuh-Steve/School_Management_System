# Group 10 Academy

Group 10 Academy is a modern academic portal designed to centralize key institutional operations for students, lecturers, and administrators in a single experience. The application functions as a front-end prototype for a university management system, showcasing how academic workflows can be streamlined across course management, submissions, grades, attendance, communication, and administration.

## Overview

This project is built with Next.js and presents a role-based dashboard experience for three primary user groups:

- Students can view their courses, assignments, exam results, tuition information, announcements, and profile details.
- Lecturers can manage class rosters, attendance, assignments, materials, marks, and student communication.
- Administrators can oversee user records, departments, academic sessions, course setup, tuition management, broadcasts, and institutional settings.

The app is intentionally designed as a realistic demo platform, with seeded academic data and interactive dashboard workflows that demonstrate how an education management system can behave in practice.

## Key Features

### Student Portal
- Course and registration overview
- Assignment submission tracking
- Attendance visibility
- Results and GPA analysis
- Tuition and payment status
- Institutional notices and notifications
- Student profile and password management

### Lecturer Portal
- Course-specific dashboards
- Student roster management
- Attendance recording and history
- Course mark entry and result calculations
- Assignment creation and grading
- Uploading and managing course materials
- Announcement publishing and student messaging

### Admin Portal
- Staff and student directory maintenance
- User account creation and role assignment
- Department and academic level setup
- Academic session and course management
- Tuition and transcript approval workflows
- Institutional announcements and system settings
- Audit-style operational oversight

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Lucide React for interface icons
- Google GenAI integration support for future AI-assisted workflows

## Project Structure

- `app/` — application routes and entry pages
- `components/` — portal and UI components for each user role
- `lib/` — data models, app state, mock academic records, and store logic
- `public/` and `src/` — static assets and supporting app files

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. If you plan to use AI-powered features, create a local environment file and add your API key:

```bash
GEMINI_API_KEY=your_key_here
```

You can place this in a `.env.local` file at the project root.

### Run locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser to access the application.

## Demo Accounts

The app ships with seeded demo accounts for quick testing:

- Student: `steve@group10academy.edu` / `password123`
- Lecturer: `j.vance@group10academy.edu` / `password123`
- Admin: `e.rostova@group10academy.edu` / `password123`

Each role is preconfigured to access its respective portal and demonstrate realistic institutional workflows.

## Current Status

This repository is currently a functional front-end prototype and demonstration project. It is built around realistic academic data and interactive UI flows rather than a live production backend. The experience is suitable for product demos, UI testing, and future system expansion.

## Things to Be Done

The following items are recommended for turning this project into a production-ready academic platform:

### Core Product Work
- Connect the app to a real database such as PostgreSQL, Supabase, or Firebase
- Implement secure authentication and role-based access control
- Replace mocked data with managed backend APIs and persistent storage
- Add server-side validation and input sanitization
- Introduce audit logging and stronger data integrity rules

### Student Experience
- Add timetable generation and calendar integration
- Support course enrollment logic with real validation rules
- Add file uploads for assignments and transcripts
- Improve notification and messaging behavior across roles

### Lecturer Experience
- Add instructor analytics and performance summaries
- Improve grading workflows with automated GPA and course reporting
- Support bulk attendance import and updates
- Add document sharing and collaboration features

### Admin Experience
- Expand reports for enrollment, performance, and tuition trends
- Improve financial and compliance workflows
- Add course scheduling conflict detection
- Provide campus-wide dashboards and KPI tracking

### Engineering & Quality
- Add automated tests for UI and business logic
- Set up CI/CD pipelines for linting and deployment
- Improve accessibility and responsiveness across devices
- Add production environment configuration and deployment documentation
- Consider integrating AI features for academic assistance, student support, and workflow automation

## Contribution

Contributions are welcome for improving the UX, adding missing workflows, or preparing the platform for production deployment. If you are working on this project, it is best to treat the current version as a strong prototype foundation rather than a final production system.

## License

This project is currently intended for educational and demonstration use. Add a formal license before public distribution or production deployment.
