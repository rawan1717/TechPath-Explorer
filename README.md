# TechPath Explorer

TechPath Explorer is an interactive web application designed to help computer science students explore different technology career paths in a fun and personalized way.

Instead of displaying career information as plain text, the website presents the paths through an interactive tech map, a career quiz, saved paths, notes, and a personal dashboard.

---

## Project Overview

Many computer science students feel confused when choosing a technical path because there are many options such as Web Development, Artificial Intelligence, Cybersecurity, Data Analysis, UI/UX Design, and Cloud Computing.

TechPath Explorer helps students discover these areas by allowing them to:

- Explore different technology paths.
- Read short details about each path.
- Take a quiz to get a recommended career path.
- Save favorite paths.
- Add and manage learning notes.
- View their saved data in a personal dashboard.
- Create an account and access their own personalized data.

The website is designed to be interactive, simple, and visually engaging.

---

## Project Goals

The main goals of TechPath Explorer are:

- Help students discover suitable technology career paths.
- Make career exploration more interactive and enjoyable.
- Provide a personalized recommendation using a quiz.
- Allow users to save favorite paths and notes.
- Store user data safely in MongoDB.
- Apply authentication so each user can access their own data.
- Build a full-stack web application using Node.js, Express, MongoDB, EJS, HTML, CSS, and JavaScript.

---

## Main Features

### 1. Authentication System

Users can create an account, log in, log out, and access protected pages.

Features:

- Register
- Login
- Logout
- User profile
- Protected routes
- User session
- User data linked to the logged-in account

Protected pages include:

- Dashboard
- Profile
- Quiz
- Explore
- Path Details

---

### 2. Tech Map and Career Paths

The Explore page displays different technology career paths in an interactive style.

Available career paths include:

- Web Development
- Artificial Intelligence
- Cybersecurity
- Data Analysis
- UI/UX Design
- Cloud Computing

Each path includes:

- Title
- Category
- Short description
- Full description
- Skills
- Tools
- Project ideas
- Difficulty level
- Quiz tags

---

### 3. Career Quiz and Recommendation

The Career Quiz helps users discover the most suitable technology path based on their answers.

The quiz uses object-oriented JavaScript and ES6 classes, including:

- `Question`
- `Quiz`
- `Result`

The recommendation system compares the user's selected answer tags with the `quizTags` stored in each career path.

Users can save their quiz result, and the latest recommendation appears in the Dashboard.

---

### 4. Favorites and Notes Dashboard

The Dashboard allows each user to manage their own learning data.

Users can:

- View saved favorite paths
- Remove favorite paths
- Add notes
- Edit notes
- Delete notes
- View their latest quiz recommendation

All dashboard data is linked to the logged-in user.

---

## Flow Chart

```text
Start
  |
  v
Home Page
  |
  v
Register / Login
  |
  v
Authenticated User
  |
  +----------------------+
  |                      |
  v                      v
Explore Tech Map       Career Quiz
  |                      |
  v                      v
View Path Details      Get Recommendation
  |                      |
  v                      v
Save Favorite          Save Quiz Result
  |                      |
  +----------+-----------+
             |
             v
        Dashboard
             |
             v
 Favorites + Notes + Last Quiz Recommendation
             |
             v
          Logout
```

---

## Website Pages

| Page | Description |
|---|---|
| Home | Introduces the website and its purpose |
| Register | Allows new users to create an account |
| Login | Allows users to log in |
| Profile | Displays user profile information |
| Explore | Displays the interactive tech map |
| Path Details | Shows full details about a selected career path |
| Quiz | Allows users to take the career recommendation quiz |
| Dashboard | Shows saved paths, notes, and quiz recommendation |

---

## REST API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in an existing user |
| GET | `/auth/logout` | Log out the current user |

### Career Path APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/paths` | Get all career paths |
| GET | `/api/paths/:id` | Get one career path by ID |

### Quiz APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/quiz/result` | Save quiz result |
| GET | `/api/quiz/result` | Get quiz results for the logged-in user |
| DELETE | `/api/quiz/result/:id` | Delete a quiz result |

### Dashboard, Favorites, and Notes APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Get dashboard data |
| POST | `/api/favorites` | Save a favorite career path |
| DELETE | `/api/favorites/:id` | Remove a favorite career path |
| POST | `/api/notes` | Add a note |
| GET | `/api/notes` | Get user notes |
| PUT | `/api/notes/:id` | Edit a note |
| DELETE | `/api/notes/:id` | Delete a note |

---

## Technologies Used

- HTML
- CSS
- JavaScript
- ES6 Classes
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- EJS
- Express Session
- Passport.js
- GitHub

---

