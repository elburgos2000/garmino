"use client";

import React from "react";
import { Ruler, X } from "lucide-react";
import type { BlankProduct } from "@/data/catalog";
import { getEffectivePrintSpec } from "@/data/catalog";
import { formatCop } from "@/contracts/design";

interface SizeGuideModalProps {
  product: BlankProduct;
  open: boolean;
  onClose: () => void;
  selectedSizeCode?: string;
  onSelectSize?: (code: string) => void;
}

export function SizeGuideModal({
  product,
  open,
  onClose,
  selectedSizeCode,
  onSelectSize,
}: SizeGuideModalProps) {
  if (!open) return null;

  const isGarment =
    product.productType === "camiseta" || product.productType === "buso";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B254E]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Guía de tallas para ${product.name}`}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-[#EFE4EA] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFE4EA] bg-[#FDF2F7]/60 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#D61977]/12 text-[#D61977]">
              <Ruler className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-editorial text-xl font-bold text-[#0B254E]">
                Guía de Tallas &amp; Área Imprimible
              </h3>
              <p className="text-xs text-[#6E5C6B]">
                {product.name} · {product.fitSummary}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía de tallas"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#6E5C6B] hover:bg-white hover:text-[#0B254E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-5">
          <div className="mb-4 rounded-2xl border border-pink-200/80 bg-[#FDF2F7] p-3.5 text-xs text-[#0B254E]">
            <strong className="text-[#D61977]">Proporción perfecta en cada talla:</strong>{" "}
            En Garmino calibramos el área máxima de estampado en milímetros
            según tu talla (por ejemplo, una talla XS o Infantil 8 conserva un
            balance armonioso diferente al de una L o XL Oversize).
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#EFE4EA]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF5F8] font-mono text-[11px] uppercase text-[#6E5C6B]">
                <tr>
                  <th className="px-3.5 py-2.5">Talla</th>
                  <th className="px-3.5 py-2.5">Calce / Segmento</th>
                  {isGarment ? (
                    <>
                      <th className="px-3.5 py-2.5">Pecho (cm)</th>
                      <th className="px-3.5 py-2.5">Largo (cm)</th>
                      <th className="px-3.5 py-2.5">Hombro (cm)</th>
                    </>
                  ) : (
                    <th className="px-3.5 py-2.5">Dimensiones</th>
                  )}
                  <th className="px-3.5 py-2.5">Área Estampado</th>
                  <th className="px-3.5 py-2.5">Precio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE4EA]">
                {product.sizes.map((size) => {
                  const spec = getEffectivePrintSpec(product, size.code);
                  const isSelected = selectedSizeCode === size.code;
                  const dimsLabel = size.measurementsCm.circumference
                    ? size.measurementsCm.circumference
                    : size.measurementsCm.width && size.measurementsCm.height
                      ? `${size.measurementsCm.width} × ${size.measurementsCm.height} cm`
                      : `${size.measurementsCm.diameter ?? "—"} × ${size.measurementsCm.height ?? "—"} cm`;

                  return (
                    <tr
                      key={size.code}
                      onClick={() => {
                        onSelectSize?.(size.code);
                        onClose();
                      }}
                      className={`cursor-pointer transition ${
                        isSelected
                          ? "bg-[#FDF2F7] font-semibold"
                          : "hover:bg-[#FCF9FA]"
                      }`}
                    >
                      <td className="px-3.5 py-3 font-mono font-bold text-[#0B254E]">
                        {size.label}
                      </td>
                      <td className="px-3.5 py-3 text-[#6E5C6B]">
                        <span className="inline-block rounded-full bg-[#FDF2F7] px-2 py-0.5 text-[10px] font-semibold text-[#D61977]">
                          {size.segment}
                        </span>
                        <div className="mt-0.5 text-[11px]">{size.fitNote}</div>
                      </td>
                      {isGarment ? (
                        <>
                          <td className="px-3.5 py-3 font-mono text-[#0B254E]">
                            {size.measurementsCm.chest ?? "—"}
                          </td>
                          <td className="px-3.5 py-3 font-mono text-[#0B254E]">
                            {size.measurementsCm.length ?? "—"}
                          </td>
                          <td className="px-3.5 py-3 font-mono text-[#0B254E]">
                            {size.measurementsCm.shoulder ?? "—"}
                          </td>
                        </>
                      ) : (
                        <td className="px-3.5 py-3 font-mono text-[#0B254E]">
                          {dimsLabel}
                        </td>
                      )}
                      <td className="px-3.5 py-3 font-mono text-emerald-700">
                        {Math.round(spec.widthMm / 10)} ×{" "}
                        {Math.round(spec.heightMm / 10)} cm
                      </td>
                      <td className="px-3.5 py-3 font-mono font-semibold text-[#0B254E]">
                        {formatCop(product.basePriceCop + size.priceDeltaCop)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-[11px] text-[#6E5C6B]">
            Tolerancia textil de confección ±1.5 cm. Si te gusta un calce más
            ceñido en nuestras camisetas o busos cozy, elige una talla por
            debajo de tu talla habitual.
          </p>
        </div>
      </div>
    </div>
  );
}
