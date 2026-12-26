const (
	minRoundableGrade = 38
	multiple = 5
	maxDifference = 3
)

func roundGrade(grade int32) int32{
	difference := multiple - (grade % multiple)

	if grade >= minRoundableGrade && difference < maxDifference {
		return grade + difference
	}

	return grade
}

func gradingStudents(grades []int32) []int32{
	result := make([]int32, 0, len(grades))

	for _, grade := range grades {
		result = append(result, roundGrade(grade))
	}

	return result
}