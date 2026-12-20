import type {
  AboutInfo,
  AchievementItem,
  CertificationItem,
  CodingProfileItem,
  EducationItem,
  HobbyItem,
  JourneyMilestone,
  LearningItem,
  NavLinkItem,
  PersonalInfo,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

// ============================================================================
// PERSONAL INFORMATION & VERIFIED SOURCE LINKS
// Source of truth: Ambati_Moksha_Resume_Latest (1).pdf
// Note: Graduation year, batch, and years since graduation are intentionally
//       omitted everywhere across the portfolio and updated resume.
// ============================================================================
export const personalInfo: PersonalInfo = {
  name: 'Ambati Moksha',
  initials: 'AM',
  mainHeading: 'Computer Science Graduate',
  professionalTitle: 'Data Science | AI & Machine Learning',
  supportingTagline:
    'Turning Data into Insights, Intelligence, and Meaningful Solutions.',
  secondaryTagline:
    'Exploring Data, Building Intelligent Solutions, and Transforming Insights into Impact.',
  heroIntro:
    'I enjoy exploring data, identifying patterns, understanding analytical techniques, and discovering how artificial intelligence and machine learning can solve practical problems.',
  rotatingRoles: [
    'Data Science',
    'Artificial Intelligence',
    'Machine Learning',
    'Data Analytics',
    'Predictive Modeling',
    'Generative AI',
    'Business Intelligence',
  ],
  identityHeadline:
    'Computer Science Graduate | Data Science | Artificial Intelligence | Machine Learning',
  location: 'Hyderabad, India',
  email: 'mokshaambati2002@gmail.com',
  phone: '7780476233',
  // To display your own portrait, add public/profile.jpg and set photoUrl: '/profile.jpg'
  photoUrl: null,
  resumeUrl: '/resume/Ambati_Moksha_Resume.pdf',
  resumeFileName: 'Ambati_Moksha_Resume.pdf',
  portfolioUrl: 'https://portfolio-one-weld-57.vercel.app/',
  contactFormEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  socials: {
    github: 'https://github.com/ambatimoksha',
    linkedin: 'https://www.linkedin.com/in/ambatimoksha',
    leetcode: 'https://leetcode.com/u/Ambati_Moksha/',
    email: 'mailto:mokshaambati2002@gmail.com',
  },
};

export const navLinks: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'data-science', label: 'Data Science' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'education', label: 'Education' },
  { id: 'learning', label: 'Learning' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
];

export const technicalInterests: string[] = [
  'Data Science',
  'Artificial Intelligence',
  'Machine Learning',
  'Data Analytics',
  'Python Programming',
  'SQL',
  'Statistical Analysis',
  'Predictive Modeling',
  'Power BI',
  'Large Language Models',
  'Retrieval-Augmented Generation',
  'Data Visualization',
];

export const aboutInfo: AboutInfo = {
  paragraphs: [
    'I am a Computer Science Engineering graduate with a strong interest in Data Science, Artificial Intelligence, Machine Learning, and data-driven problem-solving.',
    'I enjoy working with data, exploring patterns, analyzing information, and understanding how machine learning algorithms can be used to solve practical challenges.',
    'I am currently pursuing Data Science training at 10K Coders Institute, where I am expanding my knowledge of Python, data analysis, machine learning, and related technologies.',
    'I am also exploring modern AI technologies, including Large Language Models and Retrieval-Augmented Generation.',
    'I enjoy continuous learning, analytical thinking, and developing practical projects that demonstrate how data and intelligent technologies can create meaningful solutions.',
  ],
  highlights: [
    {
      title: 'Data Science & Analytics',
      description:
        'Building foundations in Python, SQL, data cleaning, exploratory data analysis, statistical interpretation, and data visualization.',
      icon: 'BarChart3',
    },
    {
      title: 'AI & Machine Learning',
      description:
        'Learning supervised and unsupervised algorithms, model training, evaluation metrics, and practical predictive modeling workflows.',
      icon: 'BrainCircuit',
    },
    {
      title: 'Generative AI & Intelligent Applications',
      description:
        'Exploring how Large Language Models, embeddings, vector databases, and Retrieval-Augmented Generation power document-aware apps.',
      icon: 'Sparkles',
    },
  ],
};

