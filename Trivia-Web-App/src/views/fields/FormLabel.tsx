import { FieldLabel } from "@/components/ui/field";

export function FormLabel({name}: {name: string}) {
  return (
    <FieldLabel className="text-xl justify-center">
      {name}
    </FieldLabel>
  );
}
