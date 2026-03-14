import { DropdownField } from "../fields/DropdownField";
import type React from "react";
import { AllDifficulties, difficultyName, DifficultyType } from "@/types/DifficultyType";

export interface DifficultySelectorProps {
  difficulty: DifficultyType,
  setDifficulty: React.Dispatch<React.SetStateAction<DifficultyType>>
}

export function DifficultySelector({
  difficulty,
  setDifficulty
}: DifficultySelectorProps) {
  return (
    <DropdownField
      name="Difficulty"
      value={difficulty}
      options={AllDifficulties}
      placeholder={difficultyName(difficulty)!}
      onChange={setDifficulty}
    />
  );
}
