import type React from "react";
import { NumberField } from "../fields/NumberField";

export interface QuestionTypeSelectorProps {
  amount: number
  setAmount: React.Dispatch<React.SetStateAction<number>>;
}

export function QuestionAmountSelector({
  amount,
  setAmount,
}: QuestionTypeSelectorProps) {
  return (
    <NumberField
      name="Amount of Questions"
      placeholder={amount}
      onChange={setAmount}
    />
  );
}
