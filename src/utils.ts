type Fields = Record<string, unknown>;

function lookup(fields: Fields, key: string): unknown {
  if (Object.prototype.hasOwnProperty.call(fields, key)) return fields[key];
  let value: unknown = fields;
  for (const part of key.split(".")) {
    if (!value || typeof value !== "object" || !Object.prototype.hasOwnProperty.call(value, part)) {
      return undefined;
    }
    value = (value as Fields)[part];
  }
  return value;
}

const entities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
};

export function interpolate(
  template: string,
  fields: Fields,
  html = false,
  allowJs = true,
) {
  function render(value: unknown) {
    const text = String(value ?? "");
    return html ? text.replace(/[&<>"']/g, (ch) => entities[ch]) : text;
  }

  function substitute(text: string) {
    return text.replace(/\$?\{([^{}]+)\}/g, (_, key: string) =>
      render(lookup(fields, key.trim())),
    );
  }

  if (!allowJs || !template.includes("${")) return substitute(template);

  // A tagged template keeps expression results separate from literal markup.
  function tag(parts: TemplateStringsArray, ...values: unknown[]) {
    let result = substitute(parts[0]);
    values.forEach((value, index) => {
      result += render(value) + substitute(parts[index + 1]);
    });
    return result;
  }

  // Only trusted templates may enter this path. Field names never become code.
  const scope = Object.assign(Object.create(null), fields);
  // Retain the original aliases for fields such as "building-id".
  for (const key of Object.keys(fields)) {
    const alias = key.replace(/^[^a-zA-Z_$\p{L}]/u, "_").replace(/[^\w$\p{L}\p{N}]/gu, "_");
    if (!(alias in scope)) scope[alias] = fields[key];
  }
  try {
    const evaluate = new Function("scope", "with (scope) { return this`" + template + "`; }");
    return evaluate.call(tag, scope) as string;
  } catch {
    return substitute(template);
  }
}

export type TooltipTemplate = {
  allow_js?: boolean;
  html?: string;
  text?: string;
  style?: Partial<CSSStyleDeclaration>;
};

type TooltipPick = { object?: unknown; bitmap?: unknown };

export function formatTooltip(
  tooltip: TooltipTemplate | null | undefined,
  { object, bitmap }: TooltipPick,
) {
  if (!tooltip || (object == null && bitmap == null)) return null;
  const template = tooltip.html || tooltip.text;
  if (!template) return null;
  const row = (object ?? {}) as Fields;
  const fields = {
    ...(row.properties as Fields),
    ...row,
    ...(bitmap != null && { bitmap }),
  };
  const content = interpolate(template, fields, Boolean(tooltip.html), tooltip.allow_js);
  return tooltip.html
    ? { html: content, style: tooltip.style }
    : { text: content, style: tooltip.style };
}
