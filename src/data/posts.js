export const posts = [
  {
    slug: `how-i-learned-react-in-30-days`,
    title: `How I Learned React in 30 Days`,
    readTime: `4 min read`,
    excerpt: `My structured approach to learning React from scratch — one project every day.`,
    body: `I started learning React with zero framework experience. The plan was simple: one concept per day, one project per day, no skipping.

The first week covers JSX, components, props, useState, events, lists, and forms. These sound basic but doing a real project for each one — an ATM machine for useState, a Reaction Game for events — made the concepts stick in a way that reading docs never would.

Week 2 was where things got interesting. useEffect and real API calls. I built a Country Explorer that fetches 250 countries from a public API. Seeing real data load in my own app for the first time was a different feeling.
 
and the practice is still going on (more 2 weeks)...
The key insight I'd share: don't rush to the next concept before building something real with the current one. Every day in this plan has a project because that's how the knowledge actually sticks.`,
  },
  {
    slug: `biobert-medical-triage-explained`,
    title: `BioBERT for Medical Triage — What I Built`,
    readTime: `5 min read`,
    excerpt: `How I fine-tuned a BioBERT model for medical symptom classification.`,
    body: `BioBERT is BERT pretrained on biomedical text — PubMed abstracts and PMC full-text articles. The idea was to fine-tune it for a downstream classification task: given a patient symptom description, predict which of 10 medical specialties it belongs to.

I started with a BiLSTM + GloVe baseline to have something to compare against. The baseline achieved decent accuracy but struggled with medical terminology and context.

Fine-tuning BioBERT meant working with HuggingFace Transformers, tokenizing the medical text with the BioBERT tokenizer, and training with a classification head on top. The improvement over the baseline was significant, particularly on cases involving complex multi-symptom descriptions.

The most interesting part was building the ipywidgets inference demo — a live input widget in Google Colab where you could type any symptom description and see the model's prediction in real time. That interactive element made the project feel like a real product rather than just a notebook.`,
  },
  {
    slug: `context-api-vs-props-drilling`,
    title: `Context API vs Props Drilling — When to Use Which`,
    readTime: `3 min read`,
    excerpt: `Props drilling is not always bad. Here is how I decide when to reach for Context.`,
    body: `Everyone says "use Context to avoid props drilling" but that advice skips the important nuance: props drilling is not always a problem worth solving.

If you have two levels of nesting — App passes user to Dashboard which passes it to Header — that is fine. Do not reach for Context. The explicitness of passing props is actually a feature; you can see exactly what data flows where.

Context makes sense when you have truly global data that many unrelated components need: the current user, the active theme, the selected language. These are things that feel wrong as props because no single component "owns" the chain — they are app-level concerns.

The Settings App I built on Day 11 used three separate contexts — ThemeContext, UserContext, FontContext. The Navbar read from two of them directly with zero props from any parent. That is the scenario Context was designed for.

My rule: if you are passing props through a component that does not use them at all — just passing them down — that is the signal to lift to Context. If every component in the chain actually uses the prop, keep it as props.`,
  },
]
