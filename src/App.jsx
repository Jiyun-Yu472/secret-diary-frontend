import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "./components/auth/RequireAuth.jsx";
import { ROUTES } from "./constants/routes.js";
import { AuthProvider } from "./context/AuthContext.jsx";
import { DiaryProvider } from "./context/DiaryContext.jsx";
import { MainPage } from "./pages/MainPage.jsx";
import { WritingPage } from "./pages/WritingPage.jsx";

function App() {
  return (
    <AuthProvider>
      <DiaryProvider>
        <BrowserRouter>
          <Routes>
            <Route path={ROUTES.main} element={<MainPage />} />
            <Route
              path={ROUTES.write}
              element={
                <RequireAuth>
                  <WritingPage />
                </RequireAuth>
              }
            />
            <Route path="*" element={<Navigate to={ROUTES.main} replace />} />
          </Routes>
        </BrowserRouter>
      </DiaryProvider>
    </AuthProvider>
  );
}

export default App;
