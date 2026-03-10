package com.dwarrowdelf.quiz;

import java.util.Objects;
import java.util.Vector;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

import com.dwarrowdelf.quiz.domains.types.QuestionCategory;
import com.dwarrowdelf.quiz.domains.types.QuestionDifficulty;
import com.dwarrowdelf.quiz.domains.types.QuestionType;
import com.dwarrowdelf.quiz.domains.types.Question;
import com.dwarrowdelf.quiz.domains.types.QuizArguments;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Service
public class QuestionService {
	private final RestTemplate restTemplate;
	private final String baseQuestionUrl = "https://opentdb.com/api.php?";

	public QuestionService(RestTemplate restTemplate) {
		this.restTemplate = restTemplate;
	}

	/**
	 * Crafts the url for querying `opentdb`
	 *
	 * @param args The arguments that should be provided to `opentdb`
	 * @return The correct `opentdb` url for fetching questions
	 */
	private String craftUrl(QuizArguments args) {
		String questionUrl = baseQuestionUrl;
		if (args.getAmount() != null) {
			questionUrl += "&amount=" + args.getAmount().toString();
		}
		if (args.getDifficulty() != QuestionDifficulty.Any) {
			questionUrl += "&difficulty=" + args.getDifficulty().toString();
		}
		if (args.getCategory() != QuestionCategory.Any) {
			questionUrl += "&category=" + args.getCategory().toInt();
		}
		if (args.getType() != QuestionType.Any) {
			questionUrl += "&type=" + args.getType().toString();
		}
		return questionUrl;
	}

	/**
	 * Fetches the json response from the provided link
	 *
	 * @param questionUrl The url that should be queried
	 * @return The JsonNode object that was requested from the link
	 * @throws RuntimeException If request fails or return code is not 2xx
	 */
	private JsonNode fetchQuestions(String questionUrl) throws RuntimeException {
		try {
			// Gets response data
			ResponseEntity<JsonNode> response = restTemplate.getForEntity(questionUrl, JsonNode.class);

			if (response.getStatusCode().is2xxSuccessful()) {
				return response.getBody();
			} else {
				throw new RuntimeException(
						"Failed to fetch questions from api. Status code: " + response.getStatusCode());
			}
		} catch (HttpStatusCodeException e) {
			throw new RuntimeException("External server error: " + e.getStatusCode(), e);
		} catch (Exception e) {
			throw new RuntimeException("Failed to connect to external server", e);
		}
	}

	/**
	 * Generates questions based on the arguments provided
	 *
	 * @param args The parameters that the questions should adhere to
	 * @return A vector of all the questions
	 * @throws RuntimeException If an unexpected response code is provided
	 */
	public Vector<Question> generateQuestions(QuizArguments args) throws RuntimeException {
		String questionUrl = craftUrl(args);
		JsonNode questionsJson = fetchQuestions(questionUrl);

		if (!questionsJson.get("response_code").toString().equals("0")) {
			throw new RuntimeException("Incorrect response code: " + questionsJson.get("response_code"));
		} else {
			questionsJson = Objects.requireNonNullElse(questionsJson.get("results"),
					new ObjectMapper().createObjectNode());
		}

		Vector<Question> questions = new Vector<>();
		for (JsonNode entry : questionsJson) {
			questions.add(new Question(entry));
		}
		return questions;
	}
}
