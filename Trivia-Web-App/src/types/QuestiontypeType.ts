export const QuestiontypeType = {
  MultipleChoice: "multiple",
  TrueFalse: "boolean",
	Any: "any",
}

export const QuestionTypeDefault = {
  value: QuestiontypeType.Any,
  label: "Any"
}

export const AllQuestionTypes = [
	{ value: QuestiontypeType.MultipleChoice, label: "Multiple Choice" },
	{ value: QuestiontypeType.TrueFalse, label: "True False" },
  QuestionTypeDefault
]

export type QuestiontypeType = (typeof QuestiontypeType)[keyof typeof QuestiontypeType]
