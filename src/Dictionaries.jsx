import { useState } from "react";
import { words as defaultWords } from "./data";

const parseDictionary = (text) => {
  return text
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const parts = line.split(/[-–—:|]/).map(p => p.trim());
      if (parts.length < 3) return null;

      return {
        en: parts[0],
        ru: parts[1],
        def: parts.slice(2).join(" ")
      };
    })
    .filter(Boolean);
};

export default function Dictionaries({ onSelect }) {
  const [text, setText] = useState("");
  const [parsed, setParsed] = useState([]);

  return (
    <div className="app">
      <div className="card">
        <h2>Dictionary</h2>

        <button onClick={() => onSelect(defaultWords)}>
          Use default dictionary
        </button>

        <hr />

        <textarea
          rows={8}
          placeholder="word — перевод — definition"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "100%", marginTop: 12 }}
        />

        <button
          style={{ marginTop: 12 }}
          onClick={() => setParsed(parseDictionary(text))}
        >
          Parse
        </button>

        {parsed.length > 0 && (
          <>
            <p>Parsed: {parsed.length} words</p>
            <button onClick={() => onSelect(parsed)}>
              Start training
            </button>
          </>
        )}
      </div>
    </div>
  );
}
