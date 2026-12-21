import { CONFIG, TEMPLATE_MODE } from "../config/templateConfig";
import { useState } from "react";
import type { FormEvent } from "react";
import { ExternalLink, FolderGit2, GitBranch, HardDrive, Plus, Trash2 } from "lucide-react";
import { Glass, Modal, PageHeader, cx } from "../components/ui";
import { PROJECT_STATUS_STYLE } from "../lib/styles";
import { useHub } from "../state/HubContext";
import type { ProjectStatus } from "../types";

const STATUSES: ProjectStatus[] = ["Active", "Prototype", "Trying", "Paused", "Done"];

function AddProject({ onClose }: { onClose: () => void }) {
  const { addProject, notify } = useHub();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("Active");
  const [stack, setStack] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [localPath, setLocalPath] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProject({
      name: name.trim(),
      description: description.trim(),
      status,
      stack: stack.split(",").map((s) => s.trim()).filter(Boolean),
      repoUrl: repoUrl.trim() || undefined,
      localPath: localPath.trim() || undefined,
    });
    notify("Project added");
    onClose();
  };

  return (
    <Modal title="Add project" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="label" htmlFor="pj-name">Name</label>
          <input id="pj-name" className="input" autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Micro-SaaS idea" />
        </div>
        <div>
          <label className="label" htmlFor="pj-desc">What is it?</label>
          <textarea id="pj-desc" className="input min-h-[70px]" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="pj-status">Status</label>
            <select id="pj-status" className="input" value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="pj-stack">Stack (comma separated)</label>
            <input id="pj-stack" className="input" value={stack} onChange={(e) => setStack(e.target.value)} placeholder="React, Supabase" />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="pj-repo">Repo or live link</label>
          <input id="pj-repo" className="input" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} placeholder="https://github.com/..." />
        </div>
        <div>
          <label className="label" htmlFor="pj-path">Local path on the PC</label>
          <input id="pj-path" className="input" value={localPath} onChange={(e) => setLocalPath(e.target.value)} placeholder="C:\Projects\my-project" />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={!name.trim()}>Add project</button>
        </div>
      </form>
    </Modal>
  );
}

export function Projects() {
  const { projects, deleteProject, tasks, setView, setWorkspaceFilter, setStageFilter } = useHub();
  const [adding, setAdding] = useState(false);
  const openProjectTasks = tasks.filter((t) => t.workspace === "Projects" && t.stage !== "Done").length;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Projects Launcher"
        subtitle={"Everything " + (TEMPLATE_MODE ? "you are" : CONFIG.ownerName + " is") + " building, one click from the repo, branch or folder."}
        right={
          <button className="btn btn-primary !px-4 !py-2" onClick={() => setAdding(true)}>
            <Plus size={14} /> Add Project
          </button>
        }
      />
      <button
        className="pill"
        onClick={() => {
          setWorkspaceFilter("Projects");
          setStageFilter("All");
          setView("todo");
        }}
      >
        {openProjectTasks} open tasks in the Projects workspace - open them
      </button>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Glass key={p.id} hover className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-accent/30 bg-accent/15 text-accent">
                  <FolderGit2 size={18} />
                </div>
                <div className="text-lg font-semibold leading-tight">{p.name}</div>
              </div>
              <span className={cx("pill !py-0.5 text-[11px]", PROJECT_STATUS_STYLE[p.status])}>{p.status}</span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((s) => <span key={s} className="pill !py-0.5 text-[10px]">{s}</span>)}
            </div>
            <div className="mt-3 space-y-1 text-xs text-white/55">
              {p.branch && <div className="flex items-center gap-1.5"><GitBranch size={12} /> {p.branch}</div>}
              {p.localPath && <div className="flex items-center gap-1.5"><HardDrive size={12} /> {p.localPath}</div>}
            </div>
            <div className="mt-4 flex items-center gap-2">
              {p.repoUrl && (
                <a className="btn btn-primary" href={p.repoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={12} /> Open repo
                </a>
              )}
              {p.liveUrl && (
                <a className="btn" href={p.liveUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={12} /> Live app
                </a>
              )}
              <button className="btn btn-danger ml-auto !px-2.5" onClick={() => deleteProject(p.id)} aria-label={"Delete " + p.name}>
                <Trash2 size={12} />
              </button>
            </div>
          </Glass>
        ))}
      </div>
      {adding && <AddProject onClose={() => setAdding(false)} />}
    </div>
  );
}
