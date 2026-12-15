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

export function interpolate(template: string, fields: Fields, html = false) {
  return template.replace(/(\$?)\{([^{}]+)\}/g, (_, dollar, expression: string) => {
    let key = expression.trim();
    if (dollar) {
      const choice = /^([^?:]+)\?([^?:]+):([^?:]+)$/.exec(key);
      if (choice) {
        key = (lookup(fields, choice[1].trim()) ? choice[2] : choice[3]).trim();
      }
    }
    const text = String(lookup(fields, key) ?? "");
    return html ? text.replace(/[&<>"']/g, (ch) => entities[ch]) : text;
  });
}

export type TooltipTemplate = {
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
  const content = interpolate(template, fields, Boolean(tooltip.html));
  return tooltip.html
    ? { html: content, style: tooltip.style }
    : { text: content, style: tooltip.style };
}
