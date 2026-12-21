import React from "react";
import Link from "next/link";
import { Heart, MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { GARMINO_BRAND } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#EFE4EA] bg-[#0B254E] text-rose-100/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column with Official Logo */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3.5 rounded-2xl bg-white px-4 py-3 shadow-md">
              <img
                src="/brand/garmino-logo-full.jpg"
                alt="Garmino Sublimación & Estampados — WhatsApp 3208545981"
                className="h-20 w-auto object-contain"
              />
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              Taller creativo de sublimación HD y estampados DTF con estética
              cuidada al detalle. Separamos la vista cliente de tu archivo de
              preprensa a 300 DPI para que cada color y trazo luzca impecable.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
              <a
                href={`https://wa.me/${GARMINO_BRAND.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1.5 font-semibold text-emerald-200 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/30"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp {GARMINO_BRAND.phoneDisplay}
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-[#F472B6]" />
                Bogotá · Envíos a toda Colombia
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-slate-200">
                <ShieldCheck className="h-3.5 w-3.5 text-[#09A6E6]" />
                Preprensa 300 DPI
              </span>
            </div>
          </div>

          {/* Catalog Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F9A8D4]">
              Productos Personalizables
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/estudio?blank=sku-tee-boutique"
                  className="transition hover:text-white"
                >
                  Camisetas Estéticas 240g (Rosa, Marfil &amp; Negro)
                </Link>
              </li>
              <li>
                <Link
                  href="/estudio?blank=sku-totebag-lienzo"
                  className="transition hover:text-white"
                >
                  Tote Bags en Lienzo Premium 100% Algodón
                </Link>
              </li>
              <li>
                <Link
                  href="/estudio?blank=sku-hoodie-cozy"
                  className="transition hover:text-white"
                >
                  Busos Hoodie Cozy 340g (Malva, Crema &amp; Negro)
                </Link>
              </li>
              <li>
                <Link
                  href="/estudio?blank=sku-mug-blush"
                  className="transition hover:text-white"
                >
                  Mugs Cerámica 11 oz · Edición Asa Rosa
                </Link>
              </li>
              <li>
                <Link
                  href="/estudio?blank=sku-tumbler-20oz"
                  className="transition hover:text-white"
                >
                  Termos Skinny 20 oz &amp; Gorras Trucker
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F9A8D4]">
              Estudio &amp; Pedidos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/estudio"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#F472B6] hover:text-[#FBCFE8]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#F9C018]" />
                  Abrir Estudio 2D + IA
                </Link>
              </li>
              <li>
                <Link
                  href="/#plantillas"
                  className="transition hover:text-white"
                >
                  Colecciones Florales &amp; Self-Love
                </Link>
              </li>
              <li>
                <Link
                  href="/#productos"
                  className="transition hover:text-white"
                >
                  Guía de Tallas y Descuentos Eventos
                </Link>
              </li>
              <li className="text-xs text-slate-400">
                Medios de pago: Nequi · Daviplata · PSE · Wompi · Tarjetas
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-1.5">
            © 2026 GARMINO Sublimación &amp; Estampados · Hecho con
            <Heart className="h-3.5 w-3.5 fill-[#D61977] text-[#D61977]" /> en
            Colombia.
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Estudio 2D-First · Preprensa Contract v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
