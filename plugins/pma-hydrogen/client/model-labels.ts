/// <reference lib="dom" />
/// <reference lib="dom.iterable" />

const versionedNames = {
  openai: (name: string, version: string) => [
    `GPT-${version} ${name}`, `gpt-${version}-${name}`, `${version} ${name}`, `${version}${name}`,
    `${name} ${version}`,
  ],
  google: (name: string, version: string) => [
    `Gemini ${version} ${name}`, `gemini-${version}-${name}`,
  ],
  anthropic: (name: string, version: string) => [
    `${name} ${version}`, `Claude ${name} ${version}`, `claude-${name}-${version.replaceAll(".", "-")}`,
  ],
};

type SourceModel = {
  colors: { color: string; backgroundColor: string };
} & ({ family: keyof typeof versionedNames; versions: string[] } | { aliases: string[] });

const openaiLabelText = "#75400C";
const googleLabelText = "#17438D";
const deepseekLabelText = "#5B2785";
const sourceModels = {
  Astra: { family: "openai", versions: ["6.3", "6.2", "6"], colors: { color: openaiLabelText, backgroundColor: "#E3CD9D" } },
  Sol: { family: "openai", versions: ["6.2", "6.1", "6", "5.6"], colors: { color: openaiLabelText, backgroundColor: "#F9E6BE" } },
  Terra: { family: "openai", versions: ["6.1", "5.6"], colors: { color: openaiLabelText, backgroundColor: "#FCEACE" } },
  Luna: { family: "openai", versions: ["6", "5.6"], colors: { color: openaiLabelText, backgroundColor: "#FFF2DA" } },
  Carbon: { family: "google", versions: ["4"], colors: { color: googleLabelText, backgroundColor: "#BCD1EE" } },
  Neon: { family: "google", versions: ["4"], colors: { color: googleLabelText, backgroundColor: "#D1E1F8" } },
  Argon: { family: "google", versions: ["4"], colors: { color: googleLabelText, backgroundColor: "#E1EDF9" } },
  Hydrogen: { family: "google", versions: ["4"], colors: { color: googleLabelText, backgroundColor: "#E8F0FD" } },
  Fable: { family: "anthropic", versions: ["5.2", "5.1", "5"], colors: { color: "#7F1D32", backgroundColor: "#E7BDC6" } },
  Opus: { family: "anthropic", versions: ["5.5", "5", "4.8", "4.7", "4.6"], colors: { color: "#821D24", backgroundColor: "#F4D4D1" } },
  Sonnet: { family: "anthropic", versions: ["5.5", "5", "4.6", "4.5"], colors: { color: "#821938", backgroundColor: "#FBE9EC" } },
  "DeepSeek V4.1 Flash": {
    aliases: [
      "deepseek-v4.1-flash-1017", "deepseek-v4-flash", "deepseek-v4-flash-vision-exp", "deepseek-flash",
    ],
    colors: { color: deepseekLabelText, backgroundColor: "#E8D5F8" },
  },
  "DeepSeek V4 Pro": {
    aliases: ["deepseek-v4-pro-0813"],
    colors: { color: deepseekLabelText, backgroundColor: "#EDE0FA" },
  },
  DeepSeek: {
    aliases: [
      "deepseek-v3.2", "deepseek-v3.2-speciale", "deepseek-v3.1", "deepseek-v3",
      "deepseek-r1", "deepseek-r1-0528", "deepseek-chat", "deepseek-reasoner",
    ],
    colors: { color: deepseekLabelText, backgroundColor: "#F5ECFC" },
  },
  "Kimi K3.1 Pro": {
    aliases: ["kimi-k3.1-pro-highspeed", "k3.1-pro", "k3.1-pro-highspeed"],
    colors: { color: "#11504E", backgroundColor: "#AED6C8" },
  },
  "Kimi K3": {
    aliases: ["k3", "k3-256k"],
    colors: { color: "#154F4B", backgroundColor: "#DCF3ED" },
  },
  "Kimi K2.8 Preview": {
    aliases: ["kimi-for-coding"],
    colors: { color: "#12483E", backgroundColor: "#E7F7F3" },
  },
  Kimi: {
    aliases: [
      "kimi-k2.7-code", "kimi-k2.7-code-highspeed", "kimi-for-coding-highspeed",
      "kimi-k2.6", "kimi-k2.5", "kimi-k2", "kimi-k2-instruct", "kimi-k2-thinking", "kimi-k2-thinking-turbo",
    ],
    colors: { color: "#115E59", backgroundColor: "#E7F7F3" },
  },
  "GLM-5.4": {
    aliases: [],
    colors: { color: "#14532D", backgroundColor: "#B9D7B5" },
  },
  "GLM-5.3": {
    aliases: [],
    colors: { color: "#24542D", backgroundColor: "#E3F0DF" },
  },
  "GLM-5.3-Flash": {
    aliases: [],
    colors: { color: "#365412", backgroundColor: "#EDF5E4" },
  },
  GLM: {
    aliases: [
      "glm-5.2", "glm-5.1", "glm-5",
      "glm-4.7", "glm-4.7-flash", "glm-4.6", "glm-4.6v", "glm-4.5", "glm-4.5-air", "glm-4.5-flash",
    ],
    colors: { color: "#166534", backgroundColor: "#ECF5E9" },
  },
  "Qwen4-Max": {
    aliases: [],
    colors: { color: "#831843", backgroundColor: "#E4BED7" },
  },
  "Qwen3.8-Max": {
    aliases: [],
    colors: { color: "#821849", backgroundColor: "#F7DFED" },
  },
  "Qwen3.7-Plus": {
    aliases: ["qwen3.7-plus-2026-05-26"],
    colors: { color: "#65113B", backgroundColor: "#F9E6F0" },
  },
  "Qwen3.8-Flash": {
    aliases: [],
    colors: { color: "#9D174D", backgroundColor: "#FCEEFA" },
  },
  Qwen: {
    aliases: [
      "qwen3.8-27b", "qwen3.7-max", "qwen3.7-max-2026-05-20", "qwen3.7-flash",
      "qwen3.6-plus", "qwen3.6-flash", "qwen3.6-27b", "qwen3.5-plus", "qwen3.5-flash",
      "qwen3-coder-plus", "qwen3-coder-next", "qwen3-vl-plus", "qwen3-32b", "qwen2.5-72b-instruct",
      "qwen-max", "qwen-plus", "qwen-flash",
    ],
    colors: { color: "#9D174D", backgroundColor: "#FCEEFA" },
  },
} satisfies Record<string, SourceModel>;

