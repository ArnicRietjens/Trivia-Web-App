import type React from "react";
import { NumberField } from "../fields/NumberField";

export interface QuestionTypeSelectorProps {
  setAmount: React.Dispatch<React.SetStateAction<number>>;
}

export function QuestionAmountSelector({
  setAmount,
}: QuestionTypeSelectorProps) {
  return (
    <NumberField
      name="Amount of Questions"
      placeholder={10}
      onChange={setAmount}
    />
  );
}