// ============================================================================
// MY LEARNING JOURNEY – INTERACTIVE TIMELINE
// Genuine verified dates preserved where available; NO graduation year/batch.
// ============================================================================
export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'milestone-education',
    timestampLabel: '01 · CSE Foundation',
    type: 'education',
    status: 'completed',
    statusLabel: 'Completed',
    period: 'Undergraduate Education',
    title: 'Bachelor of Technology – Computer Science & Engineering',
    subtitle: 'Malla Reddy College of Engineering for Women, Hyderabad',
    institution: 'Foundational Engineering Studies',
    description:
      'Built core foundations in computer science, programming fundamentals, database management, computer networks, and analytical problem-solving.',
    tags: ['Computer Science', 'DBMS', 'Computer Networks', 'Problem Solving'],
    jumpToSectionId: 'education',
    jumpLabel: 'View Education',
  },
  {
    id: 'milestone-programming',
    timestampLabel: '02 · Programming & SQL',
    type: 'programming',
    status: 'completed',
    statusLabel: 'Foundation Built',
    period: 'Technical Fundamentals',
    title: 'Programming Fundamentals, Python, SQL & Web Exposure',
    subtitle: 'Analytical Scripting, Databases & Additional Technical Knowledge',
    institution: 'Independent Practice & Coursework',
    description:
      'Developed foundational programming knowledge in Python, relational querying with SQL and MySQL, plus additional technical knowledge in Java, HTML, and CSS. Participated in Project Expo (Apr 2022) and Smart India Hackathon Internal Round (Sep 2023).',
    tags: ['Python', 'SQL / MySQL', 'Java (Additional)', 'HTML & CSS (Additional)'],
    jumpToSectionId: 'skills',
    jumpLabel: 'Explore Technical Skills',
  },
  {
    id: 'milestone-certifications',
    timestampLabel: '03 · Verified Coursework',
    type: 'training',
    status: 'completed',
    statusLabel: 'Completed',
    period: "Jan '23 – Apr '23 · Nov '25 – Jan '26",
    title: 'NPTEL & Technical Certifications',
    subtitle: 'Computer Networks (NPTEL) & MERN Full Stack (Apna College)',
    institution: 'Verified Certificates',
    description:
      'Completed NPTEL coursework in Computer Networks and Internet Protocol and earned the MERN Full Stack Web Development certification from Apna College, strengthening structured engineering and problem-solving skills.',
    tags: ['NPTEL', 'Apna College', 'Computer Networks', 'Technical Discipline'],
    jumpToSectionId: 'certifications',
    jumpLabel: 'View Certifications',
  },
  {
    id: 'milestone-datascience',
    timestampLabel: '04 · Data Science Training',
    type: 'training',
    status: 'pursuing',
    statusLabel: 'CURRENTLY PURSUING',
    period: 'Ongoing Training',
    title: 'Data Science Training at 10K Coders Institute',
    subtitle: 'Python, Data Analysis, SQL, Machine Learning & BI Exploration',
    institution: '10K Coders Institute',
    description:
      'Actively expanding my practical understanding of Python for Data Science, exploratory data analysis, statistical thinking, SQL analytics, predictive modeling, and beginner-level Power BI dashboarding.',
    tags: ['10K Coders Institute', 'Python', 'EDA', 'Machine Learning', 'Power BI (Learning)'],
    jumpToSectionId: 'learning',
    jumpLabel: 'View Ongoing Learning',
  },
  {
    id: 'milestone-projects',
    timestampLabel: '05 · Practical Projects',
    type: 'projects',
    status: 'completed',
    statusLabel: '1 Built · 2 Proposed',
    period: 'Project Portfolio',
    title: 'Data Science, ML & Full-Stack Projects',
    subtitle: 'Heart Disease ML, Customer Churn & Connectify',
    institution: 'Portfolio Project Showcase',
    description:
      'Combining a completed real-time web application (Connectify) with two proposed end-to-end Data Science & Machine Learning systems planned for guided build and Vercel deployment.',
    highlights: [
      'Heart Disease Prediction Using Machine Learning Techniques (Proposed · Vercel)',
      'Advanced End-to-End Customer Churn Prediction System (Proposed · Vercel)',
      'Connectify – Real-Time Video Conferencing Application (Completed · GitHub)',
    ],
    tags: ['Scikit-learn', 'Streamlit', 'SQL', 'Power BI', 'Vercel', 'Socket.IO', 'WebRTC'],
    jumpToSectionId: 'projects',
    jumpLabel: 'Explore All Projects',
  },
  {
    id: 'milestone-ai-exploration',
    timestampLabel: '06 · AI & Generative AI',
    type: 'ai',
    status: 'learning',
    statusLabel: 'Exploring',
    period: 'Current Focus',
    title: 'Machine Learning, LLMs & RAG Exploration',
    subtitle: 'Understanding Modern Intelligent Applications',
    institution: 'Continuous Self-Learning',
    description:
      'Learning how existing Large Language Models, text embeddings, vector databases like FAISS, and Retrieval-Augmented Generation work together to answer questions grounded in real documents.',
    tags: ['LLMs', 'RAG', 'Embeddings', 'Vector Databases', 'NLP'],
    jumpToSectionId: 'ai-ml',
    jumpLabel: 'Explore AI & ML Section',
  },
];

