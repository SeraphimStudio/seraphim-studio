import React from "react";

export function DomainOwnership() {
  return (
    <aside
      aria-label="Domain Verification"
      className="w-full border-b border-[#1e2230] bg-[#0c0e17]/85 backdrop-blur-md py-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5 font-mono text-xs text-[#cbd5e1]">
          <span className="flex h-2 w-2 items-center justify-center bg-[#f55fff]" aria-hidden="true" />
          <span>
            <strong className="font-pixel text-xs font-semibold text-[#f4f4f5]">seraphimstudio.in</strong>
            {" — "}
            The official online home of Seraphim Studio.
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-[#94a3b8]">
          <span className="rounded border border-[#314ee2]/60 bg-[#314ee2]/15 text-[#38bdf8] px-2 py-0.5">
            PRIMARY DOMAIN
          </span>
          <span className="hidden sm:inline text-[#64748b]">DNS: CONFIGURED</span>
        </div>
      </div>
    </aside>
  );
}
