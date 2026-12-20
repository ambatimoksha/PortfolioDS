# Ambati Moksha — Data Science, AI & Machine Learning Portfolio

A modern, responsive portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, paired with an updated, ATS-friendly downloadable resume (`public/resume/Ambati_Moksha_Resume.pdf`).

## Key Sections

- **Hero** — Identity (`Computer Science Graduate | Data Science | AI & Machine Learning`), rotating focus text, replaceable portrait placeholder, **Download Resume** CTA, and direct GitHub / LinkedIn / Email links.
- **About Me** — Authentic introduction plus three highlight cards (*Data Science & Analytics*, *AI & Machine Learning*, *Generative AI & Intelligent Applications*).
- **My Learning Journey** — Interactive vertical timeline where every milestone scrolls directly to its corresponding section.
- **Technical Skills Dashboard** — Honest categorization with zero fake percentages. Microsoft Power BI is clearly marked as *Currently Learning* (beginner), and Java, HTML, and CSS are placed under *Additional Technical Knowledge*.
- **Featured Projects** —
  1. Heart Disease Prediction Using Machine Learning Techniques *(Proposed — Kaggle, Jupyter Notebook, VS Code, Logistic Regression & Random Forest, Streamlit, **Vercel** deployment)*
  2. Advanced End-to-End Customer Churn Prediction System *(Proposed — Python, SQL/MySQL, ML Classification, Power BI learning, **Vercel** deployment)*
  3. Connectify – Real-Time Video Conferencing Application *(Completed — MERN, Socket.IO, WebRTC · [GitHub](https://github.com/ambatimoksha/Connectify))*
- **Data Science** — End-to-end analytical workflow overview and core technical interests.
- **AI & Machine Learning** — Conceptual comparison (Traditional Chatbots vs. LLMs vs. RAG) and visual RAG architecture flow.
- **Education** — Genuine academic background with no graduation year or batch displayed.
- **Learning, Exploring & Growing** — Active training at 10K Coders Institute (*Currently Pursuing*) and self-study areas.
- **Achievements & Participation Certificates** — Smart India Hackathon (Internal) and Project Expo – Weather Report Analysis with original certificate links.
- **Certifications** — Exact order: (1) Data Science – 10K Coders Institute *(Currently Pursuing)*, (2) MERN Full Stack Web Development – Apna College, (3) Computer Networks and Internet Protocol – NPTEL.
- **Hobbies & Personal Interests** — Listening to Music and Reading Novels.
- **Coding & Professional Profiles** — Verified GitHub, LinkedIn, and LeetCode links, plus clean slots for HackerRank and GeeksforGeeks.
- **Contact** — Validation, error handling, and Formspree support (`VITE_FORMSPREE_ENDPOINT`) with an honest email-draft fallback until configured.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Environment Variables (Optional Contact Form Backend)

Copy `.env.example` to `.env` and set:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

Without `VITE_FORMSPREE_ENDPOINT`, the form validates inputs and opens a pre-filled `mailto:` draft or lets visitors copy the message — it never shows a fake submission success message.

## Vercel Deployment

1. Push this repository to GitHub (`https://github.com/ambatimoksha`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected **Vite** settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. (Optional) Add `VITE_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables**.
5. Deploy! `vercel.json` is already configured for SPA routing.

## Replacing Your Portrait Photo

Place your portrait image at `public/profile.jpg`, then set `photoUrl: '/profile.jpg'` inside `src/data/portfolioData.ts`.