// ============================================================================
// TECHNICAL SKILLS DASHBOARD (Zero fake percentages or proficiency bars)
// ============================================================================
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    category: 'Programming Languages',
    subtitle: 'Core languages supporting data analysis and database querying',
    icon: 'Code2',
    skills: [
      {
        name: 'Python',
        status: 'Core Foundation',
        description:
          'Primary language for data analysis, scripting, machine learning exploration, and API-based backend tasks.',
        highlights: ['Python Fundamentals', 'Data Handling', 'API Scripting'],
      },
      {
        name: 'SQL',
        status: 'Core Foundation',
        description:
          'Querying structured relational databases to extract, filter, aggregate, and interpret tabular data.',
        highlights: ['SELECT Queries', 'Joins', 'Aggregations', 'Subqueries'],
      },
    ],
  },
  {
    id: 'python-ds',
    category: 'Python & Data Science',
    subtitle: 'Data preparation, exploratory analysis, and analytical libraries',
    icon: 'LineChart',
    skills: [
      {
        name: 'NumPy & Pandas',
        status: 'Currently Learning',
        description:
          'Numerical arrays, tabular DataFrames, data manipulation, cleaning, and preprocessing workflows.',
        highlights: ['NumPy', 'Pandas', 'Data Manipulation', 'Data Cleaning'],
      },
      {
        name: 'Data Preprocessing & EDA',
        status: 'Currently Learning',
        description:
          'Inspecting raw datasets, handling missing values and duplicates, and uncovering patterns visually.',
        highlights: ['Exploratory Data Analysis', 'Data Preprocessing', 'Data Interpretation'],
      },
      {
        name: 'Statistics & Visualization',
        status: 'Currently Learning',
        description:
          'Foundational descriptive statistics and visual exploration using Matplotlib and Seaborn.',
        highlights: ['Statistical Analysis', 'Data Visualization', 'Matplotlib', 'Seaborn'],
      },
    ],
  },
  {
    id: 'machine-learning',
    category: 'Machine Learning',
    subtitle: 'Distinguishing mini-project algorithms from concepts still being explored',
    icon: 'BrainCircuit',
    note: 'Algorithms listed below reflect learning focus and planned mini-project implementation. No model is claimed complete until built and verified.',
    skills: [
      {
        name: 'Supervised Classification (Project 1 Focus)',
        status: 'Planned in Projects',
        description:
          'The two primary algorithms planned for the Heart Disease Prediction mini-project in VS Code.',
        highlights: ['Logistic Regression', 'Random Forest Classifier'],
      },
      {
        name: 'Regression & Churn Modeling Concepts',
        status: 'Currently Learning',
        description:
          'Understanding classification, churn probability modeling, and evaluation workflows planned for the Customer Churn Prediction system.',
        highlights: ['Linear Regression', 'Predictive Modeling', 'Model Evaluation'],
      },
      {
        name: 'Additional ML Algorithms (Exploring)',
        status: 'Currently Learning',
        description:
          'Foundational concepts being studied as part of ongoing Data Science learning.',
        highlights: [
          'Supervised Learning',
          'Unsupervised Learning',
          'Decision Trees',
          'K-Nearest Neighbors',
          'Naive Bayes',
          'Support Vector Machines',
          'Clustering',
          'Feature Engineering',
          'Model Training',
        ],
      },
    ],
  },
  {
    id: 'ai-genai',
    category: 'Artificial Intelligence & Generative AI',
    subtitle: 'Modern LLM, NLP, and document retrieval concepts',
    icon: 'Sparkles',
    skills: [
      {
        name: 'Large Language Models & Prompting',
        status: 'Currently Learning',
        description:
          'Understanding how existing LLMs process prompts and generate context-aware responses (not training LLMs from scratch).',
        highlights: ['AI Fundamentals', 'Large Language Models', 'Prompt Engineering'],
      },
      {
        name: 'RAG, Embeddings & Vector Databases',
        status: 'Currently Learning',
        description:
          'Exploring how retrieval-augmented generation, dense embeddings, and vector search ground LLM answers in external documents.',
        highlights: [
          'Retrieval-Augmented Generation',
          'Text Embeddings',
          'Vector Databases (FAISS)',
          'Natural Language Processing',
          'Generative AI Applications',
        ],
      },
    ],
  },
  {
    id: 'databases',
    category: 'Database Management',
    subtitle: 'Relational database fundamentals and business querying',
    icon: 'Database',
    skills: [
      {
        name: 'MySQL & Relational Fundamentals',
        status: 'Core Foundation',
        description:
          'Working with structured tables, relationships, CRUD operations, and analytical queries.',
        highlights: [
          'SQL',
          'MySQL',
          'Database Fundamentals',
          'Joins',
          'Subqueries',
          'Aggregations',
          'CRUD Operations',
        ],
      },
    ],
  },
  {
    id: 'bi-visualization',
    category: 'Data Visualization & Business Intelligence',
    subtitle: 'Honest beginner learning track for Power BI and reporting',
    icon: 'BarChart3',
    note: 'Important clarification: I am a beginner in Microsoft Power BI with no prior hands-on experience yet. It is listed under Currently Learning and will be built step by step from the basics.',
    skills: [
      {
        name: 'Microsoft Power BI',
        status: 'Currently Learning',
        description:
          'Starting from the fundamentals: data import, Power Query cleaning, visual design, KPI cards, slicers, and introductory DAX measures.',
        highlights: [
          'Interactive Dashboards',
          'Power Query',
          'DAX (Basics)',
          'Charts & Reports',
          'Business Intelligence',
          'Data Storytelling',
        ],
      },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Environments',
    subtitle: 'Practical workspaces for notebooks, coding, version control, and BI',
    icon: 'Wrench',
    skills: [
      {
        name: 'Notebooks, IDE, Deployment & Source Control',
        status: 'Practically Used',
        description:
          'Day-to-day environments for Python EDA notebooks, script execution, web deployment, and repository tracking.',
        highlights: ['Jupyter Notebook', 'Google Colab', 'VS Code', 'Git', 'GitHub', 'Vercel'],
      },
      {
        name: 'Power BI Desktop',
        status: 'Currently Learning',
        description:
          'Planned desktop environment for building interactive dashboards starting from beginner basics.',
        highlights: ['Power BI Desktop (Beginner Learning)'],
      },
    ],
  },
  {
    id: 'additional',
    category: 'Additional Technical Knowledge',
    subtitle: 'Foundational programming and web technologies from prior studies',
    icon: 'Layers',
    skills: [
      {
        name: 'Java',
        status: 'Additional Knowledge',
        description: 'Programming Fundamentals and Object-Oriented Programming.',
        highlights: ['Core Java', 'OOP Fundamentals'],
      },
      {
        name: 'HTML',
        status: 'Additional Knowledge',
        description: 'Web Page Structure and Semantic Markup.',
        highlights: ['HTML5', 'Document Structure'],
      },
      {
        name: 'CSS',
        status: 'Additional Knowledge',
        description: 'Styling and Responsive Web Design.',
        highlights: ['CSS3', 'Responsive Layouts'],
      },
    ],
  },
];

