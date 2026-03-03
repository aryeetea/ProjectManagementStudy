import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./components/LandingPage";
import { FlashcardsPage } from "./components/FlashcardsPage";
import { QuizPage } from "./components/QuizPage";
import { DashboardPage } from "./components/DashboardPage";
import { MatchingPage } from "./components/MatchingPage";
import { ShortAnswerPage } from "./components/ShortAnswerPage";
import { OpenEndedPage } from "./components/OpenEndedPage";
import { Leaderboard } from "./components/Leaderboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "flashcards", Component: FlashcardsPage },
      { path: "quiz", Component: QuizPage },
      { path: "matching", Component: MatchingPage },
      { path: "short-answer", Component: ShortAnswerPage },
      { path: "open-ended", Component: OpenEndedPage },
      { path: "dashboard", Component: DashboardPage },
      { path: "leaderboard", Component: Leaderboard },
    ],
  },
]);
