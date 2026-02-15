import { useState } from "react";
import { checkEmail } from "./emailService";

function SpamDetection() {
  const [emailText, setEmailText] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = async () => {
    try {
      const data = await checkEmail(emailText);
      setResult(data.prediction);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      <textarea
        value={emailText}
        onChange={(e) => setEmailText(e.target.value)}
      />
      <button onClick={handleCheck}>Check Email</button>

      {result && <p>Result: {result}</p>}
    </div>
  );
}

export default SpamDetection;
