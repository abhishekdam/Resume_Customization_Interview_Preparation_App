# ResumeTailor AI PRO 🚀
> **AI-Powered Resume Optimization, Cover Letter Generator & Strategic Interview Prep Suite**

ResumeTailor AI PRO is a full-stack, AI-driven application designed to help job seekers align their base resume with target job descriptions in seconds. Built using a sleek **Frosted Glass** dark aesthetic with high-contrast document previews, it delivers real-time ATS keyword matching, tailored bullet points, custom cover letters, and an interactive interview strategy dashboard powered by **Google Gemini 3.6 Flash**.

---

## ✨ Key Features

### 📄 1. Base Resume & Target JD Input Studio
- **Dual-Pane Input Workspace**: Side-by-side text editors for pasting or uploading your Base Resume and Target Job Description (`.txt` upload supported).
- **Metadata Configuration**: Customizable target job title and company name input fields.
- **One-Click Role Presets**: Pre-populated sample presets for popular roles (*Full Stack Engineer*, *UX Designer*, *AI Engineer*).
- **Word & Character Analytics**: Real-time length indicators and minimum content guidance.

---

### 📊 2. ATS Score & Keyword Optimization Engine
- **Radial Score Dial**: Visual gauge displaying total ATS match index (0–100%).
- **4-Point Breakdown Analytics**:
  - **Target Keyword Match**: Percentage of key JD skills identified in the resume.
  - **Parser Format Quality**: Layout, heading, and structural readability for ATS scanners.
  - **Quantified Metrics**: Density of measurable impacts and percentages.
  - **Role & Seniority Fit**: Alignment with required experience level and core responsibilities.
- **Keyword Matrix & Filter**: Categorized view of matched vs. recommended keywords with AI rationale popovers for each term.

---

### 📑 3. Tailored Resume Preview & Editor
- **High-Contrast Paper Preview**: Clean, printable document layout showing tailored sections.
- **Auto-Embedded JD Keywords**: Visual tags (`✓ Keyword`) indicating where job description keywords were seamlessly inserted into bullet points.
- **Editable Summary**: In-line text editing for fine-tuning the professional profile.
- **One-Click Export**: Copy full resume text to clipboard or download as a `.txt` document.

---

### ✉️ 4. Targeted Cover Letter Generator
- **Role-Specific Context**: Automatically weaves candidate accomplishments with company goals and job requirements.
- **Editable Content**: Full text editing for personal touch adjustments.
- **Export Options**: Copy or download as `.txt`.

---

### 🎯 5. AI Strategic Interview Prep Dashboard
- **Top Technical & Behavioral Questions**: Anticipates questions specific to the role and candidate profile.
- **STAR Method Response Guides**: Interactive tabs for **Situation**, **Task**, **Action**, and **Result** for structured interview answers.
- **Pro Answer Hints**: Collapsible hints and strategic talking points.
- **Portfolio & Project Highlights**: Identifies top projects to pitch, along with key metrics to cite during discussions.
- **Red Flags & Skill Gap Mitigation**: Detects potential skill gaps and provides confidence-building response templates.

---

### ⚡ 6. Dual AI / Heuristic Processing Architecture
- **Server-Side Gemini Integration**: Proxy API route connecting to Google Gemini AI SDK (`@google/genai`) with zero key exposure to the browser.
- **Smart Offline Fallback**: Intelligently switches to structured heuristic analysis if no API key is present.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS 4, Lucide React Icons
- **Backend / API**: Node.js, Express (custom server entry point), ESBuild
- **AI Engine**: `@google/genai` (Google Gemini 3.6 Flash)
- **Styling Theme**: Frosted Glass dark interface with high-contrast document viewports

---

## 🧭 Step-by-Step User Walkthrough

1. **Select or Enter Target Role**
   - Enter your target **Role Title** (e.g. *Senior Frontend Engineer*) and **Company Name** (e.g. *TechNova Solutions*), or click one of the quick **Samples** in the top header.

2. **Supply Base Resume & Job Description**
   - Paste your current resume into the **Base Resume** editor (or click *Upload*).
   - Paste the target job posting requirements into the **Target Job Description** editor.

3. **Generate Tailored Suite**
   - Click the central **Tailor & Generate Interview Strategy** button.
   - Watch the animated progress bar as AI processes keyword mapping, bullet optimization, cover letter generation, and interview strategy.

4. **Review ATS Alignment & Matrix**
   - Inspect your **ATS Score** and 4-point breakdown metrics.
   - Switch to the **ATS Keywords** tab to review matched vs. recommended skills.

5. **Customize & Export Resume / Cover Letter**
   - Switch to the **Tailored Resume** or **Cover Letter** tabs.
   - Click **Edit** to adjust text directly, then click **Copy Full Text** or **Export TXT** to save your files.

6. **Prepare for the Interview**
   - Open the **Interview Prep** tab.
   - Expand top questions, explore **STAR Method** answer blueprints, and practice response scripts for potential red flags.

---

## 🚀 Environment & Setup

### Environment Variables
For real AI generation, set the Gemini API key in `.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Development Commands
```bash
# Run development server
npm run dev

# Lint codebase
npm run lint

# Build production bundle
npm run build
```
