import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Studio2DEditor } from "@/components/Studio2DEditor";

export const metadata: Metadata = {
  title: "Estudio 2D + IA Interactivo",
  description:
    "Diseña en vivo sobre camisetas, tote bags, busos hoodie, mugs asa rosa, termos y gorras con control de tallas, texto curvo, IA y preprensa limpia a 300 DPI.",
};

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
          <div className="rounded-3xl border border-[#EFE4EA] bg-white px-8 py-6 text-center shadow-sm">
            <p className="font-editorial text-2xl font-bold text-[#0B254E]">
              Preparando el Estudio 2D de Garmino...
            </p>
            <p className="mt-1 text-xs text-[#6E5C6B]">
              Calibrando área imprimible a 300 DPI y paleta de color
            </p>
          </div>
        </div>
      }
    >
      <Studio2DEditor />
    </Suspense>
  );
}
