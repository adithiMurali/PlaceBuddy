# 🚀 PlaceBuddy - Quirky Placement Portal

A vibrant, fun, and engaging placement portal built with React and Node.js that helps students track their placement journey with style! ✨

![PlaceBuddy Banner](https://img.shields.io/badge/PlaceBuddy-Quirky%20Placement%20Portal-ff6b6b?style=for-the-badge&logo=react&logoColor=white)

## 🌈 Features

### 🎯 **Student Features**
- **🎪 Quirky Dashboard** - Vibrant, animated interface with bouncing elements
- **🏢 Company Browsing** - Browse available companies with fun, interactive cards
- **📅 Calendar Integration** - Track placement dates and deadlines
- **📝 Application Tracking** - Apply to companies and track application status
- **📊 Statistics** - View your placement journey stats with colorful animations

### 👑 **Admin Features**
- **🎮 Company Management** - Add, edit, and manage company listings
- **📈 Analytics Dashboard** - Track applications and placement statistics
- **👥 User Management** - Manage student accounts and applications
- **📅 Event Scheduling** - Schedule placement events and deadlines

### 🎨 **Quirky UI Features**
- **🌈 Animated Gradients** - Constantly shifting rainbow backgrounds
- **🎪 Bouncing Elements** - Playful animations on every interaction
- **✨ Glass-morphism Design** - Modern glass-like cards with blur effects
- **🎯 Emoji-Filled Interface** - Fun emojis throughout the application
- **🎪 Wobble Effects** - Buttons and cards that wobble on hover
- **💫 Glowing Elements** - Rainbow glow effects on interactive elements

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd resune
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables**
   ```bash
   # In server directory, create .env file
   cd ../server
   echo "MONGO_URI=mongodb://127.0.0.1:27017/placement-portal" > .env
   echo "JWT_SECRET=your-secret-key-here-change-in-production" >> .env
   echo "PORT=5000" >> .env
   ```

5. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   # For Windows: Start MongoDB service
   # For macOS: brew services start mongodb-community
   # For Linux: sudo systemctl start mongod
   ```

6. **Start the server**
   ```bash
   cd server
   npm start
   ```

7. **Start the client** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```

8. **Access the application**
   - Frontend: http://localhost:5174
   - Backend API: http://localhost:5000

## 🎮 Demo Credentials

### Student Account
- **Email:** student@example.com
- **Password:** password123
- **Role:** Student

### Admin Account
- **Email:** admin@example.com
- **Password:** password123
- **Role:** Admin

## 📁 Project Structure

```
resune/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   └── CompanyCard.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── StudentCalendar.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles with quirky animations
│   ├── package.json
│   └── vite.config.mjs
├── server/                 # Node.js backend
│   ├── config/
│   │   └── db.js          # Database connection
│   ├── middleware/
│   │   └── auth.js         # Authentication middleware
│   ├── models/             # Database models
│   │   ├── User.js
│   │   ├── Company.js
│   │   └── Application.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── companies.js
│   │   └── apply.js
│   ├── server.js           # Main server file
│   └── package.json
└── README.md
```

## 🎨 Quirky Design System

### CSS Classes
- `.quirky-card` - Glass-morphism cards with rainbow borders
- `.quirky-btn` - Animated gradient buttons
- `.quirky-text` - Rainbow gradient text
- `.bounce` - Bouncing animations
- `.wobble` - Wobbling hover effects
- `.glow` - Glowing effects

### Color Palette
- **Primary:** Rainbow gradients (#ff6b6b, #4ecdc4, #45b7d1, #96ceb4)
- **Background:** Animated gradient shifts
- **Accents:** Pink, blue, green, yellow
- **Text:** Gradient rainbow text effects

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Companies
- `GET /api/companies` - Get all companies
- `POST /api/companies` - Create new company (Admin only)

### Applications
- `POST /api/apply` - Apply to a company
- `GET /api/apply` - Get user applications

## 🎪 Quirky Features Explained

### 🌈 Animated Background
The background features a constantly shifting gradient that cycles through rainbow colors, creating a dynamic and engaging visual experience.

### 🎯 Bouncing Elements
Cards, buttons, and other elements have bouncing animations that make the interface feel alive and playful.

### ✨ Glass-morphism
Modern glass-like cards with blur effects and transparency create depth and visual interest.

### 🎪 Wobble Effects
Interactive elements wobble when hovered, adding personality and fun to user interactions.

### 💫 Glowing Effects
Elements glow with rainbow colors, creating a magical and engaging user experience.

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy the dist folder to your hosting platform
```

### Backend (Heroku/Railway)
```bash
cd server
# Add your MongoDB connection string to environment variables
# Deploy to your hosting platform
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎉 Acknowledgments

- **React** - For the amazing component-based architecture
- **TailwindCSS** - For the utility-first CSS approach
- **Vite** - For the lightning-fast development experience
- **MongoDB** - For the flexible NoSQL database
- **Express.js** - For the robust backend framework

## 🎯 Future Enhancements

- [ ] 📱 Mobile app with React Native
- [ ] 🤖 AI-powered job matching
- [ ] 📊 Advanced analytics dashboard
- [ ] 🔔 Real-time notifications
- [ ] 🎨 More quirky animations
- [ ] 🌍 Multi-language support
- [ ] 📈 Performance optimizations

## 🐛 Bug Reports

If you find a bug, please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

## 💡 Feature Requests

Have an idea for a new quirky feature? Open an issue with:
- Description of the feature
- Why it would be useful
- Any mockups or examples

---

**Made with ❤️ and lots of 🎪 quirky animations!**

*"Grind, Believe, Achieve!"* ✨
