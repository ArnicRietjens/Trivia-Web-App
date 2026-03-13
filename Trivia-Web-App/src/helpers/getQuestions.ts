import { CategoryType } from "@/types/CategoryType";
import { DifficultyType } from "@/types/DifficultyType";
import { QuestiontypeType } from "@/types/QuestiontypeType";
import configData from "../../../config.json";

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
  const apiLink = craftApiUrl({ amount, category, difficulty, questionType });
  return fetchJson(apiLink);
}

async function fetchJson(link: string): Promise<any> {
  return fetch(link)
    .then(response => response.json())
    .catch(e => console.error(e));
}

function craftApiUrl({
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
