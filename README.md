# 🎓 SkillBridge — Vocational Learning Platform for Northern Nigeria

> **Free. Certified. In Your Language.**
> Empowering traders, students, and educators across Northern Nigeria with practical vocational skills.

---

## 🌍 Overview

SkillBridge is a free vocational e-learning platform built specifically for Northern Nigeria. It provides high-quality, certified training in practical trades — delivered in **5 local languages**, taught by **experienced local mentors**, and powered by an **AI learning assistant**.

Built as a submission for **3MTT Nigeria**, SkillBridge directly addresses the skills gap that keeps millions of young people in Northern Nigeria from accessing economic opportunity.

---

## 🚀 Live Demo

🔗 **[View Live Site](https://Rahma-Iro.github.io/skillbridge)**

> Replace the link above with your actual GitHub Pages URL after deployment.

---

## 📸 Screenshots

| Homepage | Course Page | Dashboard |
|----------|-------------|-----------|
| Hero with stats & courses | Curriculum, outcomes, enroll card | Learner & teacher views |

---

## ✨ Features

- 🎓 **6 Free Vocational Courses** — Carpentry, Tailoring, Plumbing & Electrical, Phone Repair, Agriculture, Digital Skills
- 👨‍🏫 **6 Expert Local Mentors** — Real professionals from Northern Nigeria with full profiles, ratings, and contact
- 🌐 **5 Language Support** — English, Hausa, Fulani, Shuwa, Nupe
- 🤖 **AI Learning Assistant (SkillBot)** — Powered by Google Gemini, answers questions in English or Hausa
- 🔐 **Authentication System** — Register, login, enroll in courses, track progress
- 📊 **Personal Dashboard** — Learner progress tracking + Teacher teaching stats
- 📜 **Certificates of Completion** — Every course is free and certified
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- 🌱 **UN SDG Aligned** — SDG 1, 4, 8, and 13

---

## 🗂️ Project Structure

```
skillbridge/
├── index.html              # Homepage
├── config.js               # All data: courses, mentors, translations
├── css/
│   └── styles.css          # Full design system (Manrope + DM Sans)
├── js/
│   ├── auth.js             # Authentication manager
│   └── chatbot.js          # Gemini AI chatbot
└── pages/
    ├── course.html         # Course detail page (dynamic, ?id=N)
    ├── mentor.html         # Mentor profile page (dynamic, ?id=N)
    ├── dashboard.html      # Learner & teacher dashboard
    ├── login.html          # Login with demo accounts
    ├── register.html       # Registration with user type selector
    ├── chat.html           # AI assistant chat interface
    └── mentor-1..6.html    # Redirect stubs → mentor.html?id=N
```

---

## 📚 Courses

| # | Course | Mentor | Duration | Level |
|---|--------|--------|----------|-------|
| 1 | 🪓 Carpentry Basics | Malam Abubakar | 4 Weeks | Beginner |
| 2 | 👗 Tailoring & Sewing | Hajiya Zainab | 6 Weeks | Beginner |
| 3 | 🔧 Plumbing & Electrical | Engineer Hassan | 5 Weeks | Intermediate |
| 4 | 📱 Mobile Phone Repair | Mallam Sule | 4 Weeks | Intermediate |
| 5 | 🌾 Climate-Smart Agriculture | Farmer Isa | 8 Weeks | Intermediate |
| 6 | 💻 Digital Skills for Business | Amina Tech | 3 Weeks | Beginner |

---

## 🔑 Demo Accounts

You can test the platform immediately using these demo credentials:

| Role | Email | Password |
|------|-------|----------|
| Learner | `learner@demo.com` | `demo123` |
| Teacher | `teacher@demo.com` | `demo123` |

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Structure & semantic markup |
| CSS3 | Custom design system, responsive layout |
| Vanilla JavaScript | Auth, routing, dynamic rendering |
| Google Gemini API | AI chatbot (SkillBot) |
| localStorage | User auth, enrollment, chat history |
| Google Fonts | Manrope + DM Sans typography |
| GitHub Pages | Hosting & deployment |

> No frameworks. No dependencies. Pure HTML, CSS, and JavaScript — keeping it accessible and lightweight for users with limited data.

---

## 🌱 UN SDG Alignment

| Goal | How SkillBridge Contributes |
|------|-----------------------------|
| **SDG 1** — No Poverty | Free vocational training creates income-generating skills |
| **SDG 4** — Quality Education | Certified, inclusive, multilingual education for all |
| **SDG 8** — Decent Work & Growth | Pathways to employment and entrepreneurship |
| **SDG 13** — Climate Action | Climate-smart agriculture teaches sustainable farming |

---

## 🚀 Getting Started

### Run Locally
1. Clone or download this repository
2. Open `index.html` in any web browser
3. No build tools or server required — it runs entirely in the browser

```bash
git clone https://github.com/Rahma-Iro/SkillBridge.git
cd skillbridge
# Open index.html in your browser
```

### Deploy to GitHub Pages
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch → `/ (root)`
4. Your site will be live at `https://Rahma-Iro.github.io/skillbridge`

---

## 🔧 Configuration

To use a real Gemini AI key, open `js/chatbot.js` and replace the API key:

```javascript
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
```

Get a free key at [aistudio.google.com](https://aistudio.google.com)

---

## 👨‍💻 Built By

Developed with passion for the **3MTT Nigeria** fellowship program.

> *"Bridging the skills gap in Northern Nigeria — one learner at a time."*

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
