import { AllCategories, CategoryDefault, CategoryType } from "@/types/CategoryType";
import { DropdownField } from "../fields/DropdownField";
import type React from "react";

export interface CategorySelectorProps {
  category: CategoryType,
  setCategory: React.Dispatch<React.SetStateAction<CategoryType>>
}

export function CategorySelector({
  category,
  setCategory
}: CategorySelectorProps) {
  return (
    <DropdownField
      name="Category"
      value={category}
      options={AllCategories}
      placeholder={CategoryDefault.label}
      onChange={setCategory}
    />
  );
}
