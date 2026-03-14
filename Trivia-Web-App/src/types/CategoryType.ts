export const CategoryType = {
	General: "general",
	Books: "books",
	Film: "film",
	Music: "music",
	Musicals: "musicals",
	Television: "television",
	VideoGames: "videoGames",
	BoardGames: "boardGames",
	Nature: "nature",
	Computers: "computers",
	Mathematics: "mathematics",
	Mythology: "mythology",
	Sports: "sports",
	Geography: "geography",
	History: "history",
	Politics: "politics",
	Art: "art",
	Celebrities: "celebrities",
	Animals: "animals",
	Vehicles: "vehicles",
	Comics: "comics",
	Gadgets: "gadgets",
	Anime: "anime",
	Cartoons: "cartoons",
	Any: "any",
}

export const CategoryDefault = {
  value: CategoryType.Any,
  label: "Any Category",
}

export const AllCategories = [
	{ value: CategoryType.General, label: "General Knowledge" },
	{ value: CategoryType.Books, label: "Entertainment: Books" },
	{ value: CategoryType.Film, label: "Entertainment: Film" },
	{ value: CategoryType.Music, label: "Entertainment: Music" },
	{ value: CategoryType.Musicals, label: "Entertainment: Musicals & Theatres" },
	{ value: CategoryType.Television, label: "Entertainment: Television" },
	{ value: CategoryType.VideoGames, label: "Entertainment: Video Games" },
	{ value: CategoryType.BoardGames, label: "Entertainment: Board Games" },
	{ value: CategoryType.Nature, label: "Science & Nature" },
	{ value: CategoryType.Computers, label: "Science: Computers" },
	{ value: CategoryType.Mathematics, label: "Science: Mathematics" },
	{ value: CategoryType.Mythology, label: "Mythology" },
	{ value: CategoryType.Sports, label: "Sports" },
	{ value: CategoryType.Geography, label: "Geography" },
	{ value: CategoryType.History, label: "History" },
	{ value: CategoryType.Politics, label: "Politics" },
	{ value: CategoryType.Art, label: "Art" },
	{ value: CategoryType.Celebrities, label: "Celebrities" },
	{ value: CategoryType.Animals, label: "Animals" },
	{ value: CategoryType.Vehicles, label: "Vehicles" },
	{ value: CategoryType.Comics, label: "Entertainment: Comics" },
	{ value: CategoryType.Gadgets, label: "Science: Gadgets" },
	{ value: CategoryType.Anime, label: "Entertainment: Japanese Anime & Manga" },
	{ value: CategoryType.Cartoons, label: "Entertainment: Cartoon & Animations" },
  CategoryDefault
]

export function categoryName(category: CategoryType): string | null {
  let returnValue = null
  AllCategories.forEach((cat) => {
    if (cat.value == category) {
      returnValue = cat.label;
    }
  })
  return returnValue;
}

export type CategoryType = (typeof CategoryType)[keyof typeof CategoryType]
