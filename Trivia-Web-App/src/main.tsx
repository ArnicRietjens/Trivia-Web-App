import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { LandingPage } from "./views/pages/LandingPage";
import { CategoryType } from "./types/CategoryType";
import { DifficultyType } from "./types/DifficultyType";
import { QuestiontypeType } from "./types/QuestiontypeType";

function Root() {
  const [amount, setAmount] = React.useState(10);
  const [category, setCategory] = React.useState(CategoryType.Any);
  const [difficulty, setDifficulty] = React.useState(DifficultyType.Any);
  const [questionType, setQuestionType] = React.useState(QuestiontypeType.Any);
  const [started, setStarted] = React.useState(false);

  const context = {
    amount,
    setAmount,
    category,
    setCategory,
    difficulty,
    setDifficulty,
    questionType,
    setQuestionType,
    started,
    setStarted
  };

  return (
    <div className="flex flex-col h-screen justify-center">
      <div className="flex justify-center">
        <div className="w-full max-w-md">
          {started ? (
            <LandingPage {...context} />
          ) : (
            <LandingPage {...context} />
          )}
        </div>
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
