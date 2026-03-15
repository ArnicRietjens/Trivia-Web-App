import { CategoryType } from "@/types/CategoryType";
import { DifficultyType } from "@/types/DifficultyType";
import { QuestiontypeType } from "@/types/QuestiontypeType";
import configData from "../../../config.json";
import { toast } from "sonner";

interface TriviaArguments {
  amount: number;
  category: CategoryType;
  difficulty: DifficultyType;
  questionType: QuestiontypeType;
}

export async function getQuestions({
  amount,
  category,
  difficulty,
  questionType,
}: TriviaArguments): Promise<JSON> {
  const apiLink = craftGetUrl({ amount, category, difficulty, questionType });
  return fetchJson(apiLink);
}

export async function postAnswers(answers: number[], index: number): Promise<string[]> {
  const apiLink = configData.apiAddress + "/checkanswers"

  const body = `{ \"index\": ${index}, \"answers\": \[${answers}\] }`;

  const request: RequestInfo = new Request(apiLink, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body,
  })

  return fetchJson(request);
}

async function fetchJson(link: RequestInfo | string): Promise<any> {
  return fetch(link)
    .then(response => response.json())
    .catch((e) => {
      toast.error("Could not fetch response: " + e);
    });
}

function craftGetUrl({
  amount,
  category,
  difficulty,
  questionType,
}: TriviaArguments): string {
  const apiLink = configData.apiAddress;
  if (isNaN(amount)) {
    amount = 10;
  }
  const url =
    apiLink +
    "/questions?amount=" +
    amount +
    "&category=" +
    category +
    "&difficulty=" +
    difficulty +
    "&type=" +
    questionType;

  return url;
}
