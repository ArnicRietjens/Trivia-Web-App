export const DifficultyType = {
  Easy: "easy",
  Medium: "medium",
  Hard: "hard",
	Any: "any",
}

export const DifficultyDefault = {
  value: DifficultyType.Any,
  label: "Any"
}

export const AllDifficulties = [
	{ value: DifficultyType.Easy, label: "Easy" },
	{ value: DifficultyType.Medium, label: "Medium" },
	{ value: DifficultyType.Hard, label: "Hard" },
  DifficultyDefault
]

export type DifficultyType = (typeof DifficultyType)[keyof typeof DifficultyType]
