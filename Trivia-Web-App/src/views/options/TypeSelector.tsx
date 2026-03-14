import { DropdownField } from "../fields/DropdownField";
import type React from "react";
import { AllQuestionTypes, questionTypeName, QuestiontypeType } from "@/types/QuestiontypeType";

export interface QuestionTypeSelectorProps {
  questionType: QuestiontypeType,
  setQuestionType: React.Dispatch<React.SetStateAction<QuestiontypeType>>
}

export function QuestionTypeSelector({
  questionType,
  setQuestionType
}: QuestionTypeSelectorProps) {
  return (
    <DropdownField
      name="Question Type"
      value={questionType}
      options={AllQuestionTypes}
      placeholder={questionTypeName(questionType)!}
      onChange={setQuestionType}
    />
  );
}
