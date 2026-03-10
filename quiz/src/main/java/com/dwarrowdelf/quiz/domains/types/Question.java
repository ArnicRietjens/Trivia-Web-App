package com.dwarrowdelf.quiz.domains.types;

import java.util.Vector;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ObjectNode;

public class Question {
	private String question;
	private Answers answers;

	public Question() {
		this.question = "";
		this.answers = new Answers();
	}

	public Question(JsonNode entry) {
		Question question = new Question();
		question.addEntry(entry);

		this.question = question.question;
		this.answers = question.answers;
	}

	public void addEntry(JsonNode entry) {
		addQuestion(entry);
		this.answers = new Answers(entry);
	}

	private void addQuestion(JsonNode entry) {
		JsonNode question = entry.get("question");
		if (question.isString()) {
			this.question = question.toString();
		} else {
			throw new RuntimeException("Question from entry is not a string: " + entry);
		}
	}

	public String getQuestion() {
		return this.question;
	}

	public Answers getAnswers() {
		return this.answers;
	}

	public JsonNode toJsonRep() {
		Vector<String> question = new Vector<>(){{ add(getQuestion()); }};

		JsonNode jsonObj = new ObjectMapper().readTree("{ \"question\": " + question.firstElement() + " }");
		((ObjectNode) jsonObj).setAll((ObjectNode) this.getAnswers().toJsonRep());

		return jsonObj;
	}
}
