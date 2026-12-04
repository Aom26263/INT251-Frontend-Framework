import { createBrowserRouter, redirect } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import EventListPage from "./pages/EventListPage";
import EventDetailPage from "./pages/EventDetailPage";
import { AdminEventListPage } from "./pages/admin/AdminEventListPage";
import AdminEventFormPage from "./pages/admin/AdminEventFormPage";
import AdminEventDetailPage from "./pages/admin/AdminEventDetailPage";
import LoadingScreen from "./components/LoadingScreen";
import { eventFormLoader, eventLoader, eventsLoader } from "./loaders/eventLoaders";
import ErrorPage from "./pages/ErrorPage";
import {
  createEventAction,
  deleteEventAction,
  updateEventAction,
} from "./actions/eventActions";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <LoadingScreen />,
    children: [
      { index: true, loader: () => redirect("/events") },
      {
        path: "events",
        element: <EventListPage />,
        loader: eventsLoader,
      },
      {
        path: "events/:id",
        element: <EventDetailPage />,
        loader: eventLoader,
      },
      {
        path: "admin/events",
        element: <AdminEventListPage />,
        loader: eventsLoader,
      },
      {
        path: "admin/events/new",
        element: <AdminEventFormPage />,
        loader: eventFormLoader,
        action: createEventAction,
      },
      {
        path: "admin/events/:id",
        element: <AdminEventDetailPage />,
        loader: eventLoader,
      },
      {
        path: "admin/events/:id/edit",
        element: <AdminEventFormPage />,
        loader: eventFormLoader,
        action: updateEventAction,
      },
      {
        path: "admin/events/:id/delete",
        action: deleteEventAction,
      },
    ],
  },
]);
