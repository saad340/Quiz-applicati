function Score({ score, total, restartQuiz }) {
  const getMessage = () => {
    const percentage = (score / total) * 100;
    if (percentage === 100) return "Perfect! Outstanding!";
    if (percentage >= 70) return "Great Job!";
    if (percentage >= 40) return "Nice Try!";
    return "Keep Practicing!";
  };

  return (
    <div style={styles.container}>
      <h2>Quiz Completed!</h2>
      <p style={styles.score}>
        Your Score: {score} / {total}
      </p>
      <p>{getMessage()}</p>
      <button style={styles.button} onClick={restartQuiz}>
        Play Again
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
  score: {
    fontSize: "22px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Score;
