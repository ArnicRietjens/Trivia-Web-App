package com.dwarrowdelf.quiz.domains.types;

public enum QuestionCategory {
	General,
	Books,
	Film,
	Music,
	Musicals,
	Television,
	VideoGames,
	BoardGames,
	Nature,
	Computers,
	Mathematics,
	Mythology,
	Sports,
	Geography,
	History,
	Politics,
	Art,
	Celebrities,
	Animals,
	Vehicles,
	Comics,
	Gadgets,
	Anime,
	Cartoons,
	Any;

	/**
	 * These numbers are the numbers corresponding to these categories in `opentdb`
	 */
	public Integer toInt() {
		switch (this) {
			case General:
				return 9;
			case Books:
				return 10;
			case Film:
				return 11;
			case Music:
				return 12;
			case Musicals:
				return 13;
			case Television:
				return 14;
			case VideoGames:
				return 15;
			case BoardGames:
				return 16;
			case Nature:
				return 17;
			case Computers:
				return 18;
			case Mathematics:
				return 19;
			case Mythology:
				return 20;
			case Sports:
				return 21;
			case Geography:
				return 22;
			case History:
				return 23;
			case Politics:
				return 24;
			case Art:
				return 25;
			case Celebrities:
				return 26;
			case Animals:
				return 27;
			case Vehicles:
				return 28;
			case Comics:
				return 29;
			case Gadgets:
				return 30;
			case Anime:
				return 31;
			case Cartoons:
				return 32;
			default:
				return null;
		}
	}

	public QuestionCategory fromString(String category) {
		switch (category) {
			case "general":
				return QuestionCategory.General;
			case "books":
				return QuestionCategory.Books;
			case "film":
				return QuestionCategory.Film;
			case "music":
				return QuestionCategory.Music;
			case "musicals":
				return QuestionCategory.Musicals;
			case "televesion":
				return QuestionCategory.Television;
			case "videogames":
				return QuestionCategory.VideoGames;
			case "boardgames":
				return QuestionCategory.BoardGames;
			case "nature":
				return QuestionCategory.Nature;
			case "computers":
				return QuestionCategory.Computers;
			case "math":
				return QuestionCategory.Mathematics;
			case "mythology":
				return QuestionCategory.Mythology;
			case "sports":
				return QuestionCategory.Sports;
			case "geography":
				return QuestionCategory.Geography;
			case "history":
				return QuestionCategory.History;
			case "politics":
				return QuestionCategory.Politics;
			case "art":
				return QuestionCategory.Art;
			case "celebrities":
				return QuestionCategory.Celebrities;
			case "animals":
				return QuestionCategory.Animals;
			case "vehicles":
				return QuestionCategory.Vehicles;
			case "comics":
				return QuestionCategory.Comics;
			case "gadgets":
				return QuestionCategory.Gadgets;
			case "anime":
				return QuestionCategory.Anime;
			case "cartoons":
				return QuestionCategory.Cartoons;
			default:
				return QuestionCategory.Any;
		}
	}
}
