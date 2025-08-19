function FeedbackApp() {
  const [good, setGood] = React.useState(0);
  const [average, setAverage] = React.useState(0);
  const [bad, setBad] = React.useState(0);

  return (
    <div className="app-container">
      <h1>Feedback App</h1>
      <div>
        <button className="good" onClick={() => setGood(good + 1)}>Good</button>
        <button className="average" onClick={() => setAverage(average + 1)}>Average</button>
        <button className="bad" onClick={() => setBad(bad + 1)}>Bad</button>
      </div>

      <div className="results">
        <span>Good: {good}</span>
        <span>Average: {average}</span>
        <span>Bad: {bad}</span>
      </div>
    </div>
  );
}

// Render App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<FeedbackApp />);
