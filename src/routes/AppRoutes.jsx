import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "../pages/landing/Landing";
import Login from "../pages/login/Login";
import SignUp from "../pages/signup/SignUp";
import Dashboard from "../pages/dashboard/Dashboard";
import RouteSkeleton from "./skeletons/RouteSkeleton";
import RouteTransition from "./RouteTransition";

function AppRoutes({ home }) {
  return (
    <Suspense fallback={<RouteSkeleton />}>
      <Routes>
        <Route path="/" element={home ?? <Landing />} />
        <Route path="/inicio" element={<Landing />} />
        <Route
          path="/login"
          element={
            <RouteTransition>
              <Login />
            </RouteTransition>
          }
        />
        <Route
          path="/registro"
          element={
            <RouteTransition>
              <SignUp />
            </RouteTransition>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RouteTransition>
              <Dashboard />
            </RouteTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
