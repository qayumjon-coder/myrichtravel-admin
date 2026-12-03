import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getToken } from "./api/adminApi";
import { AdminLayout } from "./components/AdminLayout";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DestinationsPage } from "./pages/DestinationsPage";
import { ToursPage } from "./pages/ToursPage";
import { HotelsPage } from "./pages/HotelsPage";
import { TeamPage } from "./pages/TeamPage";
import { PartnersPage } from "./pages/PartnersPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { NewsPage } from "./pages/NewsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { BookingsPage, ContactsPage, VacanciesPage } from "./pages/SubmissionsPage";
import { SettingsPage } from "./pages/SettingsPage";

function ProtectedRoute({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="destinations" element={<DestinationsPage />} />
          <Route path="tours" element={<ToursPage />} />
          <Route path="hotels" element={<HotelsPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="partners" element={<PartnersPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="contacts" element={<ContactsPage />} />
          <Route path="vacancies" element={<VacanciesPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