const hydrogenDeliveryColors = { color: "#1E3A8A", backgroundColor: "#DBEAFE" };
const modelNames = Object.keys(sourceModels) as (keyof typeof sourceModels)[];
function normalizeModelAlias(text: string) {
  return text.toLowerCase().replace(/[ \t-]+/g, " ");
}

const modelNameByAlias = new Map(modelNames.flatMap((name) => {
  const model = sourceModels[name];
  const aliases = "aliases" in model ? model.aliases
    : model.versions.flatMap((version) => versionedNames[model.family](name, version));
  return [name, ...aliases].map((alias) => [normalizeModelAlias(alias), name] as const);
}));
const modelNamesSource = [...modelNameByAlias.keys()].map((name) => name
  .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  .replaceAll(" ", String.raw`[ \t-]+`),
).join("|");
const reasoningLevel = String.raw`(?:none|off|on|minimal|low|medium|high|hight|xhigh|extra(?:[ -]high)?|max|ultra|persistent|thinking|standard|advanced|extreme)`;
const reasoningSuffix = String.raw`(?:(?:[ \t]+|-)${reasoningLevel}|[ \t]+\(${reasoningLevel}\))?`;
export const modelLabelSource = String.raw`\[(${modelNamesSource})${reasoningSuffix}\]`;
const exactModelLabel = new RegExp(`^${modelLabelSource}$`, "i");

function sourceModelName(text: string) {
  const alias = exactModelLabel.exec(text)?.[1];
  return alias ? modelNameByAlias.get(normalizeModelAlias(alias)) : undefined;
}

export function modelLabelColors(text: string) {
  if (text === "hydrogen:") return hydrogenDeliveryColors;
  const model = sourceModelName(text);
  return model ? sourceModels[model].colors : undefined;
}