## Object-Oriented JavaScript

The project includes object-oriented JavaScript in the quiz feature.

Classes used:

- `Question`
- `Quiz`
- `Result`

These classes help organize quiz questions, user answers, scoring logic, and the final recommendation result.

---

## Database

The project uses MongoDB Atlas to store persistent data.

Main collections:

- `users`
- `careerpaths`
- `quizresults`
- `favorites`
- `notes`

Each user's saved data is connected to their own user ID, so users only see their own quiz results, favorites, and notes.

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/aryamsaleh/TechPath-Explorer.git
```

### 2. Open the Project Folder

```bash
cd TechPath-Explorer
```

### 3. Install Dependencies

```bash
npm install
```

If PowerShell blocks npm, use:

```bash
npm.cmd install
```

### 4. Create `.env` File

Create a `.env` file in the root folder and add:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

Example:

```env
PORT=3000
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/TechPathExplorer?retryWrites=true&w=majority
SESSION_SECRET=techpath-secret
```

### 5. Run the Project

```bash
node app.js
```

### 6. Open the Website

```text
http://localhost:3000
```

---

## Screenshots

### Home Page

<img width="1920" height="1128" alt="Home Page" src="https://github.com/user-attachments/assets/2ff74764-d854-4154-8824-c8d97c5ae6c1" />

### Explore / Tech Map Page

<img width="1920" height="1128" alt="Explore" src="https://github.com/user-attachments/assets/1609c535-0587-4afb-8b21-e16a22409ff9" />


<img width="1920" height="1128" alt="Explore (2)" src="https://github.com/user-attachments/assets/0dff48ad-079f-43fd-9656-5d2732828d9a" />


<img width="1920" height="1128" alt="Explore3" src="https://github.com/user-attachments/assets/fc258343-0c50-4aec-a470-a6aec7ee3e49" />

### Quiz Page

<img width="1920" height="1128" alt="Quiz" src="https://github.com/user-attachments/assets/bebddf76-b6fd-4c5b-a50d-bef005f77af2" />

<img width="1920" height="1128" alt="Quiz2" src="https://github.com/user-attachments/assets/460a0aaa-d0d2-42ae-b5a0-0b561afeb446" />


### Dashboard Page

<img width="1920" height="1128" alt="Dashboard" src="https://github.com/user-attachments/assets/6032223a-6d27-40f2-8c1c-7c04ee7b06e9" />

<img width="1920" height="1128" alt="Dashboard2" src="https://github.com/user-attachments/assets/13f0be5a-bb31-4670-9e5c-0801420aec10" />


### Profile Page
<img width="1920" height="1128" alt="Profile" src="https://github.com/user-attachments/assets/fdb59bf0-80e7-4776-b22e-3eab08990fa5" />



### Log in & Register

<img width="1920" height="1128" alt="Login Register" src="https://github.com/user-attachments/assets/608954e9-fd9b-49ef-beec-06c635f9b249" />

---

## Future Work

Possible future improvements:

- Add more career paths.
- Improve the recommendation algorithm.
- Add learning resources for each path.
- Add progress tracking for each user.
- Add badges or achievements.
- Improve mobile responsiveness.
- Add admin panel to manage career paths.
- Add more detailed quiz analytics.

---

## Resources

- MongoDB Atlas Documentation
- Express.js Documentation
- Mongoose Documentation
- Passport.js Documentation
- Font Awesome Icons
- Google Fonts
- Course lectures and lab materials

---

## Team Members and Contributions

| Student Name | Main Contribution |
|---|---|
| Aryam Alsuayqir | Developed the Tech Map and Career Paths feature, including displaying career path cards, path details, CareerPath model, and career path APIs. |
| Norah Alharthi | Developed the Quiz and Recommendation feature, including quiz questions, ES6 classes, recommendation logic, QuizResult model, and quiz result APIs. |
| Rawan Bayounis | Developed the Favorites, Notes, and Dashboard feature, including saving/removing favorite paths, adding/editing/deleting notes, and displaying dashboard data. |
| Zainab Alduabil | Developed the Authentication and User Profile feature, including register, login, logout, protected routes, user sessions, and user profile page. |

---

## GitHub Collaboration

The team used GitHub for collaboration. Each member worked on a separate feature branch and contributed to the project through commits and pull requests.

Examples of branches:

- `authentication-system`
- `feature/tech-map-paths`
- `feature/quiz-recommendation`
- `feature/dashboard-notes`

---

## Project Status

The main features are completed:

- Authentication system
- Protected pages
- Interactive career paths
- Quiz recommendation
- Favorites
- Notes
- Dashboard
- MongoDB integration
- REST APIs

---


