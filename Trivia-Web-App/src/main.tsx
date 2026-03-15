import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { LandingPage } from "./views/pages/LandingPage";
import { CategoryType } from "./types/CategoryType";
import { DifficultyType } from "./types/DifficultyType";
import { QuestiontypeType } from "./types/QuestiontypeType";
import { QuestionPage } from "./views/pages/QuestionPage";
import type { Question } from "./types/QuestionObject";
import { PageType } from "./types/PageType";
import { ResultsPage } from "./views/pages/ResultsPage";
import { Toaster } from "./components/ui/sonner";

function Root() {
  const [amount, setAmount] = React.useState(10);
  const [category, setCategory] = React.useState(CategoryType.Any);
  const [difficulty, setDifficulty] = React.useState(DifficultyType.Any);
  const [questionType, setQuestionType] = React.useState(QuestiontypeType.Any);
  const [questions, setQuestions] = React.useState([] as Question[])
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [currentPage, setCurrentPage] = React.useState(PageType.Landing)
  const [answers, setAnswers] = React.useState([] as Array<number>);
  const [results, setResults] = React.useState([] as string[]);

  const questionContext = {
    amount,
    category,
    difficulty,
    questionType,
    questions,
    questionIndex,
    setCurrentPage,
    answers,
    setAnswers,
    setResults,
  }

  const resultsContext = {
    amount,
    category,
    difficulty,
    questions,
    setCurrentPage,
    answers,
    results,
  }

  const context = {
    amount,
    setAmount,
    category,
    setCategory,
    difficulty,
    setDifficulty,
    questionType,
    setQuestionType,
    setQuestions,
    setQuestionIndex,
    setCurrentPage,
    setAnswers,
  };

  const setPage = (page: PageType) => {
    switch (page) {
      case PageType.Questions:
        return <QuestionPage {...questionContext} />
      case PageType.Results:
        return <ResultsPage {...resultsContext} />
      default:
        return <LandingPage {...context} />
    }
  }

  return (
    <div className="flex flex-col h-screen justify-center">
      <Toaster position="top-center" />
      <div className="flex justify-center">
          {setPage(currentPage)}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