const surfaceSelector = ':is([data-testid="assistant-message"], [data-testid="pma-model-markdown"]) .enrm-text';
const ignoredSelector = 'pre, a, [role="link"], .katex';
const codeAttribute = "data-pma-inline-model-label";
const labelPattern = new RegExp(modelLabelSource, "gi");
const observerKey = Symbol.for("pma-hydrogen.model-label-colors");

export function installModelLabelColors(): () => void {
  if (typeof document === "undefined" || !document.body) return () => {};
  const host = document as Document & { [observerKey]?: { users: number; stop: () => void } };
  const state = host[observerKey] ??= { users: 0, stop: observeModelLabels(host) };
  state.users += 1;
  return () => {
    state.users -= 1;
    if (state.users === 0) {
      state.stop();
      delete host[observerKey];
    }
  };
}

function observeModelLabels(host: Document): () => void {
  const registry = typeof Highlight === "function" ? CSS.highlights : undefined;
  const highlights = new Map<string, Highlight>();
  const style = host.createElement("style");
  style.textContent = Object.entries(sourceModels).map(([model, { colors }], index) => {
    const name = `pma-model-label-${index}`;
    if (registry) {
      const highlight = new Highlight();
      registry.set(name, highlight);
      highlights.set(model, highlight);
    }
    return `::highlight(${name}) { color: ${colors.color}; background-color: ${colors.backgroundColor}; }
      code[${codeAttribute}="[${model}]"] { color: ${colors.color} !important; background-color: ${colors.backgroundColor} !important; }`;
  }).join("\n");
  host.head.appendChild(style);

  const pending = new Set<Element>();
  const displayed = new Map<Element, { highlight: Highlight; range: Range }[]>();
  let frame = 0;

  function paint(surface: Element) {
    for (const { highlight, range } of displayed.get(surface) ?? []) highlight.delete(range);
    displayed.delete(surface);
    if (!surface.isConnected) return;

    surface.querySelectorAll("code").forEach((code) => {
      const model = sourceModelName(code.textContent ?? "");
      if (model && !code.closest(ignoredSelector)) {
        code.setAttribute(codeAttribute, `[${model}]`);
      } else if (code.hasAttribute(codeAttribute)) {
        code.removeAttribute(codeAttribute);
      }
    });

    // Paint plain labels in their existing text nodes so React, selection and Markdown keep ownership.
    if (highlights.size === 0) return;
    const ranges: { highlight: Highlight; range: Range }[] = [];
    const walker = host.createTreeWalker(surface, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const value = node.nodeValue ?? "";
      if (!value.includes("[") || node.parentElement?.closest(`${ignoredSelector}, code`)) continue;
      for (const match of value.matchAll(labelPattern)) {
        const model = sourceModelName(match[0]);
        const highlight = model ? highlights.get(model) : undefined;
        if (!highlight) continue;
        const range = host.createRange();
        range.setStart(node, match.index);
        range.setEnd(node, match.index + match[0].length);
        highlight.add(range);
        ranges.push({ highlight, range });
      }
    }
    if (ranges.length) displayed.set(surface, ranges);
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      const target = record.target;
      const surface = (target instanceof Element ? target : target.parentElement)?.closest(surfaceSelector);
      if (surface) pending.add(surface);
      record.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(surfaceSelector)) pending.add(node);
        node.querySelectorAll(surfaceSelector).forEach((added) => pending.add(added));
      });
    }
    for (const surface of displayed.keys()) if (!surface.isConnected) pending.add(surface);
    if (pending.size && !frame) frame = requestAnimationFrame(() => {
      frame = 0;
      pending.forEach(paint);
      pending.clear();
    });
  });
  observer.observe(host.body, { childList: true, characterData: true, subtree: true });
  host.querySelectorAll(surfaceSelector).forEach(paint);

  return () => {
    observer.disconnect();
    if (frame) cancelAnimationFrame(frame);
    modelNames.forEach((_, index) => registry?.delete(`pma-model-label-${index}`));
    host.querySelectorAll(`code[${codeAttribute}]`).forEach((code) => code.removeAttribute(codeAttribute));
    style.remove();
  };
}
