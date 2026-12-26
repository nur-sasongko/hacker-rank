const MIN_ROUNDABLE_GRADE = 38;
const MULTIPLE = 5;
const MAX_DIFFERENCE = 3;

function roundGrade(grade: number): number {
  const difference = MULTIPLE - (grade % MULTIPLE);
  const shouldRound =
    grade >= MIN_ROUNDABLE_GRADE && difference < MAX_DIFFERENCE;

  return shouldRound ? grade + difference : grade;
}

function gradingStudents(grades: number[]): number[] {
  return grades.map(roundGrade);
}

// Original Answers

// function gradingStudents(grades: number[]): number[] {
//   const finalGrades: number[] = [];

//   // formula
//   for (let i = 0; i < grades.length; i++) {
//     let grade = grades[i];
//     const difference = 5 - (grade % 5);
//     // if grade is more than 35 and difference < 3
//     if (grade >= 38 && difference < 3) {
//       grade = grade + difference;
//     }
//     finalGrades.push(grade);
//   }

//   return finalGrades;
// }
