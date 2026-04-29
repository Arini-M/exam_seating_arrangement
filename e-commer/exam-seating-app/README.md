# Exam Seating Arrangement Application

A complete MERN stack application for managing exam seating arrangements with intelligent algorithm to distribute students across classrooms while ensuring no two students from the same department sit adjacent to each other.

## Features

### 🔐 Authentication
- Admin login with JWT authentication
- Role-based access control
- Secure password hashing

### 📊 Dashboard
- Real-time statistics (students, classrooms, exams)
- Interactive charts for department and year-wise distribution
- Recent exams overview
- Quick access to generate seating arrangements

### 👥 Student Management
- Add, edit, delete students
- Search and filter by department/year
- Bulk operations support
- Student profile with photo support

### 🏫 Classroom Management
- Add classroom details with layout configuration
- Visual layout preview
- Seat capacity calculation
- Floor-wise organization

### 📝 Exam Management
- Create exams with date, subject, duration
- Assign students and classrooms
- Generate seating arrangements
- View and manage exam schedules

### 🎯 Intelligent Seating Algorithm
- Automatic distribution across multiple rooms
- No adjacent students from same department
- Random shuffling for fairness
- Overflow handling for large exams
- Optimized seat utilization

### 👀 Seating Visualization
- Interactive classroom layout grid
- Color-coded departments
- Hover tooltips with student details
- Print-friendly design
- Responsive layout

### 📄 Export & Print
- PDF export with professional formatting
- Print-optimized layouts
- Downloadable seating charts
- Multiple format support

### 🎨 Modern UI/UX
- Dark/Light mode toggle
- Responsive design for all devices
- Smooth animations and transitions
- Toast notifications
- Loading states and error handling

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React.js** - UI library
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Recharts** - Data visualization
- **jsPDF** - PDF generation
- **html2canvas** - Screenshot capture

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd exam-seating-app
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/exam-seating
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Database Setup
Start MongoDB service, then seed sample data:
```bash
cd ../backend
node seedData.js
```

### 5. Start the Application

**Backend (Terminal 1):**
```bash
cd backend
npm run dev
```

**Frontend (Terminal 2):**
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Default Login Credentials
- **Username:** admin
- **Password:** password123

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register new admin

### Students
- `GET /api/students` - Get all students (with filters)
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

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## Seating Algorithm Logic

The intelligent seating algorithm follows these principles:

1. **Random Distribution**: Students are randomly shuffled to ensure fairness
2. **Department Separation**: No two students from the same department can sit adjacent (horizontally or vertically)
3. **Room Optimization**: Students are distributed evenly across available classrooms
4. **Overflow Handling**: Additional rooms are automatically utilized when needed
5. **Seat Validation**: Each placement is validated against adjacency rules

### Algorithm Steps:
1. Shuffle student list randomly
2. Group students by department for tracking
3. For each classroom:
   - Create seat matrix
   - Place students while checking adjacency rules
   - If no valid placement found, try next available student
   - Continue until classroom is full or no more students
4. Generate final seating arrangement with seat coordinates

## Project Structure

```
exam-seating-app/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── classroomController.js
│   │   ├── examController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validate.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Classroom.js
│   │   └── Exam.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── students.js
│   │   ├── classrooms.js
│   │   ├── exams.js
│   │   └── dashboard.js
│   ├── utils/
│   ├── .env
│   ├── server.js
│   ├── seedData.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.js
│   │   │   ├── Modal.js
│   │   │   └── LoadingSpinner.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Students.js
│   │   │   ├── Classrooms.js
│   │   │   └── Exams.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── export.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
└── README.md
```

## Usage Guide

### 1. Student Management
- Navigate to Students page
- Add students with register number, name, department, year, and subject
- Use search and filters to find specific students
- Edit or delete students as needed

### 2. Classroom Setup
- Go to Classrooms page
- Add classrooms with room number, floor, and layout (rows × columns)
- View visual preview of classroom layout
- Manage classroom capacity and organization

### 3. Exam Creation
- Visit Exams page
- Create new exam with subject, date, duration
- Select students and classrooms for the exam
- Generate seating arrangement automatically

### 4. Seating Arrangement
- Click "Generate Seating" for any exam
- View interactive seating layout
- Export to PDF or print directly
- Color-coded departments for easy identification

### 5. Dashboard Monitoring
- Monitor total counts and statistics
- View department and year-wise distributions
- Track recent exam activities
- Quick access to all features

## Customization

### Adding New Departments
Update the departments array in:
- `frontend/src/pages/Students.js`
- `backend/seedData.js`

### Modifying Seating Algorithm
Edit the seating logic in:
- `backend/controllers/examController.js` (generateSeatingArrangement function)

### Styling Changes
Modify Tailwind classes or add custom CSS in:
- `frontend/src/index.css`
- `frontend/tailwind.config.js`

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in .env file
   - Verify database permissions

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing processes on ports 3000/5000

3. **JWT Authentication Issues**
   - Verify JWT_SECRET in .env
   - Clear browser localStorage
   - Check token expiration

4. **PDF Export Not Working**
   - Ensure all dependencies are installed
   - Check browser permissions for downloads
   - Verify element ID exists for export

### Performance Optimization

1. **Large Student Lists**
   - Implement pagination for student management
   - Add database indexing for search fields
   - Use virtual scrolling for large lists

2. **Complex Seating Arrangements**
   - Optimize algorithm for large classroom layouts
   - Implement background processing for generation
   - Add progress indicators for long operations

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review troubleshooting section

---

**Built with ❤️ using the MERN Stack**