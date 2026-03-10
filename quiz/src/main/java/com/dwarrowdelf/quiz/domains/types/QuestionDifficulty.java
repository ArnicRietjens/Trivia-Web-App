package com.dwarrowdelf.quiz.domains.types;

public enum QuestionDifficulty {
	Easy,
	Medium,
	Hard,
	Any;

	@Override
	public String toString() {
		switch (this) {
			case Easy:
				return "easy";
			case Medium:
				return "medium";
			case Hard:
				return "hard";
			default:
				return null;
		}
	}

	public QuestionDifficulty fromString(String difficulty) {
		switch (difficulty) {
			case "easy":
				return QuestionDifficulty.Easy;
			case "medium":
				return QuestionDifficulty.Medium;
			case "hard":
				return QuestionDifficulty.Hard;
			default:
				return QuestionDifficulty.Any;
		}
	}
}
