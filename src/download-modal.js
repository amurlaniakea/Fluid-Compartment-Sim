/* SPDX-License-Identifier: AGPL-3.0-or-later | Author: Pedro Sordo Martínez <amurlaniakea@gmail.com> */
export function initDownloadModal(){
  const old=document.querySelector("[id*=modal i],[class*=modal i]");
  if(old && old.textContent.includes("Fluid-Compartment-Sim")){
    const box=old.querySelector(".max-w-2xl,.max-w-xl,[class*=rounded]")||old;
    box.innerHTML=`<div style="padding:20px;font-family:monospace;max-width:520px;margin:auto;background:#0f172a;color:#f1f5f9;border:1px solid #334155;border-radius:12px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><strong>Fluid-Compartment-Sim</strong><button onclick="this.closest('[id*=modal i],[class*=modal i]').classList.add('hidden')" style="cursor:pointer;padding:2px 8px">✕</button></div><p style="font-size:13px;color:#94a3b8;margin-bottom:12px">ES: Código fuente y uso local · EN: Source code & local run · FR: Code source et exécution locale</p><pre style="background:#020617;padding:10px;border-radius:8px;font-size:12px;overflow-x:auto;margin-bottom:12px">git clone https://github.com/amurlaniakea/Fluid-Compartment-Sim.git
cd Fluid-Compartment-Sim
python3 -m http.server 8000</pre><div style="display:flex;gap:10px;flex-wrap:wrap;font-size:13px"><a href="https://github.com/amurlaniakea/Fluid-Compartment-Sim" target="_blank" rel="noopener" style="color:#38bdf8">GitHub</a><a href="index.html" download="Fluid-Compartment-Sim.html" style="color:#34d399">HTML</a><span style="color:#94a3b8">AGPL-3.0-or-later · Pedro Sordo Martínez</span></div></div>`;
  }
}
initDownloadModal();
