package com.dwarrowdelf.quiz.domains.types;

public class QuizArguments {
	private Integer amount; // Amount of questions
	private QuestionCategory category; // Category of questions
	private QuestionDifficulty difficulty; // Difficulty of questions
	private QuestionType type; // Type of questions

	private Integer defaultAmount = 10;
	private QuestionCategory defaultCategory = QuestionCategory.Any;
	private QuestionDifficulty defaultDifficulty = QuestionDifficulty.Any;
	private QuestionType defaultType = QuestionType.Any;

	public QuizArguments() {
		this.amount = 10;
		this.category = defaultCategory;
		this.difficulty = defaultDifficulty;
		this.type = defaultType;
	}

	public Integer getAmount() {
		return amount;
	}

	public void setAmount(String amount) {
		try {
			this.amount = Integer.max(
					Integer.min(Integer.parseInt(amount), 50),
					0);
		} catch (Exception _) {
			this.amount = defaultAmount;
		}
	}

	public QuestionCategory getCategory() {
		return category;
	}

	public void setCategory(String category) {
		if (category == null) {
			this.category = defaultCategory;
			return;
		}
		this.category = this.category.fromString(category);
	}

	public QuestionDifficulty getDifficulty() {
		return difficulty;
	}

	public void setDifficulty(String difficulty) {
		if (difficulty == null) {
			this.difficulty = defaultDifficulty;
			return;
		}
		this.difficulty = this.difficulty.fromString(difficulty);
	}

	public QuestionType getType() {
		return type;
	}

	public void setType(String type) {
		if (type == null) {
			this.type = defaultType;
			return;
		}
		this.type = this.type.fromString(type);
	}
}
