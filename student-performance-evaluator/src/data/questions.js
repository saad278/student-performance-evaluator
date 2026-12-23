
export const questions = [
  {
    id: "attendance",
    category: "Attendance",
    question: "How often does the student attend classes?",
    options: [
      { label: "Always", score: 5 },
      { label: "Usually", score: 4 },
      { label: "Sometimes", score: 3 },
      { label: "Rarely", score: 2 },
      { label: "Almost never", score: 1 }
    ]
  },
  {
    id: "assignments",
    category: "Study Habits",
    question: "How consistently does the student complete assignments?",
    options: [
      { label: "Always on time", score: 5 },
      { label: "Usually on time", score: 4 },
      { label: "Sometimes late", score: 3 },
      { label: "Frequently late", score: 2 },
      { label: "Rarely completes them", score: 1 }
    ]
  },
  {
    id: "participation",
    category: "Engagement",
    question: "How actively does the student participate in class?",
    options: [
      { label: "Very actively", score: 5 },
      { label: "Actively", score: 4 },
      { label: "Moderately", score: 3 },
      { label: "Rarely", score: 2 },
      { label: "Never", score: 1 }
    ]
  },
  {
    id: "understanding",
    category: "Academic Skills",
    question: "How well does the student understand lessons?",
    options: [
      { label: "Excellent understanding", score: 5 },
      { label: "Good understanding", score: 4 },
      { label: "Average understanding", score: 3 },
      { label: "Difficulty understanding", score: 2 },
      { label: "Major difficulty", score: 1 }
    ]
  },
  {
    id: "exams",
    category: "Academic Results",
    question: "How does the student generally perform in exams?",
    options: [
      { label: "Excellent results", score: 5 },
      { label: "Good results", score: 4 },
      { label: "Average results", score: 3 },
      { label: "Below average", score: 2 },
      { label: "Poor results", score: 1 }
    ]
  },
  {
    id: "homework",
    category: "Study Habits",
    question: "How much time does the student spend studying outside class?",
    options: [
      { label: "More than 3 hours daily", score: 5 },
      { label: "2–3 hours daily", score: 4 },
      { label: "About 1 hour daily", score: 3 },
      { label: "Less than 1 hour", score: 2 },
      { label: "Almost no study time", score: 1 }
    ]
  },
  {
    id: "concentration",
    category: "Learning Skills",
    question: "How well can the student concentrate while studying?",
    options: [
      { label: "Very well", score: 5 },
      { label: "Well", score: 4 },
      { label: "Moderately", score: 3 },
      { label: "With difficulty", score: 2 },
      { label: "Very poorly", score: 1 }
    ]
  },
  {
    id: "motivation",
    category: "Motivation",
    question: "How motivated is the student to learn?",
    options: [
      { label: "Extremely motivated", score: 5 },
      { label: "Motivated", score: 4 },
      { label: "Somewhat motivated", score: 3 },
      { label: "Not very motivated", score: 2 },
      { label: "Not motivated", score: 1 }
    ]
  },
  {
    id: "timeManagement",
    category: "Organization",
    question: "How well does the student manage study time?",
    options: [
      { label: "Excellent time management", score: 5 },
      { label: "Good time management", score: 4 },
      { label: "Average time management", score: 3 },
      { label: "Poor time management", score: 2 },
      { label: "No study schedule", score: 1 }
    ]
  },
  {
    id: "teamwork",
    category: "Social Learning",
    question: "How well does the student work with classmates?",
    options: [
      { label: "Excellent collaboration", score: 5 },
      { label: "Good collaboration", score: 4 },
      { label: "Average collaboration", score: 3 },
      { label: "Difficulty collaborating", score: 2 },
      { label: "Avoids group activities", score: 1 }
    ]
  }
];

export const categories = [
  "Attendance",
  "Study Habits",
  "Engagement",
  "Academic Skills",
  "Academic Results",
  "Learning Skills",
  "Motivation",
  "Organization",
  "Social Learning"
];
