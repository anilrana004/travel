import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import AdminLayout from "./components/AdminLayout";
import Layout from "./components/Layout";

// Lazy page imports
const HomePage = lazy(() => import("./pages/HomePage"));
const TreksPage = lazy(() => import("./pages/TreksPage"));
const TrekDetailPage = lazy(() => import("./pages/TrekDetailPage"));
const YatrasPage = lazy(() => import("./pages/YatrasPage"));
const YatraDetailPage = lazy(() => import("./pages/YatraDetailPage"));
const DestinationsPage = lazy(() => import("./pages/DestinationsPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const CorporatePage = lazy(() => import("./pages/CorporatePage"));
const PackagesPage = lazy(() => import("./pages/PackagesPage"));
const UpcomingBatchesPage = lazy(() => import("./pages/UpcomingBatchesPage"));
const AdminPage = lazy(() => import("./pages/admin/AdminPage"));
const AdminTreksPage = lazy(() => import("./pages/admin/AdminTreksPage"));
const AdminBookingsPage = lazy(() => import("./pages/admin/AdminBookingsPage"));
const AdminQueriesPage = lazy(() => import("./pages/admin/AdminQueriesPage"));
const AdminBlogsPage = lazy(() => import("./pages/admin/AdminBlogsPage"));
const AdminUsersPage = lazy(() => import("./pages/admin/AdminUsersPage"));
const AdminPromosPage = lazy(() => import("./pages/admin/AdminPromosPage"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-12 h-12 border-4 border-[#E87722] border-t-transparent rounded-full animate-spin" />
  </div>
);

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

// Layout route (wraps all main pages)
const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

// Admin layout route
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminLayout,
});

// Main page routes
const indexRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const treksRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/treks",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TreksPage />
    </Suspense>
  ),
});

const trekDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/treks/$slug",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TrekDetailPage />
    </Suspense>
  ),
});

const yatrasRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/yatras",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <YatrasPage />
    </Suspense>
  ),
});

const yatraDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/yatras/$slug",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <YatraDetailPage />
    </Suspense>
  ),
});

const destinationsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/destinations",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DestinationsPage />
    </Suspense>
  ),
});

const blogRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/blog",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BlogPage />
    </Suspense>
  ),
});

const blogDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/blog/$slug",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BlogDetailPage />
    </Suspense>
  ),
});

const galleryRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/gallery",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <GalleryPage />
    </Suspense>
  ),
});

const bookRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/book",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BookingPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const contactRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/contact",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ContactPage />
    </Suspense>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/about",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AboutPage />
    </Suspense>
  ),
});

const corporateRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/corporate",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CorporatePage />
    </Suspense>
  ),
});

const packagesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/packages",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <PackagesPage />
    </Suspense>
  ),
});

const upcomingBatchesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/upcoming-batches",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <UpcomingBatchesPage />
    </Suspense>
  ),
});

// Admin routes
const adminIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPage />
    </Suspense>
  ),
});

const adminTreksRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/treks",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminTreksPage />
    </Suspense>
  ),
});

const adminBookingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/bookings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminBookingsPage />
    </Suspense>
  ),
});

const adminQueriesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/queries",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminQueriesPage />
    </Suspense>
  ),
});

const adminBlogsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/blogs",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminBlogsPage />
    </Suspense>
  ),
});

const adminUsersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/users",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminUsersPage />
    </Suspense>
  ),
});

const adminPromosRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/promos",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPromosPage />
    </Suspense>
  ),
});

// Build route tree
const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    indexRoute,
    treksRoute,
    trekDetailRoute,
    yatrasRoute,
    yatraDetailRoute,
    destinationsRoute,
    blogRoute,
    blogDetailRoute,
    galleryRoute,
    bookRoute,
    dashboardRoute,
    contactRoute,
    aboutRoute,
    corporateRoute,
    packagesRoute,
    upcomingBatchesRoute,
  ]),
  adminLayoutRoute.addChildren([
    adminIndexRoute,
    adminTreksRoute,
    adminBookingsRoute,
    adminQueriesRoute,
    adminBlogsRoute,
    adminUsersRoute,
    adminPromosRoute,
  ]),
]);

export const router = createRouter({
  routeTree,
  // Disable automatic scroll restoration so the browser does not jump to the
  // top when React state updates (e.g. the hero banner carousel) trigger a
  // re-render. Scroll position is preserved naturally while the user scrolls.
  scrollRestoration: false,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
