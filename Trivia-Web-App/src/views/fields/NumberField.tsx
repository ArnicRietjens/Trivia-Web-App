import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FormLabel } from "./FormLabel";

interface NumberFieldProps {
  name: string;
  onChange: (value: number) => void;
  placeholder: number;
}

export function NumberField({ name, placeholder, onChange }: NumberFieldProps) {
  return (
    <div>
      <Field>
        <FormLabel name={name} />
        <Input
          placeholder={placeholder.toString()}
          type="number"
          onChange={(e) => {
            onChange(Math.abs(e.target.valueAsNumber));
          }}
        />
      </Field>
    </div>
  );
}
