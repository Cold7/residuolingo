import { Fragment, type ReactNode } from 'react';

/** Renderiza texto con **negrita**, `código`, bloques ``` y viñetas "- ". */
function inline(text: string, key: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) return <strong key={`${key}-${i}`} className="font-extrabold">{p.slice(2, -2)}</strong>;
    if (p.startsWith('`') && p.endsWith('`'))
      return <code key={`${key}-${i}`} className="rounded bg-[#f0f0f0] px-1 py-0.5 font-mono text-[0.9em]">{p.slice(1, -1)}</code>;
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={`${key}-${i}`}>{p.slice(1, -1)}</em>;
    return <Fragment key={`${key}-${i}`}>{p}</Fragment>;
  });
}

export function Rich({ text, className = '' }: { text: string; className?: string }) {
  const blocks: ReactNode[] = [];
  const segments = text.split(/```/);
  segments.forEach((seg, si) => {
    if (si % 2 === 1) {
      blocks.push(<pre key={`c${si}`} className="codigo">{seg.replace(/^\n|\n$/g, '')}</pre>);
      return;
    }
    const paras = seg.split(/\n\n+/).filter((p) => p.trim());
    paras.forEach((para, pi) => {
      const lines = para.split('\n').filter((l) => l.trim());
      const isList = lines.every((l) => l.trim().startsWith('- '));
      const k = `${si}-${pi}`;
      if (isList) {
        blocks.push(
          <ul key={k} className="ml-1 space-y-1">
            {lines.map((l, li) => (
              <li key={li} className="flex gap-2">
                <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
                <span>{inline(l.trim().slice(2), `${k}-${li}`)}</span>
              </li>
            ))}
          </ul>,
        );
      } else {
        blocks.push(
          <p key={k}>
            {lines.map((l, li) => (
              <Fragment key={li}>
                {li > 0 && <br />}
                {inline(l, `${k}-${li}`)}
              </Fragment>
            ))}
          </p>,
        );
      }
    });
  });
  return <div className={`space-y-3 leading-relaxed ${className}`}>{blocks}</div>;
}
