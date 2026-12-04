import { glossary } from '@/content/glossary';
import GlossaryList from '@/components/GlossaryList';

export default function GlosarioPage() {
  const items = [...glossary].sort((a, b) => a.term.localeCompare(b.term, 'es'));
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold">Glosario</h1>
      <GlossaryList items={items} />
    </div>
  );
}
