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
import { TEMPLATE_MODE, isEnabled } from "./config/templateConfig";

// Kiz-only views are left out of the template bundle entirely (TEMPLATE_MODE is a build-time constant).
const KizOnly = TEMPLATE_MODE
  ? null
  : { AgentMap, ApprovalsView, GoalsTimelineView, MemoryVault, PluginRadar };

function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Deep, slow colour behind the glass: accent, midnight indigo and a cool teal. */}
      <div className="wallpaper-orb -left-40 -top-40 h-[560px] w-[560px] animate-floaty bg-accent/40" />
      <div className="wallpaper-orb right-[-160px] top-[14%] h-[520px] w-[520px] animate-floaty-slow bg-[#3b3fd8]/45" />
      <div className="wallpaper-orb bottom-[-200px] left-[22%] h-[600px] w-[600px] animate-floaty bg-[#0f8f9a]/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(3,3,5,0.55)_75%)]" />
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
  const { view: picked } = useHub();
  // A view switched off in templateConfig falls back to the Command Center.
  const view = isEnabled(picked) ? picked : "command";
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
            {KizOnly && view === "memory" && <KizOnly.MemoryVault />}
            {KizOnly && view === "plugins" && <KizOnly.PluginRadar />}
            {KizOnly && view === "agents" && <KizOnly.AgentMap />}
            {KizOnly && view === "approvals" && <KizOnly.ApprovalsView />}
            {KizOnly && view === "goals" && <KizOnly.GoalsTimelineView />}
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
