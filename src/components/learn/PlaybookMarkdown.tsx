import React from "react";

interface PlaybookMarkdownProps {
  content: string;
}

function renderInline(text: string): React.ReactNode[] {
  // Tokenize inline **bold**, *italic*, and `code` safely without HTML injection
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(regex);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong
          key={idx}
          className="font-semibold text-[var(--ink-primary)]"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono-code break-words rounded-md bg-[var(--bg-muted)] border border-[var(--border-subtle)] px-1.5 py-0.5 text-[0.85em] text-[var(--accent-learn-ink)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function isTableRow(line: string): boolean {
  const t = line.trim();
  return t.startsWith("|") && t.endsWith("|") && t.includes("|");
}

function isTableSeparator(line: string): boolean {
  const t = line.trim();
  if (!isTableRow(t)) return false;
  const cells = t
    .slice(1, -1)
    .split("|")
    .map((c) => c.trim());
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function parseTableCells(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split("|")
    .map((c) => c.trim());
}

export function PlaybookMarkdown({ content }: PlaybookMarkdownProps) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence
      blocks.push(
        <pre
          key={`code-${i}`}
          className="font-mono-code overflow-x-auto rounded-xl bg-[var(--code-bg)] text-[var(--code-ink)] p-3.5 text-xs sm:text-sm leading-relaxed"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith("#### ")) {
      blocks.push(
        <h5
          key={`h5-${i}`}
          className="text-sm font-semibold text-[var(--ink-primary)] pt-1.5"
        >
          {renderInline(trimmed.slice(5))}
        </h5>
      );
      i += 1;
      continue;
    }
    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className="text-base font-semibold text-[var(--ink-primary)] pt-2"
        >
          {renderInline(trimmed.slice(4))}
        </h4>
      );
      i += 1;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="font-editorial text-xl font-semibold text-[var(--ink-primary)] pt-2"
        >
          {renderInline(trimmed.slice(3))}
        </h3>
      );
      i += 1;
      continue;
    }

    // Markdown tables (responsive horizontal scroll on iPhone/iPad)
    if (
      isTableRow(trimmed) &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = parseTableCells(trimmed);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(parseTableCells(lines[i]));
        i += 1;
      }
      blocks.push(
        <div
          key={`table-${i}`}
          className="w-full overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
        >
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]/70">
                {headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-3 py-2 font-semibold text-[var(--ink-primary)]"
                  >
                    {renderInline(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-[var(--border-subtle)] last:border-b-0"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-2 align-top text-[var(--ink-primary)]"
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="list-disc pl-5 space-y-1.5 text-[var(--ink-primary)]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="list-decimal pl-5 space-y-1.5 text-[var(--ink-primary)]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (join consecutive plain lines)
    const paraLines: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !isTableRow(lines[i]) &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`p-${i}`} className="text-[var(--ink-primary)]">
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="prose-reading min-w-0 break-words space-y-3">{blocks}</div>;
}
