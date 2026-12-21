"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, ShoppingBag, Sparkles, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { GARMINO_BRAND } from "@/data/catalog";

const NAV_LINKS = [
  { href: "/#productos", label: "Catálogo & Tallas" },
  { href: "/#plantillas", label: "Colecciones" },
  { href: "/#preprensa", label: "Calidad 300 DPI" },
  { href: "/estudio", label: "Estudio 2D + IA" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalUnits, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EFE4EA] bg-white/90 backdrop-blur-xl">
      {/* Delicate CMYK Garmino hairline accent */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0B254E] via-[#D61977] via-60% to-[#09A6E6]" />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Garmino Brand Mark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#EFE4EA] bg-white p-1 shadow-xs transition-transform group-hover:scale-105">
            <img
              src="/brand/garmino-icon.png"
              alt="Logo oficial Garmino"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-sans text-lg font-extrabold tracking-[0.14em] text-[#0B254E]">
              GARMINO
            </span>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D61977]">
              Sublimación &amp; Estampados
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-[#D61977] font-semibold"
                    : "text-[#4D3E4D] hover:text-[#D61977]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${GARMINO_BRAND.whatsappNumber}?text=${encodeURIComponent(
              "Hola Garmino ✨ Quiero cotizar un diseño personalizado."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-[#EFE4EA] bg-[#FDF2F7] px-3.5 py-2 text-xs font-semibold text-[#0B254E] transition hover:border-[#D61977] hover:text-[#D61977] lg:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
            {GARMINO_BRAND.phoneDisplay}
          </a>

          <Link
            href="/estudio"
            className="hidden items-center gap-1.5 rounded-full bg-[#0B254E] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#D61977] sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F9C018]" />
            Crear mi diseño
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Abrir bolsa de pedido"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE4EA] bg-white text-[#0B254E] transition hover:border-[#D61977] hover:bg-[#FDF2F7]"
          >
            <ShoppingBag className="h-4 w-4" />
            {totalUnits > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D61977] px-1 font-mono text-[10px] font-bold text-white shadow-xs">
                {totalUnits}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú móvil"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE4EA] bg-white text-[#0B254E] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EFE4EA] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0B254E] hover:bg-[#FDF2F7] hover:text-[#D61977]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${GARMINO_BRAND.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-[#EFE4EA] bg-[#FDF2F7] px-4 py-2.5 text-xs font-bold text-[#0B254E]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              WhatsApp: {GARMINO_BRAND.phoneDisplay}
            </a>
            <Link
              href="/estudio"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#D61977] px-4 py-3 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4 text-[#F9C018]" />
              Abrir Estudio 2D + IA
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
