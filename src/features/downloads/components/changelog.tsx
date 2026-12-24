type ChangeDay = { date: string | null; lines: string[] };

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function parseChangelog(text: string) {
  // Some build scripts print literal newline escapes inside each repository block.
  const normalized = text.replace(/\r\n?/g, "\n").replace(/(?:\\r)?\\n/g, "\n");
  const days: ChangeDay[] = [];
  let current: ChangeDay = { date: null, lines: [] };
  for (const raw of normalized.split("\n")) {
    const line = raw.trim();
    if (!line || /^={3,}$/.test(line)) continue;
    if (/^\d{4}-\d{2}-\d{2}$/.test(line) && Number.isFinite(Date.parse(line))) {
      current = { date: line, lines: [] };
      continue;
    }
    if (!current.lines.length) days.push(current);
    current.lines.push(line);
  }
  return days;
}

function Change({ line }: Readonly<{ line: string }>) {
  if (line.startsWith("* "))
    return (
      <div className="mt-4 mb-1 font-mono text-xs font-medium text-brand first:mt-0">
        {line.slice(2)}
      </div>
    );
  const commit = /^([a-f0-9]{7,40})\s+(.+)$/i.exec(line);
  if (!commit?.[2]) return <div>{line}</div>;
  const [, hash, description] = commit;
  const author = /\s+\[([^\]]+)\]$/.exec(description);
  return (
    <div className="py-1">
      <div className="text-ink">{author ? description.slice(0, author.index) : description}</div>
      <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-xs">
        <code className="font-mono">{hash}</code>
        {author && <span>{author[1]}</span>}
      </div>
    </div>
  );
}

export function Changelog({ text }: Readonly<{ text: string }>) {
  const days = parseChangelog(text);
  if (!days.length) return <div>No changes listed.</div>;
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Build changelog"
      className="max-h-80 divide-y divide-line overflow-y-auto overscroll-contain pr-2 text-sm leading-relaxed"
    >
      {days.map(({ date, lines }, index) => (
        <div key={index} className="py-4 first:pt-0 last:pb-0">
          {date && (
            <h4 className="mb-3 text-base font-semibold tracking-tight text-ink">
              <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
            </h4>
          )}
          <div>
            {lines.map((line, i) => (
              <Change key={i} line={line} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
