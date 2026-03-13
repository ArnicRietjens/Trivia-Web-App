import { Field } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormLabel } from "./FormLabel";

export interface DropdownOption<T> {
  value: T;
  label: string;
}

interface DropdownFieldProps<T> {
  name: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
}

export function DropdownField<T>({
  name,
  options,
  placeholder,
  onChange,
}: DropdownFieldProps<T>) {
  return (
    <div>
      <Field>
        <FormLabel name={name} />
        <Select defaultValue="">
          <SelectTrigger>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {options.map((option) => (
                <SelectItem
                  value={option.label}
                  onClick={() => {
                    onChange(option.value);
                  }}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
