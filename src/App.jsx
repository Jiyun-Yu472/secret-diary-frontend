import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "./constants/routes.js";
import { DiaryProvider } from "./context/DiaryContext.jsx";
import { MainPage } from "./pages/MainPage.jsx";
import { WritingPage } from "./pages/WritingPage.jsx";

function App() {
  return (
    <DiaryProvider>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.main} element={<MainPage />} />
          <Route path={ROUTES.write} element={<WritingPage />} />
          <Route path="*" element={<Navigate to={ROUTES.main} replace />} />
        </Routes>
      </BrowserRouter>
    </DiaryProvider>
  );
}

export default App;
