import { useState } from "react";

function Home({ addToHistory }) {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");

  const checkEmail = () => {
    let isSpam =
      email.toLowerCase().includes("win") ||
      email.toLowerCase().includes("click");
    let res = isSpam ? "spam" : "notspam";
    setResult(res);

    // Add to shared history
    addToHistory(email, res);
  };

  return (
    <div className="card">
      <textarea
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email text here..."
      ></textarea>
      <div className="btn-group">
        <button className="check-btn" onClick={checkEmail}>
          Check
        </button>
        <button className="clear-btn" onClick={() => setEmail("")}>
          Clear
        </button>
      </div>
      {result && <div className={`result ${result}`}>{result}</div>}
    </div>
  );
}

export default Home;
