import React, { useState } from "react";
import Ladder from "./components/Ladder";
import Question from "./components/Question";
import { questions } from "./data/questions";

const getRandomQuestion = (questions) => {
  return questions[Math.floor(Math.random() * questions.length)];
};

export default function MilionerzyGame() {
  const initialQuestion = getRandomQuestion(questions);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(initialQuestion);
  const [level, setLevel] = useState(12);

  const handleAnswer = (selectedOption) => {
    setSelectedAnswer(selectedOption);
    if (currentQuestion.answer === selectedOption) {
      alert("Correct answer!");
      setLevel(level - 1);
      nextQuestion();
    } else {
      alert(`Wrong answer! The correct answer is ${currentQuestion.answer}`);
      setLevel(12); // reset level on wrong answer
      nextQuestion();
    }
  };

  const nextQuestion = () => {
    // wybierz losowe pytanie różne od bieżącego (jeśli to możliwe)
    if (questions.length <= 1) {
      return;
    }
    let next = getRandomQuestion(questions);
    // porównuj po id żeby uniknąć porównań referencyjnych
    while (next.id === currentQuestion.id && questions.level === level) {
      next = getRandomQuestion(questions);
    }
    setSelectedAnswer(null);
    setCurrentQuestion(next);
  };

  return (
    <div>
      <h1 className="text-center text-4xl">Welcome to Milionerzy Game!</h1>
      <Ladder aclevel={level} />
      <Question
        question={currentQuestion}
        options={currentQuestion.options}
        onAnswer={handleAnswer}
      />
      <div className="mt-4 text-center">
        <button
          onClick={nextQuestion}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Next question
        </button>
      </div>
    </div>
  );
}
