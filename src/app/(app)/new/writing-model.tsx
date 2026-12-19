"use client";

import { AiModelSelector } from "@/components/ai-model-selector";
import type { AiProvider } from "@/generated/prisma/enums";
import { PROVIDER_OPTIONS, providerOption } from "@/lib/ai/provider-options";

/**
 * Which AI provider and model write this application's documents, instead
 * of the ones Settings → AI provider chose.
 */
export function WritingModel({
  provider,
  selectedProvider,
  model,
  defaultModel,
  onProvider,
  onModel,
}: {
  /** Settings' provider. */
  provider: AiProvider | null;
  selectedProvider: AiProvider | null;
  model: string | null;
  defaultModel: string | null;
  onProvider: (provider: AiProvider | null) => void;
  onModel: (model: string | null) => void;
}) {
  const defaultProviderName = provider ? providerOption(provider)?.name : "Settings default";
  return (
    <section aria-label="AI provider and model" className="flex flex-col gap-[9px]">
      <span className="text-label text-muted">AI provider and model</span>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <select
          aria-label="AI provider"
          className="h-9 rounded-control border border-line bg-canvas px-3 py-1.5 text-sm font-medium text-ink focus:ring-1 focus:ring-ink focus:outline-none"
          value={selectedProvider ?? ""}
          onChange={(event) => onProvider(event.target.value ? (event.target.value as AiProvider) : null)}
        >
          <option value="">Default ({defaultProviderName})</option>
          {PROVIDER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.name}
            </option>
          ))}
        </select>
        <AiModelSelector provider={selectedProvider ?? provider} defaultModel={defaultModel} value={model} onChange={onModel} />
        <span className="text-meta text-muted">Used to write this application&apos;s documents.</span>
      </div>
    </section>
  );
}
