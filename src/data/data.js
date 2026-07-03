export const PROJECTS = [
    {
        id:1 , 
        title: 'BioBert Medical Triage' , 
        tag : 'ML/NLP' , 
        shortDesc: 'Fine-tuned BioBERT model for medical symptom triage classification.',
    longDesc: 'Built and fine-tuned a BioBERT transformer model on a Kaggle medical dataset. Compared performance against BiLSTM + GloVe baseline. Added ipywidgets inference demo for live symptom input. Achieved significant accuracy improvement over baseline.',
    stack: ['Python', 'BioBERT', 'HuggingFace', 'PyTorch', 'Kaggle'],
    github: 'https://github.com/chadhap2004-code/DeepLearning',
    },
      {
        id:2 , 
          title: "Todo List",
    tag: "Lists & Keys",
    shortDesc: "A task manager with add and remove functionality.",
    longDesc:
      "A Todo application that lets users add and delete tasks dynamically. It demonstrates rendering lists with unique keys and updating UI efficiently.",
    stack: ["React", "JavaScript", "CSS"] 
       
    },
      {
       id: 3,
      title: "Lifecycle Timer",
    tag: "Component Lifecycle",
    shortDesc: "Timer application using React lifecycle concepts.",
    longDesc:
      "A timer project built using useEffect to understand component mounting, updating, cleanup functions, and interval management.",
    stack: ["React", "JavaScript", "CSS"]
    },
    {
        id: 4,
         title: 'Hello World React , Profile Card , Counter App' , 
        tag : 'React Basics , Components & Props , useState' , 
        shortDesc: "Day1:My first React application built using JSX and functional components ,  Day2:A reusable profile card built using React components and props , Day3:A counter application demonstrating React state management. ",
    longDesc: "Day1:A beginner React project created to understand JSX syntax, component rendering, and how React displays UI. This project helped me learn the fundamentals of React development ,  Day2:This project demonstrates reusable React components by passing data through props. It displays user information in a clean card layout while introducing component composition , Day3:Built using the useState hook, this project allows users to increment, decrement, and reset a counter. It helped me understand state updates and component re-rendering.",
    stack: ["React", "JavaScript", "CSS"],
    github: '',
    },
    {
        id: 5,
    title: "Login Logout Toggle",
    tag: "Conditional Rendering",
    shortDesc: "Authentication UI using conditional rendering.",
    longDesc:
      "A simple authentication interface that switches between Login and Logout views based on application state. This project demonstrates conditional rendering in React.",
    stack: ["React", "JavaScript", "CSS"]
    },
    {
         id: 6,
    title: "Form Validation",
    tag: "Controlled Components",
    shortDesc: "React form with validation using controlled inputs.",
    longDesc:
      "A registration form built with controlled components using the useState hook. Includes input validation, error handling, and real-time user feedback.",
    stack: ["React", "JavaScript", "CSS"]
    },
    {
    id: 7,
    title: "API Data Fetcher",
    tag: "useEffect",
    shortDesc: "Fetches and displays data from a public REST API.",
    longDesc:
      "A project demonstrating asynchronous API requests using fetch and the useEffect hook. It includes loading states, error handling, and dynamic rendering of fetched data.",
    stack: ["React", "JavaScript", "REST API", "CSS"]
  },

  {
    id: 8,
      title: "Like Button",
    tag: "Event Handling",
    shortDesc: "Interactive like button using React event handling.",
    longDesc:
      "A simple application that responds to user clicks using React event handlers. It demonstrates click events, state updates, and conditional UI changes.",
    stack: ["React", "JavaScript", "CSS"]
  
  },
  {
    id: 9,
    title: "Shopping Cart",
    tag: "State Management",
    shortDesc: "Shopping cart implementing lifted state and props drilling.",
    longDesc:
      "A React shopping cart where product information and cart state are shared across multiple components using props drilling and lifted state.",
    stack: ["React", "JavaScript", "CSS"]
  },

  {
    id: 10,
    title: "Theme Switcher",
    tag: "Context API",
    shortDesc: "Dark and light mode switch using Context API.",
    longDesc:
      "A React application implementing global theme management with Context API. Users can switch between light and dark themes without prop drilling.",
    stack: ["React", "JavaScript", "Context API", "CSS"]
  },
  {
    id: 11,
    title: "Focus Input App",
    tag: "useRef",
    shortDesc: "Programmatically focuses an input using useRef.",
    longDesc:
      "A small utility application demonstrating how useRef provides direct access to DOM elements for focus management without causing re-renders.",
    stack: ["React", "JavaScript", "CSS"]
  },

  {
    id: 12,
    title: "useFetch Hook",
    tag: "Custom Hooks",
    shortDesc: "Reusable custom hook for fetching API data.",
    longDesc:
      "A reusable custom hook that encapsulates API fetching, loading states, and error handling. This project improves code reusability across React applications.",
    stack: ["React", "JavaScript", "REST API"]
  },
  {
    id:13,
    title : "My portfolio",
    tag : "React Routers",
    shortDesc : "A responsive personal portfolio website built with React and React Router to showcase projects, blogs, skills, and contact information with seamless client-side navigation",
    longDesc : "Built a modern portfolio website using React and React Router featuring multiple pages including Home, Projects, Project Details, Blog, Blog Posts, About, and Contact. Implemented dynamic routing with URL parameters, nested routes using Outlet, navigation using Link and NavLink, custom 404 error handling, scroll-to-top on route changes, project filtering, responsive navigation, and a contact form with client-side validation. The project demonstrates component-based architecture, reusable UI, and efficient client-side routing.",
    stack : ["React" , "React Router" , "JavaScript" , "HTML" , "CSS"],
    live : "http://localhost:5173/" , 
    github: ""
  },

];


