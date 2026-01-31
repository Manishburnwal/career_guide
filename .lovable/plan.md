

# Coding & Career Hub – Implementation Plan

## Overview
A comprehensive AI-powered career guidance platform that helps students and developers track coding progress, identify weaknesses, and measure interview readiness through a unified dashboard experience.

---

## Design Direction
**Modern & Minimal Style**
- Clean white backgrounds with subtle gray tones
- Generous whitespace and clear typography
- Accent colors for progress indicators and key actions
- Card-based modular layout
- Smooth animations and transitions
- Fully responsive across all devices

---

## Core Pages & Features

### 1. Dashboard (Home)
The central hub displaying an overview of all key metrics:
- **Interview Readiness Score** – Dynamic percentage score front and center
- **Quick Stats** – Problems solved, current streak, active goals
- **Today's Plan** – Daily tasks at a glance
- **Progress Overview** – Visual charts for DSA coverage
- **Weak Areas Alert** – Highlighted topics needing attention

### 2. Goal Setup & Personalization
Initial onboarding flow and settings:
- Target role selection (Frontend, Backend, Full Stack, Data, AI/ML)
- Current skill level assessment
- Timeline setting (3, 6, or 12 months)
- Personalized learning path generated based on inputs
- Edit goals anytime from settings

### 3. DSA Progress Tracker
Comprehensive coding activity tracking:
- **Manual Entry Form** – Log problems with topic, difficulty, platform, time spent
- **Topic Distribution Chart** – Visual breakdown (Arrays, DP, Graphs, etc.)
- **Difficulty Distribution** – Easy/Medium/Hard pie chart
- **Streak Calendar** – GitHub-style contribution heatmap
- **Statistics** – Total solved, daily average, best streak
- **Future-ready**: Architecture designed for LeetCode/HackerRank API integration

### 4. AI Weakness Analyzer
Intelligent analysis of learning patterns:
- Identifies avoided or weak topics based on activity data
- Detects patterns: time spent vs. success rate
- Highlights conceptual gaps vs. implementation struggles
- Generates focused practice recommendations
- Visual weakness map with severity indicators

### 5. Daily Coding Plan Generator
Personalized adaptive learning schedule:
- **Three daily tasks**: One DSA problem, one development task, one revision
- Adapts based on performance and missed days
- Difficulty adjusts to current skill level
- Progress checkboxes with streak tracking
- Weekly overview and planning

### 6. Project-Based Career Mapping
Resume-worthy project recommendations:
- Curated project ideas based on career goal and skill gaps
- Each project includes:
  - Objective and scope
  - Difficulty level
  - Skills demonstrated
  - Resume impact rating
- Track project progress and completion
- **GitHub Integration** (future): Import repos to auto-track projects

### 7. Resume Analyzer
AI-powered resume evaluation:
- Upload resume (PDF/DOCX)
- ATS compatibility score
- Keyword analysis against target role
- Section-by-section feedback
- Weak project description detection
- AI-generated improvement suggestions
- Before/after comparison view

### 8. Skill Gap Scanner
Compare your profile against job requirements:
- Input job description or select common roles
- Side-by-side comparison: Your skills vs. Required skills
- Missing skills highlighted
- Prioritized learning recommendations
- Estimated time to close each gap
- Integrated with learning plan

### 9. Interview Readiness Score
Single unified metric combining all factors:
- **DSA Coverage** (30%) – Topic completion and difficulty balance
- **Project Quality** (25%) – Resume-worthy projects completed
- **Resume Strength** (25%) – ATS score and keyword optimization
- **Consistency** (20%) – Streaks and daily plan completion
- Real-time updates as you progress
- Historical trend chart
- Milestone celebrations

---

## AI Integration (Lovable AI)
The AI mentor powers several features:
- **Weakness Analysis** – Pattern recognition in learning data
- **Resume Feedback** – Natural language suggestions
- **Skill Gap Analysis** – Intelligent job description parsing
- **Plan Generation** – Context-aware daily recommendations
- **Project Suggestions** – Personalized based on goals and gaps

---

## Data Storage
- All user data stored locally in browser (localStorage)
- Export/Import functionality for data backup
- No account required – instant access
- Privacy-first: data never leaves the user's device

---

## Technical Approach
- React with TypeScript for reliability
- Local storage for data persistence
- Lovable AI (via edge functions) for AI features
- Recharts for data visualizations
- Clean component architecture for maintainability
- Responsive design with Tailwind CSS

---

## User Flow
1. **First Visit** → Onboarding wizard collects goals
2. **Dashboard** → See personalized overview and today's tasks
3. **Track Progress** → Log DSA problems manually
4. **Get Insights** → AI analyzes patterns and suggests improvements
5. **Build Projects** → Follow recommendations for resume impact
6. **Analyze Resume** → Upload and get AI feedback
7. **Check Readiness** → Single score shows how interview-ready you are

