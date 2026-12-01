import React from "react";
import Image from "next/image";
import { Project } from "@/lib/v4/constants";

function AndroidPreview() {
  const channels = [
    { name: "BBC News", meta: "GB · News", color: "bg-red-500/80" },
    { name: "Arirang TV", meta: "KR · Culture", color: "bg-sky-500/80" },
    { name: "France 24", meta: "FR · News", color: "bg-amber-500/80" },
    { name: "NHK World", meta: "JP · News", color: "bg-emerald-500/80" },
  ];

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#07100c] p-5">
      <div className="flex h-full w-full max-w-[220px] flex-col rounded-[22px] border border-emerald-400/20 bg-[#0b1511] p-3 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[8px] tracking-[0.2em] text-emerald-400/70">NEONTV</span>
          <span className="flex items-center gap-1 font-mono text-[8px] text-emerald-400/70">
            <span className="h-1 w-1 rounded-full bg-emerald-400" /> LIVE
          </span>
        </div>
        <div className="mb-2 rounded-lg border border-emerald-400/10 bg-emerald-400/5 px-2 py-1.5 font-mono text-[8px] text-emerald-200/85">
          Search channels…
        </div>
        <div className="flex flex-col gap-1.5">
          {channels.map((channel) => (
            <div key={channel.name} className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-2 py-1.5">
              <span className={`h-5 w-5 shrink-0 rounded-md ${channel.color}`} />
              <span className="min-w-0">
                <span className="block truncate text-[9px] font-medium text-white/80">{channel.name}</span>
                <span className="block font-mono text-[7px] text-white/65">{channel.meta}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto pt-2 text-center font-mono text-[7px] text-white/60">
          Compose · Media3 · Hilt
        </div>
      </div>
    </div>
  );
}

function TerminalPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0b0b0b] p-5">
      <div className="w-full max-w-[300px] rounded-xl border border-white/10 bg-[#111] p-3 font-mono text-[10px] leading-relaxed text-[#a3a3a3] shadow-2xl">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <span className="ml-auto text-[8px] text-[#a3a3a3]">dsa</span>
        </div>
        <p><span className="text-emerald-400">$</span> pip install neetcode-rpg</p>
        <p><span className="text-emerald-400">$</span> dsa setup</p>
        <p><span className="text-emerald-400">$</span> dsa next</p>
        <p><span className="text-emerald-400">$</span> dsa done</p>
        <p className="mt-2 text-[#a3a3a3]">{"// local progress · XP · streaks · dashboard"}</p>
      </div>
    </div>
  );
}

function SdkPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0b0b0b] p-5">
      <div className="w-full max-w-[300px] rounded-xl border border-white/10 bg-[#111] p-3 font-mono text-[10px] leading-relaxed text-[#a3a3a3] shadow-2xl">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <span className="ml-auto text-[8px] text-[#a3a3a3]">musicstream-sdk</span>
        </div>
        <p><span className="text-emerald-400">npm</span> install musicstream-sdk</p>
        <p className="mt-2"><span className="text-sky-400">import</span> {"{ MusicKit }"} <span className="text-sky-400">from</span> <span className="text-amber-300">&quot;musicstream-sdk&quot;</span>;</p>
        <p className="mt-1"><span className="text-sky-400">const</span> mk = <span className="text-sky-400">new</span> MusicKit();</p>
        <p><span className="text-sky-400">const</span> track = <span className="text-sky-400">await</span> mk.search(<span className="text-amber-300">&quot;lo-fi&quot;</span>);</p>
        <p className="mt-2 text-[#a3a3a3]">{"// typed search · stream · lyrics · cache"}</p>
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  if (project.heroImage) {
    return (
      <Image
        src={project.heroImage}
        alt={`${project.title}: ${project.subtitle}`}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 640px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }

  if (project.preview === "android") return <AndroidPreview />;
  if (project.preview === "sdk") return <SdkPreview />;
  if (project.preview === "terminal") return <TerminalPreview />;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b0b0b] p-5">
      <span className="font-mono text-[10px] text-emerald-400">{project.year}</span>
      <span className="font-mono text-2xl text-white/80">{project.title}</span>
      <span className="font-mono text-[10px] text-white/65">{project.techStack.slice(0, 3).join(" · ")}</span>
    </div>
  );
}
