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

export function difficultyName(difficulty: DifficultyType): string | null {
  let returnValue = null
  AllDifficulties.forEach((dif) => {
    if (dif.value == difficulty) {
      returnValue = dif.label;
    }
  })
  return returnValue;
}

export type DifficultyType = (typeof DifficultyType)[keyof typeof DifficultyType]
