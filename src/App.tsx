import React from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import HomePage from "./pages/HomePage";
import IntegrantesPage from "./pages/IntegrantesPage";
import FaqPage from "./pages/FaqPage";
import DemoBotPage from "./pages/DemoBotPage";
import ContatoPage from "./pages/ContatoPage";
import AuthPage from "./pages/AuthPage";
import RegisterPage from "./pages/RegisterPage";


import Header from "./components/Header";
import Footer from "./components/Footer";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-blue-100">
      <Header />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter> 
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/integrantes" element={<IntegrantesPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/demobot" element={<DemoBotPage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

      
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </BrowserRouter>
  );
}
