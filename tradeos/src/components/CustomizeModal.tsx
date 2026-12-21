import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { ACCENTS, TRADE_ICON } from "../lib/brand";
import { useStore } from "../state/Store";
import { TRADES } from "../types";
import type { TradeType } from "../types";
import { Modal, Toggle, cx } from "./ui";

/** Edits apply LIVE: every keystroke / click re-brands the whole dashboard behind the modal. */
export function CustomizeModal({ onClose }: { onClose: () => void }) {
  const { brand, setBrand, reseedForTrade, exportJSON, resetDemo, notify } = useStore();
  const [swap, setSwap] = useState(true);

  const pickTrade = (t: TradeType) => {
    setBrand({ trade: t });
    if (swap) {
      reseedForTrade(t);
      notify("Demo data swapped to " + t);
    }
  };

  return (
    <Modal title="Customize Brand" onClose={onClose}>
      <p className="mb-4 text-sm text-white/55">Type a prospect's details - the whole dashboard re-brands live behind this panel.</p>
      <div className="space-y-4">
        <div>
          <label className="label" htmlFor="brand-company">Company name</label>
          <input id="brand-company" className="input" value={brand.company} onChange={(e) => setBrand({ company: e.target.value })} placeholder="Apex Roofing London" />
        </div>
        <div>
          <label className="label" htmlFor="brand-owner">Owner name</label>
          <input id="brand-owner" className="input" value={brand.owner} onChange={(e) => setBrand({ owner: e.target.value })} placeholder="Jack Turner" />
        </div>
        <div>
          <div className="label">Trade type</div>
          <div className="flex flex-wrap gap-2">
            {TRADES.map((t) => {
              const Icon = TRADE_ICON[t];
              return (
                <button key={t} className={cx("pill", brand.trade === t && "pill-active")} onClick={() => pickTrade(t)} aria-pressed={brand.trade === t}>
                  <Icon size={13} /> {t}
                </button>
              );
            })}
          </div>
          <label className="mt-2 flex items-center gap-2.5 text-xs text-white/55">
            <Toggle on={swap} onChange={setSwap} label="Swap demo data to match trade" /> Swap demo jobs to match the trade (resets edited data)
          </label>
        </div>
        <div>
          <div className="label">Accent colour</div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                onClick={() => setBrand({ accent: a.id })}
                aria-pressed={brand.accent === a.id}
                className={cx(
                  "flex items-center gap-2 rounded-2xl border px-3 py-2 text-left text-xs font-medium transition",
                  brand.accent === a.id ? "border-white/40 bg-white/[0.12] text-white" : "border-white/[0.08] bg-white/[0.04] text-white/65 hover:bg-white/[0.09]",
                )}
              >
                <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: a.color, boxShadow: "0 0 10px " + a.color }} />
                {a.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
          <div className="flex gap-2">
            <button className="btn" onClick={exportJSON}><Download size={13} /> Export JSON</button>
            <button className="btn btn-danger" onClick={() => { resetDemo(); onClose(); }}><RotateCcw size={13} /> Reset Demo</button>
          </div>
          <button className="btn btn-primary !px-5 !py-2" onClick={onClose}>Done</button>
        </div>
      </div>
    </Modal>
  );
}
