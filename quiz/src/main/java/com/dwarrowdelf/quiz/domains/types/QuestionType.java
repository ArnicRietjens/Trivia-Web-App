package com.dwarrowdelf.quiz.domains.types;

public enum QuestionType {
	MultipleChoice,
	TrueFalse,
	Any;

	@Override
	public String toString() {
		switch (this) {
			case MultipleChoice:
				return "multiple";
			case TrueFalse:
				return "boolean";
			default:
				return null;
		}
	}

	public QuestionType fromString(String type) {
		switch (type) {
			case "multiplechoice":
				return QuestionType.MultipleChoice;
			case "truefalse":
				return QuestionType.TrueFalse;
			default:
				return QuestionType.Any;
		}
	}
}
