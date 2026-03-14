export const QuestiontypeType = {
  MultipleChoice: "multiplechoice",
  TrueFalse: "truefalse",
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

export function questionTypeName(questionType: QuestiontypeType): string | null {
  let returnValue = null
  AllQuestionTypes.forEach((type) => {
    if (type.value == questionType) {
      returnValue = type.label;
    }
  })
  return returnValue;
}

export type QuestiontypeType = (typeof QuestiontypeType)[keyof typeof QuestiontypeType]
