import { useState } from "react";
import OpenScreen from "./components/OpenScreen";
import Questions from "./components/Question";

export default function App() {
  // show questions screen
  const [showQuestions, setShowQuestions] = useState(false);

  return (
    <div>
      {showQuestions ? (
        <Questions />
      ) : (
        <OpenScreen setShowQuestions={setShowQuestions} />
      )}
    </div>
  );
}
