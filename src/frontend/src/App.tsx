import { Toaster } from "@/components/ui/sonner";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { createRootRoute, createRoute } from "@tanstack/react-router";
import Dashboard from "./pages/Dashboard";
import GuardView from "./pages/GuardView";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RequestForm from "./pages/RequestForm";

const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const requestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/request",
  component: RequestForm,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});

const guardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/guard",
  component: GuardView,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  requestRoute,
  dashboardRoute,
  guardRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </>
  );
}
