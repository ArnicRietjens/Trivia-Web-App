import { categoryName, type CategoryType } from "@/types/CategoryType";
import { difficultyName, type DifficultyType } from "@/types/DifficultyType";

import React from "react";
import { Button } from "@/components/ui/button";
import { PageType } from "@/types/PageType";
import type { Question } from "@/types/QuestionObject";
import configData from "../../../../config.json";

interface ResultsContext {
  amount: number;
  category: CategoryType;
  difficulty: DifficultyType;
  questions: Question[];
  answers: number[];
  results: string[];
  setCurrentPage: React.Dispatch<React.SetStateAction<PageType>>;
}

export function ResultsPage({
  amount,
  category,
  difficulty,
  questions,
  answers,
  results,
  setCurrentPage,
}: ResultsContext) {
  const numCorrect = results.filter(
    (result) => result == configData.correctAnswerResponse,
  ).length;

  return (
    <>
      {topHeading(numCorrect, amount, category, difficulty)}

      <div className="relative max-w-[80vw] justify-center">
        <div className="table">
          <div className="table-row">
            <div className="font-bold table-cell p-3">Questions</div>
            <div className="font-bold table-cell p-3 text-center">
              Your Answer
            </div>
            <div className="font-bold table-cell p-3 text-center">
              Correctness
            </div>
          </div>
          {questions.map((question, i) => {
            return (
              <>
                <div className="table-row">
                  <div className="table-cell"><hr/></div>
                  <div className="table-cell"><hr/></div>
                  <div className="table-cell"><hr/></div>
                </div>
                <div className="table-row">
                  <div className="table-cell py-1 px-3 max-w-[50vw]">
                    {sanitizeHTMLText(question.question)}
                  </div>
                  <div className="table-cell px-3 text-center">
                    {sanitizeHTMLText(question.answers[answers[i]])}
                  </div>
                  <div className="table-cell px-3 text-center">
                    {results[i]}
                  </div>
                </div>
              </>
            );
          })}
        </div>
      </div>

      <div className="fixed bottom-15 left-1/2 right-1/2">
        <div className="flex justify-center my-3">
          <Button
            onClick={() => {
              setCurrentPage(PageType.Landing);
            }}
            type="submit"
          >
            Return to Home Page
          </Button>
        </div>
      </div>
    </>
  );
}

function sanitizeHTMLText(text: string): string {
  const txt = document.createElement("txt");
  txt.innerHTML = text;
  return txt.textContent;
}

function topHeading(
  correct: number,
  amount: number,
  category: CategoryType,
  difficulty: DifficultyType,
) {
  return (
    <div className="fixed justify-center top-1/8 w-full max-w-md">
      <h1 className="text-3xl text-center left-0 right-0">Results</h1>
      <div className="grid grid-cols-2">
        <h3 className="text-xl text-center left-0 right-0">Category:</h3>
        <h3 className="text-xl text-center left-0 right-0">Difficulty:</h3>
        <h4 className="text-center left-20 right-0">
          {categoryName(category)}
        </h4>
        <h4 className="text-center left-20 right-0">
          {difficultyName(difficulty)}
        </h4>
      </div>
      <h3 className="text-xl text-center left-0 right-0 my-8">
        Correct: {correct} / {amount}
      </h3>
    </div>
  );
}
