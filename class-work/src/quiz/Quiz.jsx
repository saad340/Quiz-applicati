import { useState } from "react";

function Quiz({ questions, score, setScore, finishQuiz }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [shuffledOptions, setShuffledOptions] = useState(
    shuffleOptions(questions[0])
  );

  function shuffleOptions(question) {
    const options = [question.correct_answer, ...question.options];
    return options.sort(() => Math.random() - 0.5);
  }

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[current].correct_answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      const nextIndex = current + 1;
      setCurrent(nextIndex);
      setSelected(null);
      setShuffledOptions(shuffleOptions(questions[nextIndex]));
    } else {
      finishQuiz();
    }
  };

  return (
    <div style={styles.container}>
      <h2>Question {current + 1} / {questions.length}</h2>
      <p style={styles.question}>{questions[current].question}</p>

      <div>
        {shuffledOptions.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
            disabled={selected !== null}
            style={{
              ...styles.option,
              background:
                selected === null
                  ? ""
                  : option === questions[current].correct_answer
                  ? "lightgreen"
                  : option === selected
                  ? "salmon"
                  : ""
            }}
          >
            {option}
          </button>
        ))}
      </div>

      {selected && (
        <button style={styles.nextButton} onClick={nextQuestion}>
          Next Question
        </button>
      )}
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "50px" },
  question: { fontSize: "20px", marginBottom: "20px" },
  option: {
    display: "block",
    margin: "10px auto",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    width: "300px",
  },
  nextButton: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Quiz;
