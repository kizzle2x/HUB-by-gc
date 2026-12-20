import { Ambient, MobileNav, Sidebar, Toast, TopBar } from "./components/Shell";
import { StoreProvider, useStore } from "./state/Store";
import { FollowUps } from "./views/FollowUps";
import { Invoices } from "./views/Invoices";
import { Jobs } from "./views/Jobs";
import { Leads } from "./views/Leads";
import { Quotes } from "./views/Quotes";

function Shell() {
  const { view } = useStore();
  return (
    <div className="relative min-h-screen">
      <Ambient />
      <div className="relative z-10 flex min-h-screen">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 pb-32 pt-3 md:px-6 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <TopBar />
            {view === "leads" && <Leads />}
            {view === "quotes" && <Quotes />}
            {view === "jobs" && <Jobs />}
            {view === "invoices" && <Invoices />}
            {view === "followups" && <FollowUps />}
          </div>
        </main>
      </div>
      <MobileNav />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
