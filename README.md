# Smart Library Management System

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing a library book collection. This system allows librarians to efficiently add, view, and remove books from their collection with a responsive and user-friendly interface.

## 🚀 Features

- **Add Books**: Enter new books with title, author, ISBN, and publication year
- **View Collection**: Display all books in a responsive table format
- **Delete Books**: Remove books from the collection with confirmation
- **Responsive Design**: Works seamlessly on devices from 320px and above
- **Real-time Updates**: UI updates dynamically without page reload
- **Comprehensive Validation**: 3-layer validation (Frontend, Backend, Database)
- **Error Handling**: User-friendly error messages and validation
- **Professional UI**: Modern, clean design with smooth animations
- **RESTful API**: Clean and well-documented backend API

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local installation or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/library-management-system.git
cd library-management-system
```

> **Note**: Replace `YOUR_USERNAME` with your actual GitHub username after deployment.

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Configure environment variables
# Create a .env file in the server directory with:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/libraryDB
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/libraryDB
```

### 3. Frontend Setup

```bash
# Navigate to client directory (from project root)
cd client

# Install dependencies
npm install
```

### 4. MongoDB Setup

#### Option A: Local MongoDB
- Start MongoDB service on your machine
- Database will be created automatically when you run the application

#### Option B: MongoDB Atlas (Cloud)
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a new cluster
- Get your connection string
- Update `MONGODB_URI` in server/.env file

## ▶️ Running the Application

### Start Backend Server

```bash
# From the server directory
cd server
npm start

# For development with auto-restart:
npm run dev
```

The backend server will run on `http://localhost:5000`

### Start Frontend Development Server

```bash
# From the client directory (open a new terminal)
cd client
npm start
```

The React application will open automatically at `http://localhost:3000`

## 📁 Project Structure

```
FWD Lab Final 233569/
├── server/
│   ├── config/
│   │   └── db.js              # Database connection configuration
│   ├── models/
│   │   └── Book.js            # Mongoose Book schema and model
│   ├── routes/
│   │   └── books.js           # API routes for book operations
│   ├── .env                   # Environment variables (not in Git)
│   ├── package.json           # Server dependencies
│   └── server.js              # Express server entry point
│
├── client/
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookForm.js    # Book entry form component
│   │   │   ├── BookForm.css   # Form styling
│   │   │   ├── BookList.js    # Book list display component
│   │   │   └── BookList.css   # List styling
│   │   ├── App.js             # Main application component
│   │   ├── App.css            # Main application styles
│   │   ├── index.js           # React entry point
│   │   └── index.css          # Global styles
│   └── package.json           # Frontend dependencies
│
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/books` | Fetch all books | - |
| POST | `/books` | Add a new book | `{ title, author, isbn, year }` |
| GET | `/books/search/:isbn` | Search book by ISBN | - |
| DELETE | `/books/:id` | Delete a book by ID | - |
| DELETE | `/books/isbn/:isbn` | Delete a book by ISBN | - |

### Example API Requests

**Add a Book:**
```bash
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "year": 1925
}
```

**Get All Books:**
```bash
GET http://localhost:5000/api/books
```

**Delete a Book:**
```bash
DELETE http://localhost:5000/api/books/507f1f77bcf86cd799439011
```

## 🎨 Technologies Used

### Frontend
- **React** - UI library
- **CSS3** - Styling with responsive design
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Development Tools
- **nodemon** - Auto-restart server during development
- **CORS** - Enable cross-origin requests

## 📱 Responsive Breakpoints

- **320px+**: Small phones (vertical layout)
- **480px+**: Large phones (optimized spacing)
- **768px+**: Tablets (traditional table layout)
- **1024px+**: Desktop (enhanced spacing)
- **1200px+**: Large desktop (maximum content width)

## ⚠️ Error Handling

The application includes comprehensive error handling:

- **Frontend**: User-friendly error messages for failed operations
- **Backend**: Try-catch blocks in all routes with proper error responses
- **Validation**: Input validation for required fields and data types
- **Database**: Duplicate ISBN detection and validation errors

## ⚠️ Error Handling

The application includes comprehensive error handling:

- **Frontend**: User-friendly error messages for failed operations
- **Backend**: Try-catch blocks in all routes with proper error responses
- **Validation**: Input validation for required fields and data types
- **Database**: Duplicate ISBN detection and validation errors

## 🛡️ Validation Rules

### Book Title
- Required field
- Length: 2-200 characters
- Automatically trimmed

### Author Name
- Required field
- Length: 2-100 characters
- Only letters, spaces, hyphens, apostrophes, and periods allowed
- Pattern: `/^[a-zA-Z\s\-.']+$/`

### ISBN Number
- Required field
- Accepts ISBN-10 (10 digits) or ISBN-13 (13 digits)
- Automatically removes hyphens and spaces
- Unique constraint (no duplicates)

### Publication Year
- Required field
- Range: 1000 to current year + 1
- Must be a valid integer

**For complete validation details, see [VALIDATION_SUMMARY.md](VALIDATION_SUMMARY.md)**

## 🧪 Testing the Application

1. **Add a book**: Fill in all fields and click "Add Book"
2. **View books**: Books appear in the table immediately
3. **Delete a book**: Click delete button and confirm
4. **Test validation**: Try submitting incomplete forms
5. **Test responsive design**: Resize browser window or use device toolbar

## 🚀 Deployment

### Deploy to GitHub

```bash
# Initialize Git repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Smart Library Management System"

# Add remote repository
git remote add origin <your-github-repo-url>

# Push to GitHub
git push -u origin main
```

### Production Build

```bash
# Build frontend for production
cd client
npm run build

# The build folder can be served by the backend or deployed separately
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🌐 Deployment to GitHub

### Quick Deployment Steps:

1. **Install Git** (if not installed):
   - Download from: https://git-scm.com/download/win
   - Restart your terminal/VS Code after installation

2. **Initialize Repository**:
   ```powershell
   cd "c:\Users\mehran\Desktop\FWD Lab Final 233569"
   git init
   git add .
   git commit -m "Initial commit: Complete MERN stack library system"
   ```

3. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Repository name: `library-management-system`
   - Description: "Smart Library Management System - MERN Stack"
   - Make it Public
   - **DO NOT** initialize with README
   - Click "Create repository"

4. **Push to GitHub**:
   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/library-management-system.git
   git branch -M main
   git push -u origin main
   ```

📖 **For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Built as part of FWD Lab Final Project
- MERN Stack community for excellent documentation
- All contributors who help improve this project

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Contact: your-email@example.com

---

**Made with ❤️ using MERN Stack**
