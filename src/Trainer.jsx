import { useState } from "react";

const modes = [
  { id: "EN_RU", label: "EN → RU" },
  { id: "EN_DEF", label: "EN → Definition" },
  { id: "RU_DEF", label: "RU → Definition" }
];

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default function Trainer({ words }) {
  const [word, setWord] = useState(random(words));
  const [mode, setMode] = useState(random(modes));
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);

  const getQuestion = () => {
    if (mode.id === "RU_DEF") return word.ru;
    return word.en;
  };

  const getCorrectAnswer = () => {
    if (mode.id === "EN_RU") return word.ru;
    return word.def;
  };

  const checkAnswer = () => {
    const user = answer.trim().toLowerCase();
    const correct = getCorrectAnswer().trim().toLowerCase();
    setResult(user === correct);
  };

  const nextQuestion = () => {
    setWord(random(words));
    setMode(random(modes));
    setAnswer("");
    setResult(null);
  };

  return (
    <div className="app">
      <div className="card">
        <div className="mode">{mode.label}</div>
        <div className="question">{getQuestion()}</div>

        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer"
          autoFocus
        />

        <div className="buttons">
          <button className="check" onClick={checkAnswer}>Check</button>
          <button className="next" onClick={nextQuestion}>Next</button>
        </div>

        {result !== null && (
          <div className={`result ${result ? "correct" : "wrong"}`}>
            {result ? "Correct" : `Wrong. ${getCorrectAnswer()}`}
          </div>
        )}
      </div>
    </div>
  );
}
