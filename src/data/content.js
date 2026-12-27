const gh = 'https://github.com/chadhap2004-code'

export const links = {
  email: 'pchadha_be23@thapar.edu',
  github: gh,
  linkedin: 'https://www.linkedin.com/in/palak-chadha-0a1257329',
  instagram: 'https://www.instagram.com/palak_c26',
  resume: '/Palak-Chadha-Resume.pdf',
}

// `demo` picks the interactive piece shown on the project's page (see pages/Project.jsx).
export const projects = [
  {
    slug: 'offgrid-onco',
    title: 'OffGrid Onco',
    summary: 'Searches breast-cancer guidelines and trials without an internet connection.',
    result: 'Recall@5 went from 0.67 to 0.81 after reranking',
    stack: ['Python', 'FAISS', 'BM25', 'MedCPT', 'Llama'],
    github: `${gh}/offline-medical-rag`,
    demo: 'recall',
    favourite: true,
    body: [
      'This is my favourite project, because it’s the one that pulled me towards AI and ML. I started reading about retrieval because the project needed it, and kept reading because I was enjoying it.',
      'Clinical questions are sensitive, so this system runs fully offline. It answers from NCCN, ESMO and ASCO guidelines and clinical trials. I redesigned the web interface.',
      'Retrieval combines MedCPT, which matches on meaning, with BM25, which matches on exact words. It was tested over 1,163 chunks of text using 109 questions with hand-checked answers.',
      'Four language models were benchmarked on whether they stick to the sources. The deployed one made no fabricated claims across the 109 questions, and refused all 12 questions that sounded relevant but weren’t covered by the documents.',
      'The surprise was that general-purpose models beat the medical fine-tuned ones in this setup, for both answering and reranking.',
      'Some fixes caused new problems. Reranking improved the results overall, but on one question it pushed the right passage out of the top five, so the system said it didn’t know. Now the top results from the first search are kept as a safety net.',
      'A vision model was supposed to describe the charts in the papers. It made things up, so its captions were left out.',
    ],
  },
  {
    slug: 'text-to-sql',
    title: 'Text-to-SQL Analyst',
    summary: 'Ask about transactions in plain English and get the query and the answer.',
    result: '12 of 15 test questions right, up from 11',
    stack: ['React', 'Node.js', 'Express', 'SQLite', 'Gemini API'],
    github: `${gh}/text-to-sql`,
    demo: 'validator',
    body: [
      'You type a question, Gemini writes the SQL, and the app runs it against 10,000 transactions from 200 customers. The data is synthetic.',
      'Letting a model write queries is risky, so there are three checks. The prompt only asks for SELECT, a validator rejects anything else, and the database connection is read-only. User accounts live in a separate database that generated SQL never touches.',
      'Giving the model the schema and a few examples took accuracy from 73.3% to 80.0%. Without the schema, it invented an “orders” table that doesn’t exist. Both versions failed when the model wrote UPI and the data said upi.',
    ],
  },
  {
    slug: 'medical-triage',
    title: 'Medical Specialty Triage',
    summary: 'Reads a description of symptoms and predicts which of 10 specialties fits.',
    result: '89% accuracy with BioBERT, against 78% for the baseline',
    stack: ['Python', 'BioBERT', 'HuggingFace', 'BiLSTM', 'GloVe'],
    github: `${gh}/DeepLearning`,
    demo: 'triage',
    body: [
      'I combined two Kaggle datasets into 3,500+ labelled symptom descriptions, then trained two models on them to see how much medical pretraining helps.',
      'The baseline was a BiLSTM with GloVe word vectors. BioBERT, which has already read a lot of biomedical text, beat it by 11 points on accuracy and 12 on Macro F1.',
    ],
  },
  {
    slug: 'resume-builder',
    title: 'Resume Builder + ATS Checker',
    summary: 'Write a resume with a live preview, then score it against a job description.',
    result: 'Scoring uses TF-IDF and cosine similarity',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: `${gh}/ResumeBuilder-ATS`,
    demo: 'match',
    body: [
      'A MERN app where you edit a resume section by section, watch it update, and export a PDF in one click. Accounts use JWT and bcrypt.',
      'The checker turns the resume and the job description into TF-IDF vectors and measures the angle between them.',
    ],
  },
]

