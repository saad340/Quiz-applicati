import { useState } from "react";
import Quiz from "./quiz/Quiz";
import Home from "./quiz/Home";
import Score from "./quiz/Score";
import { quizData } from "./quiz/quizData";


import './App.css'

function App() {
  const [screen, setScreen] = useState("home"); // home, quiz, score
  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);
    const startQuiz = () => {
    const shuffledQuestions = [...quizData].sort(() => Math.random() - 0.5);
    setQuestions(shuffledQuestions);
    setScore(0);
    setScreen("quiz");
  };

  const finishQuiz = () => {
    setScreen("score");
  };

  const restartQuiz = () => {
    setScreen("home");
  };


  return (
    <>
    {screen === "home" && <Home startQuiz={startQuiz} />}
      {screen === "quiz" && (
        <Quiz
          questions={questions}
          score={score}
          setScore={setScore}
          finishQuiz={finishQuiz}
        />
      )}
      {screen === "score" && (
        <Score score={score} total={questions.length} restartQuiz={restartQuiz} />
      )}
    </>
  )
}

export default App
