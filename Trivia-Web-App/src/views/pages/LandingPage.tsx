import type { CategoryType } from "@/types/CategoryType";
import type { DifficultyType } from "@/types/DifficultyType";
import type { QuestiontypeType } from "@/types/QuestiontypeType";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { QuestionTypeSelector } from "@/views/options/TypeSelector";
import { DifficultySelector } from "@/views/options/DifficultySelector";
import { QuestionAmountSelector } from "@/views/options/AmountSelector";
import { getQuestions } from "@/helpers/getQuestions";
import { CategorySelector } from "../options/CategorySelector";

interface Context {
  amount: number;
  setAmount: React.Dispatch<React.SetStateAction<number>>;
  category: CategoryType;
  setCategory: React.Dispatch<React.SetStateAction<CategoryType>>;
  difficulty: DifficultyType;
  setDifficulty: React.Dispatch<React.SetStateAction<DifficultyType>>;
  questionType: QuestiontypeType;
  setQuestionType: React.Dispatch<React.SetStateAction<QuestiontypeType>>;
  started: boolean;
  setStarted: React.Dispatch<React.SetStateAction<boolean>>;
}

export function LandingPage({
  amount,
  setAmount,
  category,
  setCategory,
  difficulty,
  setDifficulty,
  questionType,
  setQuestionType,
}: Context) {
  const triviaArguments = {
    amount,
    category,
    difficulty,
    questionType,
  };

  return (
    <form>
      <FieldGroup>
        <FieldSet>
          <div className="flex flex-col items-center">
            <FieldLegend style={{ fontSize: "20px" }}>
              Trivia Options
            </FieldLegend>
            <FieldDescription style={{ fontSize: "16px" }}>
              Select some options for your questions.
            </FieldDescription>
          </div>
          <FieldGroup>
            <QuestionAmountSelector setAmount={setAmount} />
            <CategorySelector category={category} setCategory={setCategory} />
            <DifficultySelector
              difficulty={difficulty}
              setDifficulty={setDifficulty}
            />
            <QuestionTypeSelector
              questionType={questionType}
              setQuestionType={setQuestionType}
            />
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <Field
          orientation="horizontal"
          style={{
            flex: "flex-basis",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Button
            onClick={async () => {
              const questions = getQuestions(triviaArguments);
              return console.log(await questions);
            }}
            type="button"
          >
            Submit
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