export const POSTS =[
 {
    slug: 'how-i-learned-react-in-30-days',
    title: 'How I Learned React in 30 Days',
    readTime: '4 min read',
    excerpt: 'My structured approach to learning React from scratch — one project every day.',
    body: `I started learning React with zero framework experience. The plan was simple: one concept per day, one project per day, no skipping.

The first week covers JSX, components, props, useState, events, lists, and forms. These sound basic but doing a real project for each one — an ATM machine for useState, a Reaction Game for events — made the concepts stick in a way that reading docs never would.

Week 2 was where things got interesting. useEffect and real API calls. I built a Country Explorer that fetches 250 countries from a public API. Seeing real data load in my own app for the first time was a different feeling.
 
and the practice is still going on (more 2 weeks)...
The key insight I'd share: don't rush to the next concept before building something real with the current one. Every day in this plan has a project because that's how the knowledge actually sticks.`,
  },

  {
    slug: 'biobert-medical-triage-explained',
    title: 'BioBERT for Medical Triage — What I Built',
    readTime: '5 min read',
    excerpt: 'How I fine-tuned a BioBERT model for medical symptom classification.',
    body: `BioBERT is BERT pretrained on biomedical text — PubMed abstracts and PMC full-text articles. The idea was to fine-tune it for a downstream classification task: given a patient symptom description, predict the triage priority.

I started with a BiLSTM + GloVe baseline to have something to compare against. The baseline achieved decent accuracy but struggled with medical terminology and context.

Fine-tuning BioBERT meant working with HuggingFace Transformers, tokenizing the medical text with the BioBERT tokenizer, and training with a classification head on top. The improvement over the baseline was significant, particularly on cases involving complex multi-symptom descriptions.

The most interesting part was building the ipywidgets inference demo — a live input widget in Google Colab where you could type any symptom description and see the model's prediction in real time. That interactive element made the project feel like a real product rather than just a notebook.`,
  },

  {
    slug: 'context-api-vs-props-drilling',
    title: 'Context API vs Props Drilling — When to Use Which',
    readTime: '3 min read',
    excerpt: 'Props drilling is not always bad. Here is how I decide when to reach for Context.',
    body: `Everyone says "use Context to avoid props drilling" but that advice skips the important nuance: props drilling is not always a problem worth solving.

If you have two levels of nesting — App passes user to Dashboard which passes it to Header — that is fine. Do not reach for Context. The explicitness of passing props is actually a feature; you can see exactly what data flows where.

Context makes sense when you have truly global data that many unrelated components need: the current user, the active theme, the selected language. These are things that feel wrong as props because no single component "owns" the chain — they are app-level concerns.

The Settings App I built on Day 11 used three separate contexts — ThemeContext, UserContext, FontContext. The Navbar read from two of them directly with zero props from any parent. That is the scenario Context was designed for.

My rule: if you are passing props through a component that does not use them at all — just passing them down — that is the signal to lift to Context. If every component in the chain actually uses the prop, keep it as props.`,
  },
];

export const SKILLS = [
  { category: 'Languages',   items: ['Python', 'JavaScript', 'C++', 'SQL'] },
  { category: 'Frontend',    items: ['React', 'HTML', 'CSS'] },
  { category: 'ML / AI',     items: ['BioBERT',  'HuggingFace'] },
  { category: 'Tools',       items: ['Git', 'GitHub', 'Google Colab'] },
];