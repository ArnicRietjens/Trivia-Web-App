import type { CategoryType } from "@/types/CategoryType";
import type { DifficultyType } from "@/types/DifficultyType";
import type { QuestiontypeType } from "@/types/QuestiontypeType";
import { toast } from "sonner";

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
import { getQuestions } from "@/helpers/handleQuestions";
import { CategorySelector } from "../options/CategorySelector";
import { parseQuestionJson } from "@/helpers/parseQuestionJson";
import type { Question } from "@/types/QuestionObject";
import { PageType } from "@/types/PageType";

interface Context {
  amount: number;
  setAmount: React.Dispatch<React.SetStateAction<number>>;
  category: CategoryType;
  setCategory: React.Dispatch<React.SetStateAction<CategoryType>>;
  difficulty: DifficultyType;
  setDifficulty: React.Dispatch<React.SetStateAction<DifficultyType>>;
  questionType: QuestiontypeType;
  setQuestionType: React.Dispatch<React.SetStateAction<QuestiontypeType>>;
  setQuestions: React.Dispatch<React.SetStateAction<Question[]>>;
  setQuestionIndex: React.Dispatch<React.SetStateAction<number>>;
  setCurrentPage: React.Dispatch<React.SetStateAction<PageType>>;
  setAnswers: React.Dispatch<React.SetStateAction<Array<number>>>;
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
  setQuestions,
  setQuestionIndex,
  setCurrentPage,
  setAnswers,
}: Context) {
  const triviaArguments = {
    amount,
    category,
    difficulty,
    questionType,
  };

  return (
    <div className="w-full max-w-md">
      <form>
        <FieldGroup>
          <FieldSet>
            <div className="flex flex-col items-center">
              <FieldLegend style={{ fontSize: "20px" }}>
                Trivia Options
              </FieldLegend>
              <FieldDescription style={{ fontSize: "15px" }}>
                Select some options for your questions.
              </FieldDescription>
            </div>
            <FieldGroup>
              <QuestionAmountSelector amount={amount} setAmount={setAmount} />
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
            className="flex flex-col items-center"
          >
            <Button
              onClick={async () => {
                const questions = getQuestions(triviaArguments);
                toast.promise(
                  async () => {
                    const [index, questionData] = parseQuestionJson(
                      await questions,
                    );
                    if (questionData.length > 0) {
                      setQuestions(questionData);
                      setQuestionIndex(index);
                      setAnswers(Array<number>(amount).fill(-1));
                      setCurrentPage(PageType.Questions);
                    } else {
                      toast.error("Error receiving questions");
                    }
                  },
                  {
                    loading: "Getting questions",
                  },
                );
              }}
              type="button"
            >
              Submit
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
