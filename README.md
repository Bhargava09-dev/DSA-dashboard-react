# 🚀 DSAFlow – DSA Interview Preparation Dashboard

**DSAFlow** is a React-based DSA Interview Preparation Dashboard designed to help students and aspiring software developers organize their Data Structures and Algorithms preparation, track daily goals, manage coding practice, and improve revision consistency.

Instead of using multiple platforms to track preparation, DSAFlow provides a centralized workspace to monitor learning progress and stay consistent with interview preparation.

🌐 **Live Demo:** https://dsa-dashboard-react.netlify.app

---

## ✨ Features

### 📊 Dashboard Overview
- View total problems solved.
- Track daily preparation progress.
- Monitor interview readiness.
- View pending revision tasks.
- Track daily problem-solving targets.

### 📚 DSA Question Bank
- Preloaded DSA practice questions.
- Add custom coding questions.
- Filter questions by topic.
- Filter by difficulty (Easy, Medium, Hard).
- Track question status (Not Started, Attempted, Solved).
- Open external problem links.

### 🎯 Daily Practice Tracker
- Create daily study tasks.
- Mark completed activities.
- Monitor daily targets.
- Track remaining tasks.

### 📅 Weekly Study Planner
- Organize DSA preparation from Monday to Sunday.
- Assign topics to specific days.
- Set daily problem-solving goals.
- Track completed weekly activities.

### 🔄 Smart Revision System
- Automatic revision scheduling after solving problems.
- Spaced repetition intervals:
  - 1 day
  - 3 days
  - 7 days
  - 14 days
- Track upcoming and overdue revisions.
- Restart revision cycles when a concept needs more practice.

### 🗺️ DSA Topic Roadmap
- Organized DSA learning roadmap.
- Track topic-wise problem completion.
- Identify learning progress.
- Navigate directly to topic-specific questions.

### 📈 Performance Analytics
- Topic-wise problem-solving statistics.
- Solved, attempted, and pending question distribution.
- Interview readiness percentage.
- Identify topics that require additional practice.

### 📝 Personal DSA Notes
- Create and save personal notes.
- Record problem-solving approaches.
- Store important concepts and interview tips.
- Delete notes when no longer needed.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development and build tool |
| CSS3 | Styling and responsive UI |
| Lucide React | Icons |
| Recharts | Data visualization |
| LocalStorage | Client-side data persistence |
| Netlify | Deployment |

---

## 📂 Project Structure

```text
dsa-dashboard/
│
├── public/
│
├── src/
│   ├── App.jsx          # Main application and dashboard logic
│   ├── App.css          # Application styling
│   ├── index.css        # Global styles
│   └── main.jsx         # React entry point
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd dsa-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

```text
http://localhost:5173
```

---

## 💾 Data Persistence

DSAFlow uses browser LocalStorage to save:

- Question bank and solving status.
- Daily study tasks.
- Weekly study plans.
- Revision schedules.
- Personal notes.
- Daily problem-solving targets.

**Note:** Data is stored locally in the browser. It is not synchronized across devices or accounts.

---

## 🚀 Future Enhancements

- User authentication and authorization.
- MongoDB cloud database integration.
- Personalized preparation dashboard.
- Company-wise interview question bank.
- Coding streak calendar.
- Advanced spaced repetition algorithm.
- Mock interview preparation.
- Daily and weekly performance reports.

---

## 🎯 Project Objective

The main objective of DSAFlow is to make DSA interview preparation more structured, consistent, and measurable by combining daily task management, question tracking, revision scheduling, and performance analytics in a single application.

---

## 👨‍💻 Author

Developed as a personal project to improve DSA preparation and software engineering interview readiness.

**Built with ❤️ using React.js**

🌐 **Live Application:** https://dsa-dashboard-react.netlify.app

⭐ If you find this project useful, consider giving the repository a star!
