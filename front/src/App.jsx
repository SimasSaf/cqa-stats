// front/src/App.jsx
import { fetchSaveIssues } from "./api/fetchSaveIssues";
import { VisualConsole } from "./components/VisualConsole";

export default function App() {
  return (
    <>
      <button className="updateData" onClick={fetchSaveIssues}>
        Fetch & Save CSV
      </button>
      <VisualConsole />
    </>
  );
}
