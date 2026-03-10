package com.dwarrowdelf.quiz.domains.types;

import java.util.Collections;
import java.util.Vector;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

public class Answers {
	private String correctAnswer;
	private Vector<String> answers;

	public Answers() {
		this.correctAnswer = "";
		this.answers = new Vector<>();
	}

	public Answers(JsonNode entry) {
		Answers answers = new Answers();
		answers.addAnswers(entry);

		this.correctAnswer = answers.correctAnswer;
		this.answers = answers.answers;
	}

	public void addAnswers(JsonNode entry) throws RuntimeException {
		JsonNode incorrectAnswers = entry.get("incorrect_answers");

		this.correctAnswer = getCorrectAnswer(entry);
		this.answers.add(this.correctAnswer);

		for (JsonNode incorrectAnswer : incorrectAnswers) {
			if (incorrectAnswer.isString()) {
				this.answers.add(incorrectAnswer.toString());
			} else {
				throw new RuntimeException("Question from entry is not a string: " + entry);
			}
		}

		Collections.shuffle(this.answers);
	}

	private String getCorrectAnswer(JsonNode entry) throws RuntimeException {
		JsonNode answer = entry.get("correct_answer");
		if (answer.isString()) {
			return answer.toString();
		} else {
			throw new RuntimeException("Question from entry is not a string: " + entry);
		}
	}

	public Vector<String> getAnswers() {
		return this.answers;
	}

	public String getCorrectAnswer() {
		return this.correctAnswer;
	}

	public int getCorrectAnswerIndex() throws RuntimeException {
		for (int i = 0; i < this.answers.size(); i++) {
			if (this.answers.get(i).equals(this.correctAnswer)) {
				return i;
			}
		}
		throw new RuntimeException("Correct answer not in answer vector");
	}

	public JsonNode toJsonRep() {
		String jsonString = "{ \"answers\": [";
		for (int i = 0; i < this.answers.size(); i++) {
			if (i != 0) {
				jsonString += ", ";
			}
			jsonString += this.answers.get(i);
		}
		jsonString += "] }";
		return new ObjectMapper().readTree(jsonString);
	}
}
