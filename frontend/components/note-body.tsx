/**
 * 发布说明正文渲染器。
 * body 为纯文本：空行分段；以「- 」开头的连续行渲染为列表。
 * 保持简单，便于未来对接 API 返回的字符串字段。
 */
export function NoteBody({ body }: { body: string }) {
  const blocks = body.split(/\n\n+/);

  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, i) => {
        const lines = block.split("\n").filter((l) => l.trim().length > 0);
        const isList =
          lines.length > 0 && lines.every((l) => l.trim().startsWith("- "));

        if (isList) {
          return (
            <ul key={i} className="flex flex-col gap-2.5">
              {lines.map((line, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="leading-relaxed text-muted">
                    {line.replace(/^-\s+/, "")}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={i} className="leading-relaxed text-muted">
            {block}
          </p>
        );
      })}
    </div>
  );
}
