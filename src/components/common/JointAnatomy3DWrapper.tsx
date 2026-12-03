"use client";

import dynamic from "next/dynamic";
import type { JointAnatomy3DProps } from "./JointAnatomy3D";

const JointAnatomy3DInner = dynamic(() => import("./JointAnatomy3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[460px] sm:h-[520px] rounded-3xl bg-white border border-slate-200 flex flex-col items-center justify-center gap-3 shadow-sm">
      <div className="w-12 h-12 rounded-full border-2 border-brand-500/20 border-t-brand-600 animate-spin" />
      <span className="text-xs text-slate-500 font-mono">
        Loading 3D Joint Anatomy &amp; Reconstruction...
      </span>
    </div>
  ),
});

/** Client boundary for dynamic ssr:false rendering of JointAnatomy3D inside Server Components. */
export default function JointAnatomy3DWrapper(props: JointAnatomy3DProps) {
  return <JointAnatomy3DInner {...props} />;
}
