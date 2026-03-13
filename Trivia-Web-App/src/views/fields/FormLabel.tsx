import { FieldLabel } from "@/components/ui/field";

export function FormLabel({name}: {name: string}) {
  return (
    <FieldLabel
      style={{
        fontSize: "20px",
        justifyContent: "center",
      }}
    >
      {name}
    </FieldLabel>
  );
}
