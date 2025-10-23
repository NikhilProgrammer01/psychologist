// src/utils/data.ts

export const aboutMeContent = {
  missionStatement: "My mission is to provide a safe, non-judgmental, and empathetic space where you can explore your inner world, heal from past wounds, and build a more authentic and fulfilling life.",
  philosophy: "I believe that every individual possesses the inner strength to navigate life's challenges. My role is not to give you answers, but to help you find your own. Therapy is a collaborative journey of self-discovery. My approach is integrative, meaning I draw from various evidence-based modalities to create a therapeutic experience that is uniquely tailored to you.",
  approach: "My practice is grounded in a person-centered approach, meaning you are the expert on your own life. We will work together using techniques from Cognitive Behavioral Therapy (CBT) to address unhelpful thought patterns, mindfulness-based practices to cultivate present-moment awareness, and psychodynamic principles to understand the roots of your concerns.",
  qualifications: [
    "Ph.D. in Clinical Psychology, Stanford University",
    "M.A. in Counseling Psychology, Columbia University",
    "Licensed Professional Counselor (LPC)",
    "Certified Clinical Anxiety Treatment Professional (CCATP)",
    "Board Certified Tele-Mental Health Provider (BC-TMH)",
  ],
  personalNote: "Beyond my professional life, I am an avid reader, a nature lover, and a firm believer in the power of a good cup of tea. I understand that taking the first step to seek help can be daunting, and I commend you for your courage. I look forward to the possibility of walking alongside you on your path to wellness."
};
export const courses = [
  {
    id: 'mindfulness-basics',
    title: 'Mindfulness Basics for a Calmer Mind',
    description: 'An introductory course on the principles of mindfulness and meditation to reduce daily stress.',
    price: 999,
    videos: [
      { id: 'v1', title: 'Introduction to Mindfulness (Free)', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
      { id: 'v2', title: 'Your First Guided Meditation', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
      { id: 'v3', title: 'Mindful Breathing Techniques', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
      { id: 'v4', title: 'Applying Mindfulness to Daily Life', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
    ]
  },
  {
    id: 'overcoming-anxiety',
    title: 'A Practical Guide to Overcoming Anxiety',
    description: 'Learn CBT-based techniques to identify, challenge, and overcome anxious thoughts.',
    price: 1299,
    videos: [
      { id: 'v1', title: 'Understanding the Anxiety Cycle (Free)', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
      { id: 'v2', title: 'Identifying Your Triggers', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
      { id: 'v3', title: 'Challenging Negative Thoughts', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
      { id: 'v4', title: 'Building a Non-Anxious Routine', url: 'https://www.youtube.com/embed/O-6f5wQXSu8' },
    ]
  }
];
// src/utils/data.ts

// UPDATED: Added more detail for the modal
export const therapies = [
  { 
    id: 'cbt', 
    name: 'Cognitive Behavioral Therapy (CBT)', 
    price: 1500, 
    shortDescription: 'A practical, hands-on approach to problem-solving to change patterns of thinking or behavior.',
    fullDescription: 'Cognitive Behavioral Therapy (CBT) is a highly effective, evidence-based approach for a wide range of issues. We will work together to identify, challenge, and reframe unhelpful thought patterns and behaviors.',
    whoIsItFor: 'Individuals dealing with anxiety, depression, panic attacks, phobias, and stress-related issues.',
    whatToExpect: 'Sessions are structured and goal-oriented. You will learn practical skills and strategies that you can apply to your daily life between sessions. Expect to be an active participant in your own healing journey.'
  },
  { 
    id: 'anxiety', 
    name: 'Anxiety & Stress Management', 
    price: 1500, 
    shortDescription: 'Learn effective coping strategies and mindfulness techniques to manage anxiety and reclaim your peace.',
    fullDescription: 'This therapy focuses specifically on the physical and psychological symptoms of anxiety and chronic stress. We use a combination of mindfulness, relaxation techniques, and coping strategies to help you regain a sense of control.',
    whoIsItFor: 'Anyone feeling overwhelmed by worry, stress, or constant feelings of dread. Suitable for general anxiety, social anxiety, and workplace stress.',
    whatToExpect: 'A calming and supportive environment where you can explore the root causes of your stress. You will learn breathing exercises, grounding techniques, and new ways to respond to stressful situations.'
  },
  { 
    id: 'relationship', 
    name: 'Relationship Counseling', 
    price: 2000, 
    shortDescription: 'Improve communication and deepen your connection with your partner in a supportive environment.',
    fullDescription: 'Relationship counseling provides a neutral ground for couples to navigate conflicts, improve communication, and rebuild intimacy. We focus on creating healthier patterns of interaction.',
    whoIsItFor: 'Couples facing communication breakdowns, trust issues, frequent conflicts, or those who simply wish to strengthen their bond.',
    whatToExpect: 'Joint sessions where both partners have a voice. We will work on active listening, expressing needs constructively, and finding common ground. Price is for a 75-minute couple\'s session.'
  },
];

// All other data remains the same...


// NEW: Data for new sections
export const howItWorksSteps = [
    { number: 1, title: 'Book Your Session', description: 'Choose a therapy service that fits your needs and securely complete your payment online.' },
    { number: 2, title: 'Schedule via WhatsApp', description: 'After payment, you will be redirected to WhatsApp to schedule a time that works for you.' },
    { number: 3, title: 'Begin Your Journey', description: 'Attend your confidential session online from the comfort of your own space.' }
];

export const testimonials = [
    { quote: 'Dr. Reed created such a safe and understanding space. I felt heard for the first time in a long time. The techniques I learned have truly changed my life.', author: 'A.R., Client' },
    { quote: 'I was skeptical about therapy, but the practical, goal-oriented approach made all the difference. I have tools now to manage my anxiety that I never thought possible.', author: 'J.S., Client' },
    { quote: 'The relationship counseling helped my partner and I find our way back to each other. We communicate better and understand each other on a much deeper level.', author: 'M & T.K., Clients' }
];

export const faqItems = [
    { question: 'Is online therapy as effective as in-person?', answer: 'Yes, numerous studies have shown that online therapy is just as effective as traditional in-person therapy for a wide range of issues. It offers the added benefits of convenience, comfort, and accessibility.' },
    { question: 'Is everything I say confidential?', answer: 'Absolutely. Confidentiality is the cornerstone of therapy. Everything discussed in our sessions is kept strictly private, adhering to professional ethical guidelines, except in rare situations where there is a risk of harm to yourself or others.' },
    { question: 'How many sessions will I need?', answer: 'The number of sessions varies greatly from person to person. Some people find relief and achieve their goals in a few sessions, while others benefit from longer-term work. We will discuss your specific needs and create a plan together.' },
    { question: 'What happens if I need to cancel a session?', answer: 'I have a 24-hour cancellation policy. As long as you provide at least 24 hours\' notice, we can reschedule your session at no extra charge. Cancellations within 24 hours may be subject to a fee.' }
];