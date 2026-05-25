import {
  Outlet,
  RouterProvider,
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import CookieConsent from "./components/CookieConsent";
import InstallPrompt from "./components/InstallPrompt";
import MobileBottomTabs from "./components/MobileBottomTabs";
import Navbar from "./components/Navbar";
import SplashScreen from "./components/SplashScreen";
import CorporatePage from "./pages/CorporatePage";
import FarmmartPage from "./pages/FarmmartPage";
import FoodHubPage from "./pages/FoodHubPage";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import PureAndRawPage from "./pages/PureAndRawPage";
import ResortPage from "./pages/ResortPage";
import ScoopsPage from "./pages/ScoopsPage";

// Root layout — renders shell with Navbar, page content via <Outlet />, and footer-level chrome
function RootLayout() {
  return (
    <div className="min-h-screen bg-[#FDFAF4] font-sans">
      <Navbar />
      <Outlet />
      <MobileBottomTabs />
      <CookieConsent />
      <InstallPrompt />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

// Page routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const scoopsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/scoops",
  component: ScoopsPage,
});

const resortRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/resort",
  component: ResortPage,
});

const farmmartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/farmmart",
  component: FarmmartPage,
});

const foodhubRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/foodhub",
  component: FoodHubPage,
});

const pureAndRawRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pureandraw",
  component: PureAndRawPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: CorporatePage,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: NotFound,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  scoopsRoute,
  resortRoute,
  farmmartRoute,
  foodhubRoute,
  pureAndRawRoute,
  aboutRoute,
  notFoundRoute,
]);

const router = createRouter({
  routeTree,
  history: createHashHistory(),
});

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem("dg-splash-shown");
  });

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(console.error);
    }
  }, []);

  const handleSplashComplete = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("dg-splash-shown", "1");
    }
    setShowSplash(false);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <RouterProvider router={router} />
    </>
  );
}