// Shown on the home page. Add more as ['question', 'answer'].
export const funFacts = [
  ['Was I always this talkative?', 'No. Before college I was a proper introvert. People who knew me back then get a surprise when I’m the one who starts talking.'],
  ['What do I do just for me?', 'Skincare and dressing up. I love both. For me confidence starts with yourself: you have to believe in you first.'],
  ['What do I watch?', 'Bollywood. I love the movies, and I’m a huge fan.'],
  ['Can I dance?', 'I love dancing. I’m not good at it. I do it anyway.'],
  ['Café or street food?', 'Street food, every time.'],
]

// Like counts are from December 2026.
export const reels = [
  ['“Tag that KFC-paglu”', '19K likes', 'https://www.instagram.com/reel/DXENJdQERub/'],
  ['Another relatable one', '6.3K likes', 'https://www.instagram.com/reel/DR6PGttEW_4/'],
]

export const collab = 'https://www.instagram.com/reel/DZMcEX2BhnQ/'

// The questions on the home page. `link` is optional.
export const askMe = [
  {
    question: 'Best at?',
    answer: 'Taking an idea all the way to a working app.',
  },
  {
    question: 'Looking for?',
    answer: 'An SDE or AI/ML role.',
  },
  {
    question: 'Favourite project?',
    answer: 'OffGrid Onco, a search tool for cancer research. It’s the one that made me enjoy AI.',
    link: '/projects/offgrid-onco',
  },
]

// Shown in About (latest five) and on /learning (all), one per day in order. Add the next day at the end: ['Topic', 'What it is'].
export const studying = [
  ['Agentic AI', 'A model that doesn’t just answer. It plans steps, uses tools and checks what happened before the next step.'],
  ['Multi-agent systems', 'Several agents with different jobs working on one task, for example one that researches and one that reviews.'],
  ['MCP', 'Model Context Protocol: a standard way to connect AI apps to tools and data, so each connection isn’t built from scratch.'],
  ['RAG', 'Retrieval-augmented generation: find the relevant text first, then let the model answer from it. OffGrid Onco works this way.'],
  ['Graph RAG', 'RAG that also stores how things are connected, which helps when the answer is spread over several documents.'],
]

export const practice = [
  ['Todo list', 'lists and keys'],
  ['Lifecycle timer', 'useEffect and cleanup'],
  ['Counter', 'useState'],
  ['Login toggle', 'conditional rendering'],
  ['Form validation', 'controlled inputs'],
  ['API data fetcher', 'loading and error states'],
  ['Like button', 'events'],
  ['Shopping cart', 'lifting state up'],
  ['Theme switcher', 'Context API'],
  ['Focus input', 'useRef'],
  ['useFetch', 'custom hooks'],
]

export const skills = [
  ['Languages', 'C++, Python, SQL, JavaScript'],
  ['ML and NLP', 'Transformers, BioBERT, RAG, FAISS, BM25, MedCPT, Llama, TF-IDF'],
  ['Frontend', 'React, React Router, HTML, CSS'],
  ['Backend', 'Node.js, Express, REST APIs, JWT, bcrypt'],
  ['Databases', 'MongoDB, SQLite'],
  ['Tools', 'Git, GitHub, Google Colab, VS Code, Excel'],
  ['Core CS', 'Data structures and algorithms, OOP, DBMS, computer networks'],
]

// Plain text of the resume, used by the job-description matcher.
export const resumeText = [
  'Computer Engineering student building NLP, full-stack and LLM applications.',
  ...skills.map(([, items]) => items),
  ...projects.flatMap((p) => [p.title, p.summary, p.stack.join(' '), ...p.body]),
  'text-to-SQL medical NLP classification ATS analysis RAG systems retrieval evaluation machine learning',
  'authentication password hashing email OTP REST APIs CRUD MERN SQL validation benchmark',
].join(' ')
