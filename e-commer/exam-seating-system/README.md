# Exam Seating Arrangement System

A complete web application for managing exam seating arrangements with automatic seat allocation.

## Features

- **User Authentication**: Secure admin login system
- **Student Management**: Add, view, and manage student records
- **Classroom Management**: Configure classrooms with seating layouts
- **Exam Management**: Create exams and assign students/classrooms
- **Automatic Seating**: Generate optimal seating arrangements
- **Seating Visualization**: View and export seating charts

## Technology Stack

**Backend:**
- Node.js with Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

**Frontend:**
- React.js
- React Router for navigation
- Axios for API calls
- React Hot Toast for notifications

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn package manager

## Installation & Setup

1. **Clone/Download the project**

2. **Run the setup script:**
   ```bash
   setup.bat
   ```

3. **Start MongoDB service** (if not already running)

4. **Seed the database:**
   ```bash
   cd backend
   npm run seed
   ```

5. **Start the application:**
   ```bash
   run.bat
   ```

## Manual Setup (Alternative)

### Backend Setup:
```bash
cd backend
npm install
npm run seed
npm start
```

### Frontend Setup:
```bash
cd frontend
npm install
npm start
```

## Usage

1. **Access the application:** http://localhost:3000
2. **Login credentials:** 
   - Username: `admin`
   - Password: `password123`

3. **Manage Students:** Add student records with register numbers, names, departments, and subjects

4. **Setup Classrooms:** Configure classroom layouts with rows and columns

5. **Create Exams:** 
   - Set exam details (name, subject, date, time)
   - Select participating students
   - Choose available classrooms

6. **Generate Seating:** Automatically create seating arrangements with optimal distribution

7. **View Results:** Review and export seating charts

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Classrooms
- `GET /api/classrooms` - Get all classrooms
- `POST /api/classrooms` - Create new classroom
- `PUT /api/classrooms/:id` - Update classroom
- `DELETE /api/classrooms/:id` - Delete classroom

### Exams
- `GET /api/exams` - Get all exams
- `POST /api/exams` - Create new exam
- `POST /api/exams/:id/generate-seating` - Generate seating arrangement
- `GET /api/exams/:id/seating` - Get seating arrangement

## Project Structure

```
exam-seating-system/
├── backend/
│   ├── controllers/     # Business logic
│   ├── models/         # Database schemas
│   ├── routes/         # API routes
│   ├── middleware/     # Authentication & validation
│   ├── server.js       # Main server file
│   └── seedData.js     # Sample data generator
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   └── App.js      # Main app component
│   └── public/
├── setup.bat          # Setup script
└── run.bat            # Run script
```

## Default Data

The system comes with sample data:
- 50 sample students across different departments
- 4 sample classrooms with various seating capacities
- Admin user for system access

## Troubleshooting

1. **MongoDB Connection Error:**
   - Ensure MongoDB is running on localhost:27017
   - Check if the database service is started

2. **Port Already in Use:**
   - Backend runs on port 5000
   - Frontend runs on port 3000
   - Close any applications using these ports

3. **Login Issues:**
   - Ensure you've run the seed script
   - Use correct credentials: admin/password123

## License

This project is for educational purposes.