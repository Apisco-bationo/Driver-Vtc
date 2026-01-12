import React from "react";

const logos = [{ name: "VTC", src: "/assets/logos/vtc.svg" }];

export default function Vestements() {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-foreground">Vestements officiels</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {logos.map((l) => (
          <div key={l.name} className="bg-card rounded-xl p-6 flex flex-col items-center justify-center border border-border shadow-card">
            <div className="w-40 h-40 bg-white rounded-md flex items-center justify-center shadow-sm">
              <img src={l.src} alt={l.name} className="max-w-[80%] max-h-[80%]" />
            </div>
            <p className="mt-3 text-sm font-medium text-foreground">Logo {l.name}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs bg-black text-white">Noir</span>
              <span className="px-3 py-1 rounded-full text-xs bg-white border border-border text-black">Blanc</span>
              <span className="px-3 py-1 rounded-full text-xs bg-gradient-to-r from-[#f3d97a] to-[#cfa900] text-black">Or</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
