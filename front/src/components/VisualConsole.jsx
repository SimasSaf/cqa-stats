import { useEffect, useState } from "react";
import { subscribeToVisualConsole } from "./visualConsoleBus";
import "./VisualConsole.scss";

export function VisualConsole() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToVisualConsole((entry) =>
      setLogs((prev) => [...prev, entry])
    );
    return unsubscribe;
  }, []);

  return (
    <div className="visual-console">
      {logs.map((log, i) => (
        <div
          key={i}
          className={`visual-console__line visual-console__line--${log.type}`}
        >
          {log.msg}
        </div>
      ))}
    </div>
  );
}
