import { Routes, Route, BrowserRouter } from "react-router-dom";
import TakeLabelSystemScreen from "../pages/TakeLabelSystemScreen";
import ProcessLabelsScreen from "../pages/ProcessLabelsScreen";
import MainPage from "../pages/mainPage/MainPage";

export default function MyRoutes() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route element={<ProcessLabelsScreen />} path="/process-labels" />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
