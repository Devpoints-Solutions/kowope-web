import { Routes, Route } from "react-router-dom";
import { HomePage } from "../../pages/home-page";
import { PrivacyPolicy } from "../../pages/privacy-policy";
import { TermsAndConditions } from "../../pages/terms-and-conditions";
import { Contacts } from "../../pages/contacts";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      <Route path="/contacts" element={<Contacts />} />
    </Routes>
  );
}
