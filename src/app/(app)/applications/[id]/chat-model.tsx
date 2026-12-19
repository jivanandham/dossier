"use client";

import { AiModelSelector } from "@/components/ai-model-selector";
import type { AiProvider } from "@/generated/prisma/enums";
import { getDefaultModelForProvider } from "@/lib/ai/models";
import { PROVIDER_OPTIONS, providerOption } from "@/lib/ai/provider-options";

type Choice = { provider: AiProvider | null; model: string | null };

/** Which provider and model the chat on an application uses, instead of Settings'. */
export function ChatModel({ provider, defaultModel, value, onChange }: { provider: AiProvider | null; defaultModel: string | null; value: Choice; onChange: (value: Choice) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 pb-1.5 text-xs text-muted">
      <select
        aria-label="AI provider for the chat"
        className="h-7 rounded-control border border-line bg-canvas px-2 text-xs font-medium text-ink focus:ring-1 focus:ring-ink focus:outline-none"
        value={value.provider ?? ""}
        onChange={(event) => {
          const next = event.target.value ? (event.target.value as AiProvider) : null;
          onChange({ provider: next, model: next ? getDefaultModelForProvider(next) : null });
        }}
      >
        <option value="">Default ({provider ? providerOption(provider)?.name : "Settings default"})</option>
        {PROVIDER_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.name}
          </option>
        ))}
      </select>
      <AiModelSelector size="sm" provider={value.provider ?? provider} defaultModel={defaultModel} value={value.model} onChange={(model) => onChange({ ...value, model })} />
    </div>
  );
}
