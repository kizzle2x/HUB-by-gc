import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Command, CornerDownLeft, Plus } from "lucide-react";
import { useHub } from "../state/HubContext";
import { NAV } from "./Sidebar";

export function CommandBar() {
  const { setView, addTask, addJob, notify, workspaceFilter } = useHub();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const trimmed = text.trim();
  const q = trimmed.toLowerCase();
  const isAdd = /^add(\s|$)/i.test(trimmed);
  const addTitle = isAdd ? trimmed.slice(3).trim() : "";
  // "job Sarah sofa from marketplace" -> enquiry for Sarah with the rest as notes
  const isJob = /^job\s+\S/i.test(trimmed);
  const jobWords = isJob ? trimmed.slice(3).trim().split(/\s+/) : [];
  const jobCustomer = jobWords[0] ?? "";
  const jobNotes = jobWords.slice(1).join(" ");
  const matches = isAdd || isJob
    ? []
    : NAV.filter((n) => !q || n.label.toLowerCase().includes(q) || n.aliases.some((a) => a.includes(q)));

  const close = () => {
    setText("");
    setOpen(false);
    inputRef.current?.blur();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (isJob) {
      addJob({ customer: jobCustomer, notes: jobNotes, stage: "Enquiry" });
      notify("Enquiry logged: " + jobCustomer);
      setView("jobs");
      close();
    } else if (isAdd) {
      if (!addTitle) {
        notify("Type a task after add, e.g. add call the bank");
        return;
      }
      addTask({ title: addTitle, workspace: workspaceFilter === "All" ? "Life" : workspaceFilter, stage: "Backlog" });
      notify("Task added: " + addTitle);
      close();
    } else if (matches.length > 0) {
      setView(matches[0].id);
      close();
    } else if (trimmed) {
      notify("No view matches that. Try add <task> or a view name.");
    }
  };

  return (
    <div className="fixed bottom-24 left-1/2 z-40 w-[min(92vw,640px)] -translate-x-1/2 md:bottom-6">
      {open && (
        <div className="glass-strong mb-2 animate-rise p-2">
          {isJob ? (
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80">
              <Plus size={15} className="text-accent" />
              <span>Log enquiry: <b className="text-white">{jobCustomer}</b>{jobNotes && <span className="text-white/55"> · {jobNotes}</span>}</span>
              <CornerDownLeft size={14} className="ml-auto text-white/40" />
            </div>
          ) : isAdd ? (
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80">
              <Plus size={15} className="text-emerald-300" />
              {addTitle ? <span>Add task: <b className="text-white">{addTitle}</b></span> : <span>Type the task after add</span>}
              <CornerDownLeft size={14} className="ml-auto text-white/40" />
            </div>
          ) : (
            matches.map((n, i) => {
              const Icon = n.icon;
              return (
                <button
                  key={n.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setView(n.id);
                    close();
                  }}
                  className={"flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-white/10 " + (i === 0 ? "bg-white/[0.07]" : "")}
                >
                  <Icon size={16} className="text-accent" />
                  {n.label}
                  {i === 0 && <CornerDownLeft size={13} className="ml-auto text-white/40" />}
                </button>
              );
            })
          )}
          {!isAdd && !isJob && matches.length === 0 && <div className="px-3 py-2 text-sm text-white/50">No matching view. Try: add buy milk</div>}
        </div>
      )}
      <form onSubmit={submit} className="glass-strong flex items-center gap-3 !rounded-full px-5 py-2.5">
        <Command size={16} className="shrink-0 text-accent" />
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          placeholder="job <name>, add <task> or jump to a view...   (Ctrl/Cmd + K)"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-white/40 outline-none"
          aria-label="Command bar"
        />
        <kbd className="hidden rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] text-white/60 sm:block">Ctrl K</kbd>
      </form>
    </div>
  );
}
