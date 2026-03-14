export const PageType = {
  Landing: "landing",
  Questions: "questions",
  Results: "results",
}

export type PageType = (typeof PageType)[keyof typeof PageType]
