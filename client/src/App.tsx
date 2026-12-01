import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router as WouterRouter, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Game from "./pages/Game";

// GitHub Pages serves this project from a repository subdirectory. Wouter
// needs that prefix removed before matching the application's `/` route.
const GITHUB_PAGES_BASE = "/Edupoly---Dados-y-datos";
const appBase =
  window.location.pathname === GITHUB_PAGES_BASE ||
  window.location.pathname.startsWith(`${GITHUB_PAGES_BASE}/`)
    ? GITHUB_PAGES_BASE
    : "";

function Router() {
  return (
    <WouterRouter base={appBase}>
      <Switch>
        <Route path={"/"} component={Game} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </WouterRouter>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
