MIN_ROUNDABLE_GRADE = 38
MULTIPLE = 5
MAX_DIFFERENCE = 3

def round_grade(grade: int) -> int:
  difference = MULTIPLE - (grade % MULTIPLE)
  if grade >= 38 and difference < MAX_DIFFERENCE:
    return grade + difference
  
  return grade

def gradingStudents(grades: list[int]) -> list[int]:
  result = []

  for grade in grades:
    result.append(round_grade(grade))

  return result