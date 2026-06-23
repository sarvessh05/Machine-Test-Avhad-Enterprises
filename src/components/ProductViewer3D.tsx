import { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Move3d, RotateCw, ZoomIn } from "lucide-react";
import { SkeletonBox } from "@/components/Skeletons";

const ProductScene = lazy(() => import("@/components/ProductScene"));

const SWATCHES = [
  { name: "Indigo", hex: "#6366f1" },
  { name: "Emerald", hex: "#10b981" },
  { name: "Amber", hex: "#f59e0b" },
  { name: "Rose", hex: "#f43f5e" },
  { name: "Slate", hex: "#475569" },
];

export function ProductViewer3D() {
  const [mounted, setMounted] = useState(false);
  const [color, setColor] = useState(SWATCHES[0].hex);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => setMounted(true), []);

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Move3d width={18} height={18} className="text-primary" />
          3D Product Viewer
        </div>
        <button
          onClick={() => setAutoRotate((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            autoRotate
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-foreground"
          }`}
        >
          <RotateCw width={13} height={13} />
          {autoRotate ? "Auto-rotating" : "Rotate"}
        </button>
      </div>

      <div className="relative h-[360px] w-full bg-[#0b0b14]">
        {mounted ? (
          <Suspense fallback={<SkeletonBox className="h-full w-full rounded-none" />}>
            <ProductScene color={color} autoRotate={autoRotate} />
          </Suspense>
        ) : (
          <SkeletonBox className="h-full w-full rounded-none" />
        )}
        <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-background/80 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur">
          <span className="flex items-center gap-1">
            <Move3d width={12} height={12} /> Drag
          </span>
          <span className="flex items-center gap-1">
            <ZoomIn width={12} height={12} /> Scroll to zoom
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 px-5 py-4">
        <span className="text-xs font-medium text-muted-foreground">Color</span>
        <div className="flex items-center gap-2">
          {SWATCHES.map((s) => (
            <motion.button
              key={s.hex}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setColor(s.hex)}
              aria-label={s.name}
              className={`h-7 w-7 rounded-full ring-2 ring-offset-2 ring-offset-card transition-all ${
                color === s.hex ? "ring-foreground" : "ring-transparent"
              }`}
              style={{ backgroundColor: s.hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
