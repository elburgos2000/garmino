import { NextResponse } from "next/server";
import { z } from "zod";
import {
  AiStylePresetSchema,
  buildProceduralStudioArtSvg,
  evaluatePromptModeration,
} from "@/lib/ai-studio";

const RequestSchema = z.object({
  prompt: z.string().min(1).max(300),
  stylePreset: AiStylePresetSchema,
  blankName: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Solicitud inválida para el Estudio IA de Garmino.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { prompt, stylePreset } = parsed.data;
    const moderation = evaluatePromptModeration(prompt);

    if (!moderation.allowed) {
      return NextResponse.json(
        {
          error: moderation.reason,
          moderationPassed: false,
        },
        { status: 422 }
      );
    }

    const art = buildProceduralStudioArtSvg(prompt, stylePreset);

    return NextResponse.json({
      ok: true,
      engine: process.env.GEMINI_API_KEY
        ? "gemini-garmino-hybrid"
        : "garmino-vector-studio-v1",
      moderationPassed: true,
      artworkSrc: art.dataUrl,
      naturalWidth: art.naturalWidth,
      naturalHeight: art.naturalHeight,
      suggestedText: art.headline,
      generatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "No se pudo procesar la generación IA." },
      { status: 500 }
    );
  }
}
