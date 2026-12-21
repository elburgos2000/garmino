"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { calculateVolumeUnitPrice, formatCop } from "@/contracts/design";
import { GARMINO_BRAND } from "@/data/catalog";

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalUnits,
    totalCop,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [city, setCity] = useState<"bogota" | "nacional">("bogota");
  const [customerName, setCustomerName] = useState("");
  const [orderSubmittedId, setOrderSubmittedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const shippingCop =
    items.length === 0
      ? 0
      : totalCop >= 200000
        ? 0
        : city === "bogota"
          ? 10000
          : 18000;
  const grandTotal = totalCop + shippingCop;

  const handleCheckout = () => {
    const orderCode = `GRM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSubmittedId(orderCode);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hola GARMINO ✨ Quiero confirmar mi pedido personalizado:`,
      orderSubmittedId ? `Código de orden: ${orderSubmittedId}` : null,
      customerName ? `Cliente: ${customerName}` : null,
      `Destino: ${city === "bogota" ? "Bogotá" : "Envío Nacional Colombia"}`,
      ...items.map((item, idx) => {
        const pricing = calculateVolumeUnitPrice(
          item.baseUnitPriceCop,
          item.quantity
        );
        return `${idx + 1}. ${item.productName} | Color: ${item.colorName} | Talla: ${item.sizeLabel} | Cant: ${item.quantity} (${pricing.tierLabel}) | Arte ID: ${item.designJson.designId} | ${formatCop(pricing.subtotalCop)}`;
      }),
      `Envío: ${shippingCop === 0 ? "GRATIS" : formatCop(shippingCop)}`,
      `TOTAL: ${formatCop(grandTotal)}`,
    ].filter(Boolean);

    return `https://wa.me/${GARMINO_BRAND.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B254E]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de pedidos personalizados Garmino"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE4EA] bg-[#FDF2F7]/50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#D61977]" />
            <div>
              <h2 className="font-editorial text-xl font-bold text-[#0B254E]">
                Tu Bolsa ({totalUnits})
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E5C6B]">
                Descuentos automáticos para eventos y empresas
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderSubmittedId(null);
              closeCart();
            }}
            aria-label="Cerrar bolsa"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#6E5C6B] hover:bg-white hover:text-[#0B254E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderSubmittedId ? (
            <div className="rounded-3xl border border-pink-200 bg-[#FDF2F7]/70 p-5 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#D61977]" />
              <h3 className="mt-3 font-editorial text-2xl font-bold text-[#0B254E]">
                ¡Tu diseño quedó listo!
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold text-[#D61977]">
                Orden {orderSubmittedId} · Estado: pendiente_pago
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#6E5C6B]">
                Tu contrato <code className="font-mono text-[#0B254E]">design_json</code> y tu
                preprensa a 300 DPI quedaron guardados. Envía la aprobación
                directo al WhatsApp oficial de Garmino ({GARMINO_BRAND.phoneDisplay}).
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirmar pedido por WhatsApp ({GARMINO_BRAND.phoneDisplay})
                </a>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setOrderSubmittedId(null);
                    closeCart();
                  }}
                  className="rounded-2xl border border-[#EFE4EA] bg-white px-4 py-2.5 text-xs font-semibold text-[#6E5C6B] hover:bg-[#FCF9FA]"
                >
                  Limpiar bolsa y seguir creando
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FDF2F7] text-[#D61977]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-3 font-editorial text-xl font-bold text-[#0B254E]">
                Tu bolsa está esperando tu toque
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#6E5C6B]">
                Elige una colección Floral, Self-Love, Mamá o Anime Coquette y
                personalízala en el Estudio 2D sobre camiseta, tote bag, buso o
                mug asa rosa.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const pricing = calculateVolumeUnitPrice(
                  item.baseUnitPriceCop,
                  item.quantity
                );
                return (
                  <div
                    key={item.cartItemId}
                    className="flex gap-3.5 rounded-2xl border border-[#EFE4EA] bg-[#FCF9FA] p-3"
                  >
                    <img
                      src={item.previewDataUrl}
                      alt={item.productName}
                      className="h-20 w-20 shrink-0 rounded-xl border border-[#EFE4EA] bg-white object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-xs font-bold text-[#0B254E]">
                          {item.productName}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartItemId)}
                          aria-label="Eliminar producto"
                          className="text-[#9E8A9B] hover:text-[#D61977]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#6E5C6B]">
                        {item.colorName} · Talla{" "}
                        <strong className="text-[#0B254E]">
                          {item.sizeLabel}
                        </strong>
                      </p>
                      <p
                        className={`mt-0.5 font-mono text-[10px] ${
                          item.dpiLabel.includes("Riesgo")
                            ? "text-red-600"
                            : item.dpiLabel.includes("Aceptable")
                              ? "text-amber-700"
                              : "text-emerald-700"
                        }`}
                      >
                        {item.technique} · {item.dpiLabel}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#EFE4EA] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.cartItemId, item.quantity - 1)
                            }
                            aria-label="Disminuir cantidad"
                            className="flex h-7 w-7 items-center justify-center rounded-l-full text-[#6E5C6B] hover:bg-[#FDF2F7]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-bold text-[#0B254E]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.cartItemId, item.quantity + 1)
                            }
                            aria-label="Aumentar cantidad"
                            className="flex h-7 w-7 items-center justify-center rounded-r-full text-[#6E5C6B] hover:bg-[#FDF2F7]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-mono text-xs font-bold text-[#0B254E]">
                            {formatCop(pricing.subtotalCop)}
                          </p>
                          {pricing.discountPct > 0 && (
                            <p className="font-mono text-[10px] font-semibold text-[#D61977]">
                              -{pricing.discountPct}% volumen
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !orderSubmittedId && (
          <div className="border-t border-[#EFE4EA] bg-[#FCF9FA] p-5">
            <div className="mb-3 space-y-2">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Tu nombre o emprendimiento (opcional)"
                className="w-full rounded-xl border border-[#E5D5DF] bg-white px-3.5 py-2 text-xs text-[#0B254E] placeholder:text-[#9E8A9B] focus:border-[#D61977] focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCity("bogota")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    city === "bogota"
                      ? "border-[#0B254E] bg-[#0B254E] text-white"
                      : "border-[#EFE4EA] bg-white text-[#6E5C6B]"
                  }`}
                >
                  Bogotá ($10.000)
                </button>
                <button
                  type="button"
                  onClick={() => setCity("nacional")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    city === "nacional"
                      ? "border-[#0B254E] bg-[#0B254E] text-white"
                      : "border-[#EFE4EA] bg-white text-[#6E5C6B]"
                  }`}
                >
                  Colombia ($18.000)
                </button>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6E5C6B]">
                <span>Subtotal ({totalUnits} uds)</span>
                <span className="font-mono font-semibold text-[#0B254E]">
                  {formatCop(totalCop)}
                </span>
              </div>
              <div className="flex justify-between text-[#6E5C6B]">
                <span>Envío {totalCop >= 200000 ? "(Gratis > $200k)" : ""}</span>
                <span className="font-mono font-semibold text-[#0B254E]">
                  {shippingCop === 0 ? "GRATIS" : formatCop(shippingCop)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EFE4EA] pt-2 text-sm font-bold text-[#0B254E]">
                <span>Total estimado</span>
                <span className="font-mono">{formatCop(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D61977] px-4 py-3 text-xs font-bold text-white shadow-md shadow-pink-500/20 transition hover:bg-[#0B254E]"
            >
              <ShieldCheck className="h-4 w-4 text-[#F9C018]" />
              Generar Orden &amp; Confirmar por WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
