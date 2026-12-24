# Learnora — Student Learning & Internship Platform

**NextGen Learners Winter Internship Program 2027**  
**Name:** Nandni Lohana  
**Department:** Mobile App Development  
**Technology:** React Native (Expo SDK 58)

---

## App Overview

**Learnora** is a clean, modern, gradient-based mobile application concept designed for students to discover skill-building courses, explore internship opportunities, save favorites, apply directly, and manage their learning profile in one place.

---

## Screens & Functionality

### 1. Splash Screen (`src/screens/SplashScreen.js`)
- Displays the animated Learnora brand logo, tagline (*"Learn Today, Lead Tomorrow."*), and ambient gradient background.
- Includes a smooth progress bar animation and automatically navigates to the Login/Sign-Up screen.

### 2. Login & Sign-Up Screen (`src/screens/AuthScreen.js`)
- Allows switching between **Login** and **Sign-Up** modes using segmented tabs.
- Includes real-time form validation (full name, email format, password length) and show/hide password toggle.
- Features a **Forgot Password** modal with email validation and confirmation feedback.

### 3. Home Screen (`src/screens/HomeScreen.js`)
- Personalized greeting header with quick avatar navigation to the Profile screen.
- Live search bar and horizontal category filter pills (*All, Web Development, Mobile Development, AI & Machine Learning, UI/UX Design*).
- Gradient quick stats banner showing enrolled courses, applied internships, and saved internships.
- Sections for **Featured Courses**, **Latest Internships**, and **Recommended for You**.

### 4. Internship Details Screen (`src/screens/InternshipDetailsScreen.js`)
- Displays company logo badge, role title, location, duration, stipend, and required skills.
- Detailed breakdown of **About the Internship**, **Responsibilities**, and **Requirements**.
- Interactive **Bookmark** toggle (in both header and bottom bar) and **Apply Now** button with a confirmation modal.

### 5. User Profile Screen (`src/screens/ProfileScreen.js`)
- Gradient student identity card with avatar initials, name, email, and live stats.
- Displays **Education**, **Skills**, **Enrolled Courses**, and **Applied Internships** (all clickable to view details).
- Includes an **Edit Profile** modal (name, education, university, skills) with validation and a **Logout** confirmation dialog.

### Bonus Screens Included
- **Courses Screen** (`src/screens/CoursesScreen.js`) — Browse, search, and filter all courses by category.
- **Course Details Screen** (`src/screens/CourseDetailsScreen.js`) — View course curriculum, metadata, instructor info, and enroll.
- **Internships Screen** (`src/screens/InternshipsScreen.js`) — Filter internships by *All, Remote, Hybrid, On-site,* or *Saved*.

---

## Technology Stack

- **Framework:** React Native with **Expo SDK 58**
- **Navigation:** React Navigation (Native Stack + Bottom Tabs)
- **Styling & UI:** `expo-linear-gradient`, `@expo/vector-icons` (Ionicons), custom design tokens (`src/constants/theme.js`)
- **State Management:** React Context API (`src/context/AppContext.js`)

---

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Expo server:
   ```bash
   npx expo start --clear
   ```
3. Scan the QR code with **Expo Go (SDK 58)** on Android/iOS, or run on web:
   ```bash
   npm run web
   ```

### Demo Login Credentials
- **Email:** `nandni.lohana@learnora.edu`
- **Password:** `learnora2027`

---

## Submission Checklist
- [x] Splash Screen
- [x] Login & Sign-Up Screen
- [x] Home Screen (Courses & Internships)
- [x] Internship Details Screen
- [x] User Profile Screen
- [x] Screen-by-screen explanation (`README.md`)
- [x] Technology used (React Native / Expo SDK 58)
- [x] Full Name & Department included
- [ ] Add mobile screenshots before submitting in the WhatsApp group
