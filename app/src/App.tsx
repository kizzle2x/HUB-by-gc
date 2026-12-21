import { CheckCircle2 } from "lucide-react";
import { CommandBar } from "./components/CommandBar";
import { MobileNav, Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { HubProvider, useHub } from "./state/HubContext";
import { ApprovalsProvider } from "./state/ApprovalsContext";
import { AgentMap } from "./views/AgentMap";
import { ApprovalsView } from "./views/ApprovalsView";
import { Calendar } from "./views/Calendar";
import { Jobs } from "./views/Jobs";
import { CommandCenter } from "./views/CommandCenter";
import { GoalsTimelineView } from "./views/GoalsTimelineView";
import { MemoryVault } from "./views/MemoryVault";
import { PluginRadar } from "./views/PluginRadar";
import { Projects } from "./views/Projects";
import { TodoHub } from "./views/TodoHub";

function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 -top-32 h-[520px] w-[520px] animate-floaty rounded-full bg-white/[0.05] blur-[130px]" />
      <div className="absolute right-[-120px] top-[18%] h-[460px] w-[460px] animate-floaty-slow rounded-full bg-white/[0.035] blur-[130px]" />
      <div className="absolute bottom-[-160px] left-[28%] h-[520px] w-[520px] animate-floaty rounded-full bg-accent/[0.05] blur-[150px]" />
    </div>
  );
}

function Toast() {
  const { toast } = useHub();
  if (!toast) return null;
  return (
    <div className="glass-strong fixed right-4 top-4 z-[60] flex animate-rise items-center gap-2 px-4 py-2.5 text-sm">
      <CheckCircle2 size={16} className="text-emerald-300" />
      {toast}
    </div>
  );
}

function Shell() {
  const { view } = useHub();
  return (
    <div className="relative min-h-screen">
      <Ambient />
      <div className="relative z-10 flex min-h-screen">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 pb-52 pt-3 md:px-6 md:pb-32 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <TopBar />
            {view === "command" && <CommandCenter />}
            {view === "jobs" && <Jobs />}
            {view === "todo" && <TodoHub />}
            {view === "calendar" && <Calendar />}
            {view === "projects" && <Projects />}
            {view === "memory" && <MemoryVault />}
            {view === "plugins" && <PluginRadar />}
            {view === "agents" && <AgentMap />}
            {view === "approvals" && <ApprovalsView />}
            {view === "goals" && <GoalsTimelineView />}
          </div>
        </main>
      </div>
      <CommandBar />
      <MobileNav />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <HubProvider>
      <ApprovalsProvider>
        <Shell />
      </ApprovalsProvider>
    </HubProvider>
  );
}
