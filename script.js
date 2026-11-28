// SkillSwap core marketplace logic (view output in browser DevTools Console)

console.group("SkillSwap — Peer Tutoring Marketplace Logic");

// Platform configuration and current state
const PLATFORM_NAME = "SkillSwap";
let activeStudents = 428;
let isMarketplaceOpen = true;
let latestAnnouncement = null;
let nextReleaseNote;

console.log("Platform:", PLATFORM_NAME, "| Active Students:", activeStudents);
console.log(
  "Field Types ->",
  "Name:", typeof PLATFORM_NAME,
  "| Count:", typeof activeStudents,
  "| Open:", typeof isMarketplaceOpen,
  "| Release:", typeof nextReleaseNote
);

// Clean and standardize a raw skill search query
let rawSkillInput = "   html5 & css3 web design   ";
let cleanedSkill = rawSkillInput.trim();
let upperSkill = cleanedSkill.toUpperCase();
let skillCode = upperSkill.slice(0, 5);
let isWebTopic = cleanedSkill.toLowerCase().includes("web");

console.log("Formatted Search:", cleanedSkill, "| Code:", skillCode, "| Web Topic:", isWebTopic);

// Student profile objects with properties and a summary method
const studentA = {
  id: "STU-101",
  name: "Aarav Sharma",
  department: "CSE",
  teaches: "HTML5 & CSS3",
  wantsToLearn: "Calculus",
  availableDay: "Wednesday",
  rating: 4.9,
  sessionsCompleted: 14,
  getSummary: function () {
    return `${this.name} (${this.department}) teaches ${this.teaches} | Rating: ${this.rating}`;
  }
};

const studentB = {
  id: "STU-102",
  name: "Meera Nair",
  department: "Mathematics",
  teaches: "Calculus",
  wantsToLearn: "HTML5 & CSS3",
  availableDay: "Wednesday",
  rating: 4.8,
  sessionsCompleted: 11
};

// Update student profile metadata
studentB.verified = true;
studentA.sessionsCompleted = studentA.sessionsCompleted + 1;
studentB.draftNote = "temporary";
delete studentB.draftNote;

console.log("Mentor Summary:", studentA.getSummary());
console.log("Student B Fields:", Object.keys(studentB));

// Manage the featured skills list
const featuredSkills = ["HTML5 & CSS3", "Calculus", "Figma UI/UX", "German A1"];
featuredSkills.push("Python Basics");
const removedSkill = featuredSkills.pop();
featuredSkills.unshift("JavaScript");

const hasCalculus = featuredSkills.includes("Calculus");
const figmaPosition = featuredSkills.indexOf("Figma UI/UX");
const skillsDisplay = featuredSkills.join(" | ");

console.log("Featured Skills:", skillsDisplay);
console.log("Count:", featuredSkills.length, "| Removed:", removedSkill, "| Has Calculus:", hasCalculus, "| Figma Index:", figmaPosition);

// Evaluate compatibility score between two students based on mutual skills and free day
function evaluatePeerMatch(firstStudent, secondStudent) {
  const isMutualSkillMatch =
    firstStudent.teaches === secondStudent.wantsToLearn &&
    secondStudent.teaches === firstStudent.wantsToLearn;

  const isSameDay = firstStudent.availableDay === secondStudent.availableDay;

  let matchScore = 0;

  if (isMutualSkillMatch && isSameDay) {
    matchScore = 96;
  } else if (isMutualSkillMatch) {
    matchScore = 82;
  } else if (isSameDay) {
    matchScore = 55;
  } else {
    matchScore = 25;
  }

  const recommendation = matchScore >= 80 ? "Recommended Match" : "Partial Match";

  return {
    pair: `${firstStudent.name} <-> ${secondStudent.name}`,
    score: matchScore,
    status: recommendation
  };
}

const matchResult = evaluatePeerMatch(studentA, studentB);
console.log("Peer Match Evaluation:", matchResult);

// Calculate average peer rating from three session scores
const calculateAverageRating = (r1, r2, r3 = 5.0) => {
  const total = r1 + r2 + r3;
  const average = total / 3;
  return Number(average.toFixed(2));
};

const avgPeerRating = calculateAverageRating(4.9, 4.8, 4.7);
const weeklyHours = 4 + 2;
const estimatedSavings = weeklyHours * 350;

console.log("Average Rating:", avgPeerRating, "| Estimated Weekly Savings: Rs.", estimatedSavings);

// Map a short category code to its full display label
function getCategoryLabel(categoryCode) {
  let label;
  switch (categoryCode) {
    case "coding":
      label = "Coding & Web Development";
      break;
    case "math":
      label = "Mathematics & Applied Science";
      break;
    case "design":
      label = "UI/UX & Visual Design";
      break;
    case "language":
      label = "Languages & Communication";
      break;
    default:
      label = "General Campus Skill";
  }
  return label;
}

console.log("Category Label ('coding'):", getCategoryLabel("coding"));

// Check marketplace booking status using block-scoped state
let platformStatus = "Marketplace Online";
if (isMarketplaceOpen) {
  let bookingMessage = "Session booking is currently enabled";
  console.log("Booking Status:", bookingMessage);
}
console.log("Platform Status:", platformStatus);

// Display matched student pair in a console table
console.table([
  { Student: studentA.name, Teaches: studentA.teaches, Wants: studentA.wantsToLearn, Rating: studentA.rating },
  { Student: studentB.name, Teaches: studentB.teaches, Wants: studentB.wantsToLearn, Rating: studentB.rating }
]);

console.groupEnd();
