export function analyzeSubject(subject) {
  const subjectLength = subject.trim().length;
  let lengthStatus = '';
  let score = 100;

  // Ideal length: 40-60 characters
  const minLength = 40;
  const maxLength = 60;
  const deductionPerChar = 2; // Points deducted per character outside ideal range

  if (subjectLength < minLength) {
    lengthStatus = 'Too Short';
    score -= (minLength - subjectLength) * deductionPerChar;
  } else if (subjectLength > maxLength) {
    lengthStatus = 'Too Long';
    score -= (subjectLength - maxLength) * deductionPerChar;
  } else {
    lengthStatus = 'Good'; // Changed from 'Good Length' to 'Good' as per request
  }

  // Ensure score doesn't go below 0
  score = Math.max(0, score);

  return {
    length: subjectLength,
    score: score,
    message: lengthStatus, // Changed from 'lengthStatus' to 'message' as per request
  };
}