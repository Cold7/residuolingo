import { requireUser } from '@/lib/auth';
import Heartbeat from '@/components/Heartbeat';

export const dynamic = 'force-dynamic';

export default async function JuegoLayout({ children }: { children: React.ReactNode }) {
  await requireUser();
  return (
    <>
      <Heartbeat />
      {children}
    </>
  );
}
