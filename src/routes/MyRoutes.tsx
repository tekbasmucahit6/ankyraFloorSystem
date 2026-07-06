import { Routes, Route, BrowserRouter } from "react-router-dom";
import TakeLabelSystemScreen from "../pages/TakeLabelSystemScreen";
import ProcessLabelsScreen from "../pages/ProcessLabelsScreen";

export default function MyRoutes() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
          <Route path="/take-label" element={<TakeLabelSystemScreen />} />
          <Route element={<ProcessLabelsScreen />} path="/process-labels" />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
