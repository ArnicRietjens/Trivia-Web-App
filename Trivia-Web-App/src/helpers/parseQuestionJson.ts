import type { JsonFormat, Question } from "@/types/QuestionObject";

export function parseQuestionJson(
  json: JSON
): [number, Question[]] {
  let format: JsonFormat = { index: 0, questions: [] };

  try {
    // Attempt to parse the raw JSON string
    format = JSON.parse(JSON.stringify(json)) as JsonFormat;
  } catch {
    console.error("The provided input was not proper JSON");
    return [0, []];
  }

  return [format.index, format.questions];
}
