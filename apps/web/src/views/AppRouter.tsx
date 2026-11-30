import type React from "react";
import { lazy, Suspense } from "react";
import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router";
import { Loader } from "@/components/organisms/loader/Loader";
import { GramophoneContextProvider } from "@/context/gramophone/GramophoneContext";
import { NotificationContextProvider } from "@/context/notification/NotificationContext";
import { RequireAuth } from "@/context/user/RequireAuth";
import { NotFoundView } from "@/views/404/NotFoundView";
import { LoadingView } from "@/views/auth/loading/LoadingView";
import { PrivacyPolicyView } from "@/views/auth/privacy_policy/PrivacyPolicyView";
import { SignInView } from "@/views/auth/sign_in/SignInView";
import { HeroView } from "@/views/hero/HeroView";

// Signed-in parts of the app load on demand, so the landing page stays light.
const GramophoneView = lazy(() =>
  import("@/views/gramophone/GramophoneView").then((m) => ({
    default: m.GramophoneView,
  })),
);
const HomeView = lazy(() =>
  import("@/views/home/HomeView").then((m) => ({ default: m.HomeView })),
);
const InviteView = lazy(() =>
  import("@/views/invitation/InviteView").then((m) => ({
    default: m.InviteView,
  })),
);
const PokerView = lazy(() =>
  import("@/views/poker/PokerView").then((m) => ({ default: m.PokerView })),
);
const PokerWrapper = lazy(() =>
  import("@/views/poker/PokerWrapper").then((m) => ({
    default: m.PokerWrapper,
  })),
);
const RetroActiveView = lazy(() =>
  import("@/views/retro_active/RetroActiveView").then((m) => ({
    default: m.RetroActiveView,
  })),
);
const RetroWrapper = lazy(() =>
  import("@/views/retro_active/RetroWrapper").then((m) => ({
    default: m.RetroWrapper,
  })),
);
const RetroArchiveView = lazy(() =>
  import("@/views/retro_archive/RetroArchiveView").then((m) => ({
    default: m.RetroArchiveView,
  })),
);
const RetroCreateView = lazy(() =>
  import("@/views/retro_create/RetroCreateView").then((m) => ({
    default: m.RetroCreateView,
  })),
);
const RetroSummaryView = lazy(() =>
  import("@/views/retro_summary/RetroSummaryView").then((m) => ({
    default: m.RetroSummaryView,
  })),
);
const TeamBoardView = lazy(() =>
  import("@/views/team_board/TeamBoardView").then((m) => ({
    default: m.TeamBoardView,
  })),
);
const TeamBoardWrapper = lazy(() =>
  import("@/views/team_board/TeamBoardWrapper").then((m) => ({
    default: m.TeamBoardWrapper,
  })),
);
const TeamBoardEditView = lazy(() =>
  import("@/views/team_board_edit/TeamBoardEditView").then((m) => ({
    default: m.TeamBoardEditView,
  })),
);
const TeamCreateView = lazy(() =>
  import("@/views/team_create/TeamCreateView").then((m) => ({
    default: m.TeamCreateView,
  })),
);
const TeamEditView = lazy(() =>
  import("@/views/team_edit/TeamEditView").then((m) => ({
    default: m.TeamEditView,
  })),
);

/** Guests get the landing page right away instead of a loader. */
const hasStoredSession = () => {
  try {
    return Boolean(localStorage.getItem("Bearer"));
  } catch {
    return false;
  }
};

export const AppRouter: React.FC = () => {
  return (
    <Router>
      <NotificationContextProvider>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/hero" element={<Navigate to={"/"} replace />} />
            {/* "O aplikacji" from the menu: the landing page for signed-in users */}
            <Route path="/about" element={<HeroView />} />

            <Route path="/signin" element={<SignInView />} />
            <Route path="/loading" element={<LoadingView />} />
            <Route path="/privacy" element={<PrivacyPolicyView />} />

            <Route
              path="/"
              element={
                <RequireAuth
                  fallback={<HeroView />}
                  showFallbackWhileLoading={!hasStoredSession()}
                >
                  <HomeView />
                </RequireAuth>
              }
            />

            <Route
              path="/team/create"
              element={
                <RequireAuth>
                  <TeamCreateView />
                </RequireAuth>
              }
            />
            <Route
              path="/team/:teamId/edit"
              element={
                <RequireAuth>
                  <TeamEditView />
                </RequireAuth>
              }
            />

            <Route
              path="/team/:teamId/archive"
              element={
                <RequireAuth>
                  <RetroArchiveView />
                </RequireAuth>
              }
            />
            <Route
              path="/:teamId/poker"
              element={
                <RequireAuth>
                  <PokerWrapper>
                    <PokerView />
                  </PokerWrapper>
                </RequireAuth>
              }
            />
            <Route
              path="/team/:teamId/board"
              element={
                <RequireAuth>
                  <TeamBoardWrapper>
                    <TeamBoardView />
                  </TeamBoardWrapper>
                </RequireAuth>
              }
            />
            <Route
              path="/team/:teamId/board/edit"
              element={
                <RequireAuth>
                  <TeamBoardEditView />
                </RequireAuth>
              }
            />
            <Route
              path="/invitation/:inviteKey"
              element={
                <RequireAuth>
                  <InviteView />
                </RequireAuth>
              }
            />

            <Route
              path="/retro/create"
              element={
                <RequireAuth>
                  <RetroCreateView />
                </RequireAuth>
              }
            />
            <Route
              path="/retro/:retroId/*"
              element={
                <RequireAuth>
                  <RetroWrapper>
                    <RetroActiveView />
                  </RetroWrapper>
                </RequireAuth>
              }
            />

            <Route
              path="/retro/:retroId/summary"
              element={
                <RequireAuth>
                  <RetroSummaryView />
                </RequireAuth>
              }
            />

            <Route
              path="/gramophone"
              element={
                <GramophoneContextProvider>
                  <GramophoneView />
                </GramophoneContextProvider>
              }
            />

            <Route path="*" element={<NotFoundView />} />
            <Route path="/404" element={<NotFoundView />} />
          </Routes>
        </Suspense>
      </NotificationContextProvider>
    </Router>
  );
};
