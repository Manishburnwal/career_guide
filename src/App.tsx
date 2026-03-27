import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/contexts/AppContext";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
import Goals from "./pages/Goals";
import DSATracker from "./pages/DSATracker";
import WeaknessAnalyzer from "./pages/WeaknessAnalyzer";
import DailyPlan from "./pages/DailyPlan";
import Projects from "./pages/Projects";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import SkillGapScanner from "./pages/SkillGapScanner";
import ReadinessScore from "./pages/ReadinessScore";
import DSAPractice from "./pages/DSAPractice";
import DSAProblemList from "./pages/DSAProblemList";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/dsa-tracker" element={<DSATracker />} />
            <Route path="/dsa-problems" element={<DSAProblemList />} />
            <Route path="/dsa-practice" element={<DSAPractice />} />
            <Route path="/dsa-practice/:problemId" element={<DSAPractice />} />
            <Route path="/weakness-analyzer" element={<WeaknessAnalyzer />} />
            <Route path="/daily-plan" element={<DailyPlan />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="/skill-gap" element={<SkillGapScanner />} />
            <Route path="/readiness" element={<ReadinessScore />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;