// ============================================================================
// FEATURED PROJECTS – EXACT UPDATED ORDER
// 1. Heart Disease Prediction Using ML (Proposed, includes Vercel deployment)
// 2. Customer Churn Prediction System (Proposed, includes Vercel deployment)
// 3. Connectify – Real-Time Video Conferencing App (Completed, from resume)
// ============================================================================
export const projects: ProjectItem[] = [
  {
    id: 'heart-disease-prediction',
    number: '01',
    title: 'Heart Disease Prediction Using Machine Learning Techniques',
    subtitle: 'Binary Classification Pipeline with Streamlit & Vercel Deployment',
    category: 'Data Science | Machine Learning | Healthcare Analytics',
    status: 'Proposed',
    thumbnailType: 'heart-disease',
    accent: 'rose',
    screenshotUrl: null,
    problemStatement:
      'Understanding how structured health-related attributes relate to heart disease risk requires careful data exploration, preprocessing, and interpretable classification modeling.',
    objective:
      'Develop a beginner-friendly, end-to-end machine learning application that predicts the likelihood of heart disease from patient input attributes using two primary classifiers, an interactive Streamlit interface, and deployment planning on Vercel.',
    description:
      'A proposed mini-project combining Jupyter Notebook for data preprocessing and exploratory data analysis, Visual Studio Code for training and testing Logistic Regression and Random Forest models, Streamlit for an interactive prediction app, and Vercel for web deployment.',
    datasetInfo:
      'Publicly available Kaggle Heart Disease dataset (structured tabular clinical attributes and binary target label). Exact dataset title, direct URL, feature definitions, and record count will be documented after dataset selection and download.',
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Jupyter Notebook',
      'VS Code',
      'Streamlit',
      'Joblib / Pickle',
      'Vercel',
    ],
    methodology: [
      'Phase 1 · Dataset Collection & Preprocessing (Jupyter Notebook): Load Kaggle dataset, inspect columns, handle missing values and duplicates, run EDA charts, preprocess features, and split train/test sets.',
      'Phase 2 · Model Development (VS Code): Train and test ONLY two primary classifiers — Logistic Regression and Random Forest Classifier — then save the selected model using Joblib or Pickle.',
      'Phase 3 · Model Evaluation: Measure Accuracy, Precision, Recall, F1-score, Confusion Matrix, and ROC-AUC using actual execution outputs (no fabricated metrics).',
      'Phase 4 · Frontend Development (Streamlit): Build an interactive web interface with patient input controls, prediction button, clear explanation, and limitations notice.',
      'Phase 5 · Integration, Testing & Deployment (Vercel): Load saved model in app.py, test varied inputs and invalid cases, verify end-to-end execution, and prepare web frontend/API deployment on Vercel.',
    ],
    keyFeatures: [
      'Genuine publicly available Kaggle Heart Disease dataset',
      'Dedicated Jupyter Notebook for preprocessing & EDA visuals',
      'Side-by-side comparison of Logistic Regression & Random Forest',
      'Saved model artifact loaded into a separate prediction script',
      'Interactive Streamlit input form with prediction explanation',
      'Vercel deployment setup & educational disclaimer notice',
    ],
    techniques: [
      'Logistic Regression',
      'Random Forest Classifier',
      'Exploratory Data Analysis',
      'Train-Test Split',
      'Accuracy / Precision / Recall / F1 / ROC-AUC',
      'Confusion Matrix',
    ],
    resultsNote:
      'Project status: Proposed. Verified model metrics, confusion matrices, repository link, and live Vercel deployment URL will be added only after implementation and execution.',
    disclaimer:
      'Medical Disclaimer: This is strictly an educational machine learning mini-project, not a medical diagnostic tool. It does not claim clinical validation or replace professional medical evaluation.',
    phases: [
      {
        phase: 'Phase 1',
        title: 'Dataset Collection & Preprocessing',
        environment: 'Jupyter Notebook',
        summary:
          'Download a publicly available Kaggle Heart Disease dataset, inspect every attribute, check missing values and duplicates, visualize patterns, and prepare train/test splits.',
        steps: [
          'Download heart.csv into dataset/',
          'Inspect shape, data types, missing values & duplicates',
          'Visualize distributions and correlations with Matplotlib & Seaborn',
          'Separate features (X) and target (y), preprocess & split',
        ],
      },
      {
        phase: 'Phase 2',
        title: 'Machine Learning Model Development',
        environment: 'VS Code',
        summary:
          'Develop modular Python scripts implementing only Logistic Regression and Random Forest Classifier, then save the selected trained model.',
        steps: [
          'Train Logistic Regression baseline',
          'Train Random Forest Classifier',
          'Compare actual evaluation metrics',
          'Save best model with Joblib/Pickle & verify in predict.py',
        ],
      },
      {
        phase: 'Phase 3',
        title: 'Model Evaluation',
        environment: 'VS Code / Metrics',
        summary:
          'Evaluate both models honestly using classification metrics — never fabricate scores.',
        steps: [
          'Accuracy, Precision, Recall & F1-score',
          'Confusion Matrix visualization',
          'ROC-AUC curve where appropriate',
        ],
      },
      {
        phase: 'Phase 4–5',
        title: 'Streamlit UI, Testing & Vercel Deployment',
        environment: 'Streamlit · Vercel',
        summary:
          'Create an approachable UI accepting patient inputs, validate inputs, and deploy the live web interface using Vercel.',
        steps: [
          'Build app.py with sliders, dropdowns & number inputs',
          'Load models/heart_disease_model.pkl safely',
          'Test valid, boundary, and missing inputs',
          'Configure & deploy web interface on Vercel with README.md',
        ],
      },
    ],
    folderStructure: {
      rootName: 'Heart-Disease-Prediction/',
      lines: [
        '├── dataset/',
        '│   └── heart.csv',
        '├── notebooks/',
        '│   └── data_preprocessing_and_eda.ipynb',
        '├── models/',
        '│   └── heart_disease_model.pkl',
        '├── app.py',
        '├── train_model.py',
        '├── predict.py',
        '├── requirements.txt',
        '├── vercel.json',
        '├── README.md',
        '└── .gitignore',
      ],
    },
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'customer-churn-prediction',
    number: '02',
    title: 'Advanced End-to-End Customer Churn Prediction System',
    subtitle: 'ML Classification, SQL Analytics, Power BI & Vercel Deployment',
    category: 'Data Science | Machine Learning | SQL | Power BI | Vercel',
    status: 'Proposed',
    thumbnailType: 'customer-churn',
    accent: 'cyan',
    screenshotUrl: null,
    problemStatement:
      'Subscription and service-based businesses lose revenue when customers churn unexpectedly. Identifying churn patterns early helps teams understand retention drivers and make data-backed decisions.',
    objective:
      'Build an advanced end-to-end Customer Churn Prediction System that analyzes customer behavior, predicts churn likelihood using machine learning classification models, surfaces SQL and Power BI insights, and deploys the interactive web application on Vercel.',
    description:
      'A proposed end-to-end Data Science & ML project combining Python preprocessing and EDA, SQL business analysis, supervised churn classification, interactive Power BI reporting (currently learning), and live web deployment via Vercel.',
    datasetInfo:
      'Publicly available customer churn dataset (exact source URL, feature dictionary, and target variable definition will be documented once selected and verified).',
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'SQL',
      'MySQL',
      'Microsoft Power BI',
      'Vercel',
    ],
    methodology: [
      'Obtain and inspect a publicly available customer churn dataset',
      'Perform data cleaning, missing-value handling, encoding & scaling',
      'Conduct Exploratory Data Analysis to visualize churn drivers and segments',
      'Run SQL queries in MySQL to analyze tenure, contract types & monthly charges',
      'Train, tune, and compare suitable classification algorithms for churn prediction',
      'Evaluate model performance using genuine Precision, Recall, F1, Confusion Matrix & ROC-AUC',
      'Generate customer churn predictions and retention risk insights',
      'Build an interactive Power BI dashboard (learning track) and deploy the prediction app on Vercel',
    ],
    keyFeatures: [
      'Total customers, churned customers & retained customers KPIs',
      'Churn distribution by demographics, contract types & tenure',
      'Monthly charges & customer segmentation analysis',
      'SQL queries answering key customer retention questions',
      'Interactive churn prediction workflow deployed via Vercel',
      'Power BI executive dashboard with slicers & filters (beginner learning)',
    ],
    techniques: [
      'Classification Modeling',
      'Feature Engineering & Encoding',
      'Exploratory Data Analysis',
      'SQL Aggregations & Segmentation',
      'Evaluation Metrics & ROC-AUC',
      'Power BI Dashboarding (Learning)',
    ],
    resultsNote:
      'Project status: Proposed. Actual model metrics, SQL findings, Power BI screenshots, GitHub repository link, and live Vercel URL will be added only after building and testing.',
    disclaimer:
      'Learning Note: Power BI Desktop is currently a beginner learning area and will be built step by step from the basics alongside this project.',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'connectify',
    number: '03',
    title: 'Connectify – Real-Time Video Conferencing Application',
    subtitle: 'Full-Stack WebRTC & Socket.IO Peer Communication App',
    category: 'Full-Stack Web | Real-Time Communication',
    status: 'Completed',
    thumbnailType: 'connectify',
    accent: 'violet',
    screenshotUrl: null,
    problemStatement:
      'Remote collaboration requires low-latency browser-based video communication where participants can create meetings, join rooms, and exchange messages in real time.',
    objective:
      'Build a web-based real-time video conferencing application enabling online meeting creation, room joining, and peer-to-peer communication directly in the browser.',
    description:
      'A completed real-time video conferencing application from my resume built using the MERN stack, Socket.IO, and WebRTC, enabling online meeting creation, room joining, and real-time peer communication.',
    datasetInfo:
      'Real-time web application (no static ML dataset). Uses MongoDB for persistence and live WebRTC / Socket.IO signaling streams.',
    techStack: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Socket.IO',
      'WebRTC',
    ],
    methodology: [
      'Structured full-stack architecture connecting React.js frontend with Node.js / Express.js backend',
      'Integrated MongoDB for application data and meeting workflows',
      'Implemented Socket.IO signaling events for room creation, joining, and real-time messaging',
      'Connected peer-to-peer browser media streams using WebRTC',
      'Published source code to GitHub',
    ],
    keyFeatures: [
      'Online meeting creation and unique room joining',
      'Real-time peer-to-peer video and audio communication via WebRTC',
      'Socket.IO signaling and live room event handling',
      'Full-stack integration with MongoDB, Express.js, React.js, and Node.js',
    ],
    techniques: [
      'WebRTC Peer Connections',
      'Socket.IO WebSocket Signaling',
      'REST API Integration',
      'Component-Based UI (React.js)',
      'MongoDB Document Persistence',
    ],
    resultsNote:
      'Completed project from my original resume. Full source code is available on GitHub via the link below.',
    githubUrl: 'https://github.com/ambatimoksha/Connectify',
    liveUrl: null,
  },
];

