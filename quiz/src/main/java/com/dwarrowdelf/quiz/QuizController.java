package com.dwarrowdelf.quiz;

import java.util.Map;
import java.util.Vector;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.dwarrowdelf.quiz.domains.types.Question;
import com.dwarrowdelf.quiz.domains.types.QuizArguments;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ArrayNode;
import tools.jackson.databind.node.ObjectNode;

import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMethod;

@RestController
@CrossOrigin(origins = { "http://localhost:4173", "http://localhost:5173" }, methods = { RequestMethod.GET,
		RequestMethod.POST, RequestMethod.OPTIONS })
public class QuizController {

	private final QuestionService questionService;
	private final ObjectMapper mapper;
	private Vector<Vector<Integer>> answersToQuestions;
	private ResponseEntity.BodyBuilder responseEntity;

	public QuizController(QuestionService questionService) {
		this.questionService = questionService;
		this.mapper = new ObjectMapper();
		this.answersToQuestions = new Vector<>();
		HttpHeaders responseHeaders = new HttpHeaders();
		responseHeaders.add("Access-Control-Allow-Origin", "*");
		responseHeaders.add("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
		responseHeaders.add("Access-Control-Allow-Headers", "Content-Type");
		this.responseEntity = ResponseEntity.ok().headers(responseHeaders);
	}

	/**
	 * Handles GET requests to "/questions"
	 *
	 * @param args the request parameters, where:
	 *
	 *             <pre>
	 *   amount=`0 < num < 50`
	 *   type=`multiplechoice or truefalse`
	 *   difficulty=`easy, medium or hard`
	 *   category=`the question category`
	 *             </pre>
	 *
	 * @return Json object in the form of:
	 *
	 *         <pre>
	 * {
	 *   "index": `questionsIndexNumber`,
	 *   "questions": {
	 *     "0": {
	 *       "question": "`question1`",
	 *       "answers": [ "`answer1`", "`answer2`", "`answer3`", "`answer4`" ],
	 *     },
	 *     "1": {
	 *       "question": "`question2`",
	 *       "answers": [ "`answer1`", "`answer2`", "`answer3`", "`answer4`" ],
	 *     },
	 *	   etc...
	 *   }
	 * }
	 *         </pre>
	 */
	@GetMapping(path = "/questions")
	public ResponseEntity<JsonNode> requestQuestions(@RequestParam Map<String, String> args) {
		QuizArguments arguments = new QuizArguments() {
			{
				setAmount(args.get("amount"));
				setType(args.get("type"));
				setDifficulty(args.get("difficulty"));
				setCategory(args.get("category"));
			}
		};

		Vector<Question> questionVec = questionService.generateQuestions(arguments);
		return this.responseEntity.body(createJsonOutput(questionVec));
	}

	/**
	 * Handles GET requests to "/questions/"
	 * Always returns the default quiz arguments
	 *
	 * @return Json object in the form of:
	 *
	 *         <pre>
	 * {
	 *   "index": `questionsIndexNumber`,
	 *   "questions": {
	 *     "0": {
	 *       "question": "`question1`",
	 *       "answers": [ "`answer1`", "`answer2`", "`answer3`", "`answer4`" ],
	 *     },
	 *     "1": {
	 *       "question": "`question2`",
	 *       "answers": [ "`answer1`", "`answer2`", "`answer3`", "`answer4`" ],
	 *     },
	 *	   etc...
	 *   }
	 * }
	 *         </pre>
	 */
	@GetMapping(path = "/questions/")
	public ResponseEntity<JsonNode> requestQuestionsDefault() {
		Vector<Question> questionVec = questionService.generateQuestions(new QuizArguments());
		return this.responseEntity.body(createJsonOutput(questionVec));
	}

	/**
	 * Handles POST requests to "/checkanswers"
	 *
	 * @param requestBody A json object with the form:
	 *
	 *                    <pre>
	 * {
	 *   "index": `questionsIndexNumber`,
	 *   "answers": [0, 2, 3, 3, 2, 1, 2, 1,]
	 * }
	 * Where the numbers represent the index of the answer
	 * }
	 *                    </pre>
	 *
	 * @return Json object in the form of:
	 *
	 *         <pre>
	 *   \["Correct", "Incorrect", "Answer not provided", etc...\]
	 *         </pre>
	 */
	@PostMapping("/checkanswers")
	public ResponseEntity<JsonNode> checkAnswers(@RequestBody JsonNode requestBody) {
		Vector<String> response = new Vector<>();

		JsonNode index = requestBody.get("index");
		if (!index.isInt()) {
			return this.responseEntity.body(
					mapper.convertValue("Index is not an integer", JsonNode.class));
		}

		JsonNode answers = requestBody.get("answers");
		if (!answers.isArray()) {
			return this.responseEntity.body(
					mapper.convertValue("Answers are not an array", JsonNode.class));
		}

		Vector<Integer> correctAnswerVec = new Vector<>();
		try {
			correctAnswerVec = this.answersToQuestions.get(index.asInt());
		} catch (ArrayIndexOutOfBoundsException _) {
			return this.responseEntity.body(
					mapper.convertValue("Index does not exist", JsonNode.class));
		}

		for (int i = 0; i < correctAnswerVec.size(); i++) {
			Integer currentCorrectAnswer = correctAnswerVec.get(i);

			Integer currentAnswer = 0;
			JsonNode currentNumber = answers.get(i);

			if (currentNumber == null) {
				response.add("Answer not provided");
				continue;
			}
			if (!currentNumber.isInt()) {
				response.add("Answer is not an integer");
				continue;
			}

			currentAnswer = currentNumber.asInt();

			if (currentAnswer == currentCorrectAnswer) {
				response.add("Correct");
			} else {
				response.add("Incorrect");
			}
		}

		return this.responseEntity.body(
				mapper.convertValue(response, JsonNode.class));
	}

	private JsonNode createJsonOutput(Vector<Question> questionVec) {
		// Turn question vector into JsonNode vector
		Vector<JsonNode> questions = new Vector<>();
		Vector<Integer> answerMapping = new Vector<>();

		questionVec.forEach(question -> {
			questions.add(question.toJsonRep());
			// Map question index to corresponding correct answer index
			answerMapping.add(question.getAnswers().getCorrectAnswerIndex());
		});

		// Save index where answerMapping will be put
		int newIndexAnswersToQuestions = answersToQuestions.size();
		answersToQuestions.add(answerMapping);
		JsonNode outputJson = mapper.readTree("{ \"index\": " + newIndexAnswersToQuestions + " }");

		// Add questions to JsonNode containing the location of the answer indices
		ArrayNode questionsNode = mapper.valueToTree(questions);
		((ObjectNode) outputJson).putArray("questions").addAll(questionsNode);

		return outputJson;
	}
}
