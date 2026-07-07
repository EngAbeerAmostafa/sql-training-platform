import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import ResultTable from "./ResultTable";

import {
  initDatabase,
  executeQuery,
} from "../services/database";

export default function SqlEditor() {
  const [query, setQuery] = useState(
    "SELECT * FROM Students;"
  );

  const [result, setResult] = useState([]);

  useEffect(() => {
    initDatabase();
  }, []);

  const runQuery = async () => {
    try {
      const data = await executeQuery(query);
      setResult(data);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>SQL Editor</h2>

      <Editor
        height="300px"
        defaultLanguage="sql"
        value={query}
        onChange={(value) => setQuery(value)}
      />

      <br />

      <button onClick={runQuery}>
        Run SQL
      </button>

      <ResultTable result={result} />
    </div>
  );
}