// ============================================================================
// EDUCATION (NO graduation year, graduation batch, or invented CGPA/percentages)
// ============================================================================
export const educationList: EducationItem[] = [
  {
    degree: 'Bachelor of Technology',
    branch: 'Computer Science and Engineering',
    institution: 'Malla Reddy College of Engineering for Women, Hyderabad',
    location: 'Hyderabad',
    primary: true,
    notes: [
      'Core academic foundation spanning programming fundamentals, database management systems, computer networks, and analytical problem-solving.',
    ],
  },
  {
    degree: 'Intermediate (+1, +2) – ISC',
    institution: "St. Ann's High School",
    location: 'ISC',
    primary: false,
  },
  {
    degree: 'School (10th) – ICSE',
    institution: "St. Martin's High School",
    location: 'ICSE',
    primary: false,
  },
];

// ============================================================================
// COURSES & CONTINUOUS LEARNING
// Clearly distinguishes Currently Pursuing, Learning, Practical & Completed
// ============================================================================
export const learningItems: LearningItem[] = [
  {
    id: 'ds-10k-coders',
    title: 'Data Science',
    institute: '10K Coders Institute',
    status: 'Currently Pursuing',
    description:
      'Expanding practical knowledge in Python programming, data analysis, exploratory data analysis, machine learning foundations, and data-driven problem-solving.',
    topics: ['Python', 'Data Analysis', 'EDA', 'Machine Learning'],
    featured: true,
  },
  {
    id: 'python-ds-learning',
    title: 'Python and Data Science',
    status: 'Learning',
    description:
      'Working with NumPy, Pandas, data cleaning, preprocessing, statistical analysis, and visual exploration with Matplotlib and Seaborn.',
    topics: ['NumPy', 'Pandas', 'Statistics', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'ml-learning',
    title: 'Machine Learning',
    status: 'Learning',
    description:
      'Studying supervised and unsupervised algorithms, train/test evaluation workflows, Logistic Regression, Random Forest, and regression forecasting.',
    topics: ['Supervised Learning', 'Logistic Regression', 'Random Forest', 'Evaluation'],
  },
  {
    id: 'ai-genai-learning',
    title: 'Artificial Intelligence, RAG & LLMs',
    status: 'Learning',
    description:
      'Exploring AI fundamentals, Large Language Models, prompt engineering, text embeddings, vector databases (FAISS), and Retrieval-Augmented Generation.',
    topics: ['AI Fundamentals', 'LLMs', 'RAG', 'Embeddings', 'FAISS'],
  },
  {
    id: 'sql-learning',
    title: 'SQL & Relational Databases',
    status: 'Practically Implemented',
    description:
      'Querying structured tables with MySQL, practicing SELECT filters, aggregations, joins, subqueries, and CRUD operations.',
    topics: ['SQL', 'MySQL', 'Joins', 'Aggregations', 'Subqueries'],
  },
  {
    id: 'powerbi-learning',
    title: 'Microsoft Power BI',
    status: 'Learning',
    description:
      'Starting from beginner fundamentals: importing CSV/Excel datasets, cleaning with Power Query, building KPI cards, slicers, charts, and basic DAX measures.',
    topics: ['Power BI Desktop', 'Power Query', 'DAX Basics', 'Dashboards'],
  },
];

// ============================================================================
// ACHIEVEMENTS & PARTICIPATION CERTIFICATES (Displayed BEFORE Certifications)
// Preserves genuine details & original links from Ambati_Moksha_Resume_Latest
// ============================================================================
export const achievements: AchievementItem[] = [
  {
    id: 'sih-internal',
    title: 'Smart India Hackathon',
    projectTitle: 'A Real-Time Vehicle Tracking System',
    date: 'Sep 25, 2023',
    description:
      'Achievement Certificate in Smart India Hackathon (Internal).',
    type: 'Hackathon Achievement',
    icon: 'Award',
    link: 'https://drive.google.com/file/d/1Eh3kdwUhIbWc5-tm1lS3bBkkjlvErFTa/view?usp=sharing',
    linkLabel: 'View Certificate',
  },
  {
    id: 'project-expo',
    title: 'Project Expo',
    projectTitle: 'Weather Report Analysis',
    date: 'April 27, 2022',
    description:
      'Participated in Project Expo and worked on the backend using API and Python.',
    type: 'Project Expo Participation',
    icon: 'Trophy',
    link: 'https://drive.google.com/file/d/1Tmq8jdiZOSsiHJqaE6EreqFbZiW-Ksfp/view?usp=sharing',
    linkLabel: 'View Certificate',
  },
];

// ============================================================================
// CERTIFICATIONS – EXACT SPECIFIED ORDER
// 1. Data Science – 10K Coders Institute (Currently Pursuing)
// 2. MERN Full Stack Web Development – Apna College (Clickable title + link)
// 3. Computer Networks and Internet Protocol – NPTEL (Original link)
// ============================================================================
export const certifications: CertificationItem[] = [
  {
    id: 'cert-ds-10k',
    order: 1,
    title: 'Data Science',
    issuer: '10K Coders Institute',
    status: 'Currently Pursuing',
    description:
      'Active training covering Python, data analysis, exploratory data analysis, SQL, machine learning concepts, and data-driven problem-solving.',
    certificateUrl: null,
    note: 'Ongoing training — not a completed certification yet.',
  },
  {
    id: 'cert-mern-apna',
    order: 2,
    title: 'MERN Full Stack Web Development',
    issuer: 'Apna College',
    status: 'Completed',
    dateRange: "Nov '25 – Jan '26",
    description:
      'Completed certification in full-stack web development fundamentals. Included here strictly as a genuine completed certification.',
    certificateUrl:
      'https://drive.google.com/file/d/1bEW08LsTWlU5XAyFesrZnp1sdDV6OzcB/view?usp=sharing',
  },
  {
    id: 'cert-nptel-cn',
    order: 3,
    title: 'Computer Networks and Internet Protocol',
    issuer: 'NPTEL',
    status: 'Completed',
    dateRange: "Jan '23 – Apr '23",
    description:
      'Completed NPTEL coursework covering computer networking layers, routing fundamentals, TCP/IP, and internet protocols.',
    certificateUrl:
      'https://drive.google.com/file/d/1-2ZZ4LofG58fiTnt8-OhktRZhm5D53_d/view?usp=sharing',
  },
];

// ============================================================================
// HOBBIES & PERSONAL INTERESTS (Genuine hobbies retained from source resume)
// ============================================================================
export const hobbies: HobbyItem[] = [
  {
    id: 'music',
    title: 'Listening to Music',
    description: 'Relaxing, resetting focus, and staying inspired outside of technical study.',
    icon: 'Music',
  },
  {
    id: 'novels',
    title: 'Reading Novels',
    description: 'Exploring stories, perspectives, and narrative depth through fiction and novels.',
    icon: 'BookOpen',
  },
];

// ============================================================================
// CODING & PROFESSIONAL PROFILES (No invented usernames, stats, or URLs)
// ============================================================================
export const codingProfiles: CodingProfileItem[] = [
  {
    platform: 'GitHub',
    username: 'ambatimoksha',
    url: 'https://github.com/ambatimoksha',
    focus: 'Data Science & AI/ML Repositories',
    description:
      'Primary GitHub account where upcoming guided mini-projects and documentation will be published.',
    statusNote: 'Verified profile link from resume.',
  },
  {
    platform: 'LinkedIn',
    username: 'ambatimoksha',
    url: 'https://www.linkedin.com/in/ambatimoksha',
    focus: 'Professional Network & Learning Updates',
    description:
      'Connect professionally for discussions about Data Science, AI/ML learning, and opportunities.',
    statusNote: 'Verified profile link from resume.',
  },
  {
    platform: 'LeetCode',
    username: 'Ambati_Moksha',
    url: 'https://leetcode.com/u/Ambati_Moksha/',
    focus: 'Algorithmic & Problem-Solving Practice',
    description:
      'Practicing programming logic and structured problem-solving challenges.',
    statusNote: 'Verified profile link from resume.',
  },
  {
    platform: 'HackerRank',
    username: null,
    url: null,
    focus: 'Python · SQL · Problem Solving',
    description:
      'Profile slot ready to add your HackerRank handle once you share the URL.',
    statusNote: 'Add genuine URL in src/data/portfolioData.ts.',
  },
  {
    platform: 'GeeksforGeeks',
    username: null,
    url: null,
    focus: 'Core CS & Data Fundamentals',
    description:
      'Profile slot ready to add your GeeksforGeeks handle once you share the URL.',
    statusNote: 'Add genuine URL in src/data/portfolioData.ts.',
  },
];
