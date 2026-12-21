import sanitizeHtml from "sanitize-html";

const ALLOWED_TAGS = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "code",
  "pre",
  "blockquote",
  "ul",
  "ol",
  "li",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "a",
  "img",
  "hr",
  "span",
  "div",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "figure",
  "figcaption",
];

/**
 * Sanitizes rich HTML from Tiptap before storing in PostgreSQL.
 * Strips scripts, inline event handlers, and unsafe URI schemes (`javascript:`, `data:`).
 */
export function sanitizeRichHtml(dirty: string): string {
  return sanitizeHtml(dirty, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
      code: ["class"],
      pre: ["class"],
      span: ["class"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: {
      img: ["http", "https"],
    },
    transformTags: {
      a: (tagName, attribs) => {
        if (attribs.target === "_blank") {
          const existingRel = attribs.rel ? attribs.rel.split(/\s+/) : [];
          const relSet = new Set([...existingRel, "noopener", "noreferrer"]);
          return {
            tagName,
            attribs: { ...attribs, rel: Array.from(relSet).join(" ") },
          };
        }
        return { tagName, attribs };
      },
    },
  });
}
