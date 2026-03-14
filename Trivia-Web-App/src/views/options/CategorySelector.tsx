import { AllCategories, categoryName, CategoryType } from "@/types/CategoryType";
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
      placeholder={categoryName(category)!}
      onChange={setCategory}
    />
  );
}
