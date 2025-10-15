function Home({ startQuiz }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Quiz Game</h1>
      <button style={styles.button} onClick={startQuiz}>
        Start Quiz
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "18px",
    cursor: "pointer",
  },
};

export default Home;
