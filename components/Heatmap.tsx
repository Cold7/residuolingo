/** Mapa de calor de minutos por día (últimas N semanas), estilo GitHub. */
export function Heatmap({ today, data, weeks = 12 }: { today: string; data: { day: string; minutes: number; xp: number }[]; weeks?: number }) {
  const byDay = new Map(data.map((d) => [d.day, d]));
  const t = new Date(`${today}T00:00:00Z`);
  const dow = (t.getUTCDay() + 6) % 7; // lunes = 0
  const start = new Date(t);
  start.setUTCDate(t.getUTCDate() - dow - (weeks - 1) * 7);
  const cols: { day: string; m: number; xp: number; future: boolean }[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const x = new Date(start);
      x.setUTCDate(start.getUTCDate() + w * 7 + d);
      const key = x.toISOString().slice(0, 10);
      const rec = byDay.get(key);
      col.push({ day: key, m: rec?.minutes ?? 0, xp: rec?.xp ?? 0, future: x > t });
    }
    cols.push(col);
  }
  const color = (m: number, xp: number) => (m >= 30 ? '#58cc02' : m >= 10 ? '#8fdc5a' : m > 0 || xp > 0 ? '#c6f0a5' : '#ebedf0');
  return (
    <div>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {cols.map((col, i) => (
          <div key={i} className="flex flex-col gap-1">
            {col.map((c) => (
              <span
                key={c.day}
                title={`${c.day}: ${c.m} min, ${c.xp} XP`}
                className="h-4 w-4 rounded-[4px]"
                style={{ background: c.future ? 'transparent' : color(c.m, c.xp) }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs text-gris">
        menos
        {['#ebedf0', '#c6f0a5', '#8fdc5a', '#58cc02'].map((c) => (
          <span key={c} className="h-3 w-3 rounded-[3px]" style={{ background: c }} />
        ))}
        más (minutos conectado)
      </div>
    </div>
  );
}
