import { AdminEventListPage } from "./pages/admin/AdminEventListPage";
import EventListPage from "./pages/EventListPage";
import EventDetailPage from "./pages/EventDetailPage";
import AdminEventDetailPage from "./pages/admin/AdminEventDetailPage";
import AdminEventFormPage from "./pages/admin/AdminEventFormPage";
import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import NotFoundPage from "./pages/NotFoundPage";



export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/events" replace />} />

        <Route path="/events" element={<EventListPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />

        <Route path="/admin/events" element={<AdminEventListPage />} />
        <Route path="/admin/events/new" element={<AdminEventFormPage />} />
        <Route path="/admin/events/:id" element={<AdminEventDetailPage />} />
        <Route path="/admin/events/:id/edit" element={<AdminEventFormPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
