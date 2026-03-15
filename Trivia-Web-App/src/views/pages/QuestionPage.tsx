import { categoryName, type CategoryType } from "@/types/CategoryType";
import { difficultyName, type DifficultyType } from "@/types/DifficultyType";

import { FieldGroup, FieldSet } from "@/components/ui/field";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import type { Question } from "@/types/QuestionObject";
import { FormLabel } from "../fields/FormLabel";
import React, { useEffect } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { postAnswers } from "@/helpers/handleQuestions";
import { PageType } from "@/types/PageType";
import { toast } from "sonner";

interface QuestionContext {
  amount: number;
  category: CategoryType;
  difficulty: DifficultyType;
  questions: Question[];
  questionIndex: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<PageType>>;
  answers: number[];
  setAnswers: React.Dispatch<React.SetStateAction<number[]>>;
  setResults: React.Dispatch<React.SetStateAction<string[]>>;
}

export function QuestionPage({
  amount,
  category,
  difficulty,
  questions,
  questionIndex,
  setCurrentPage,
  answers,
  setAnswers,
  setResults,
}: QuestionContext) {
  const [index, setIndex] = React.useState(0);
  const [allAnswered, setAllAnswered] = React.useState(false);

  useEffect(() => {
    setAllAnswered(true);
    answers.forEach((answer) => {
      if (answer == -1) setAllAnswered(false);
    });
  }, [answers]);

  return (
    <div className="w-full max-w-md">
      {topHeading(category, difficulty, index)}

      <FieldSet className="gap-0">
        {questions.map((question, i) => {
          const visibility = index == i ? "visible" : "h-0 invisible";
          return (
            <div className={visibility}>
              <FormLabel name={sanitizeHTMLText(question.question)} />
              <FieldGroup>
                <RadioGroup>
                  {currentAnswerList(question, i, answers, setAnswers)}
                </RadioGroup>
              </FieldGroup>
            </div>
          );
        })}
      </FieldSet>

      <div className="fixed bottom-5 left-1/2 right-1/2">
        {allAnswered && (
          <div className="flex justify-center my-3">
            <Button
              onClick={async () => {
                const response = postAnswers(answers, questionIndex);
                toast.promise(
                  async () => {
                    setResults(await response);
                    setCurrentPage(PageType.Results);
                  },
                  {
                    loading: "Sending answers",
                    error: "Error sending answers, try again",
                  },
                );
              }}
              type="submit"
            >
              Submit
            </Button>
          </div>
        )}

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                text="Prev"
                onClick={() => setIndex(decreaseIndex(index))}
              />
            </PaginationItem>
            {questions.map((_, id) => {
              const isActive = id == index;
              let color =
                "shadow-none! hover:bg-primary/10 dark:bg-primary dark:hover:bg-primary/90";
              color += answers[id] != -1 ? " bg-chart-1" : "";
              color += isActive ? " border-(--bg-primary)" : "";
              return (
                <PaginationItem>
                  <PaginationLink
                    className={color}
                    key={id}
                    isActive={isActive}
                    onClick={() => {
                      setIndex(id);
                    }}
                  >
                    {id + 1}
                  </PaginationLink>
                </PaginationItem>
              );
            })}
            <PaginationItem>
              <PaginationNext
                onClick={() => setIndex(increaseIndex(index, amount))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

function sanitizeHTMLText(text: string): string {
  const txt = document.createElement("txt");
  txt.innerHTML = text;
  return txt.textContent;
}

function increaseIndex(index: number, amount: number): number {
  return Math.min(index + 1, amount - 1);
}

function decreaseIndex(index: number): number {
  return Math.max(index - 1, 0);
}

function topHeading(
  category: CategoryType,
  difficulty: DifficultyType,
  index: number,
) {
  return (
    <div className="fixed justify-center top-1/8 w-full max-w-md">
      <h1 className="text-3xl text-center left-0 right-0">
        Question {index + 1}
      </h1>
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
    </div>
  );
}

function currentAnswerList(
  question: Question,
  index: number,
  answers: Array<number>,
  setAnswers: React.Dispatch<React.SetStateAction<Array<number>>>,
) {
  return question.answers.map((answer, id) => {
    const value = `${index}-${id}`;

    const updateAnswers = () => {
      setAnswers(
        answers.map((prevAnswer, i) => {
          if (i == index) {
            return id;
          } else {
            return prevAnswer;
          }
        }),
      );
    };

    return (
      <div className="flex items-center gap-3">
        <RadioGroupItem
          onClick={() => updateAnswers()}
          value={value}
          id={value}
        />
        <Label
          onClick={() => updateAnswers()}
          htmlFor={value}
          className="font-normal text-xl"
        >
          {sanitizeHTMLText(answer)}
        </Label>
      </div>
    );
  });
}
