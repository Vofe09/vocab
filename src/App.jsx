import { useState } from "react";
import Trainer from "./Trainer";
import Dictionaries from "./Dictionaries";
import "./App.css";

export default function App() {
  const [words, setWords] = useState(null);

  if (!words) {
    return <Dictionaries onSelect={setWords} />;
  }

  return <Trainer words={words} />;
}
