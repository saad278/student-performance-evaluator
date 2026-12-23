
const recommendations = {
  attendance: "Establish a consistent attendance routine and address barriers to attending classes.",
  assignments: "Use an assignment calendar and divide large tasks into smaller steps.",
  participation: "Encourage asking questions and participating in classroom discussions.",
  understanding: "Review difficult lessons, use examples, and ask teachers for clarification.",
  exams: "Practice with sample questions and review mistakes after each assessment.",
  homework: "Create a regular daily study routine.",
  concentration: "Study in a quiet environment and use short focused study sessions.",
  motivation: "Set achievable academic goals and recognize progress.",
  timeManagement: "Create a weekly timetable with specific study periods.",
  teamwork: "Practice collaborative learning through structured group activities."
};

const labels = {
  attendance: "Class attendance",
  assignments: "Assignment completion",
  participation: "Class participation",
  understanding: "Lesson understanding",
  exams: "Exam performance",
  homework: "Independent study",
  concentration: "Concentration",
  motivation: "Learning motivation",
  timeManagement: "Time management",
  teamwork: "Teamwork"
};

export function evaluateStudent(answers) {
  const entries = Object.entries(answers);
  const total = entries.reduce((sum, [, answer]) => sum + answer.score, 0);
  const average = total / entries.length;
  const percentage = Math.round((average / 5) * 100);

  let level;
  let grade;
  let summary;

  if (average >= 4.5) {
    level = "Excellent";
    grade = "A";
    summary = "The student demonstrates outstanding academic habits and performance.";
  } else if (average >= 3.8) {
    level = "Very Good";
    grade = "B";
    summary = "The student demonstrates strong academic performance with a few areas to improve.";
  } else if (average >= 3.0) {
    level = "Good";
    grade = "C";
    summary = "The student has a satisfactory performance and would benefit from targeted improvements.";
  } else if (average >= 2.0) {
    level = "Needs Improvement";
    grade = "D";
    summary = "The student needs additional academic support and a more consistent study routine.";
  } else {
    level = "At Risk";
    grade = "F";
    summary = "The student may need substantial academic support and an individual improvement plan.";
  }

  const strengths = [];
  const weaknesses = [];
  const rules = [];
  const suggestions = [];

  entries.forEach(([key, answer]) => {
    const score = answer.score;

    if (score >= 4) {
      strengths.push(labels[key]);
      rules.push({
        title: `Strong ${labels[key].toLowerCase()}`,
        description: `The selected response indicates a positive result in ${labels[key].toLowerCase()}.`
      });
    }

    if (score <= 2) {
      weaknesses.push(labels[key]);
      suggestions.push(recommendations[key]);
      rules.push({
        title: `Improvement needed: ${labels[key]}`,
        description: `The selected response indicates that ${labels[key].toLowerCase()} may need attention.`
      });
    }
  });

  if (average < 3) {
    rules.push({
      title: "Overall academic support rule",
      description: "The combined performance score indicates a need for additional academic support."
    });
  }

  if (weaknesses.length >= 3) {
    rules.push({
      title: "Multiple improvement areas rule",
      description: "Three or more indicators require attention. Consider an individual support plan."
    });
  }

  if (weaknesses.length === 0) {
    suggestions.push(
      "Maintain the current study routine.",
      "Continue setting challenging but realistic academic goals.",
      "Review progress regularly to maintain strong performance."
    );
  }

  return {
    percentage,
    average: average.toFixed(2),
    level,
    grade,
    summary,
    strengths,
    weaknesses,
    suggestions,
    rules,
    totalQuestions: entries.length
  };
}
