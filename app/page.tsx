import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { Argi } from '@/components/Argi';
import AuthForm from '@/components/AuthForm';

export default async function Home() {
  if (await getSession()) redirect('/aprender');
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col items-center justify-center gap-10 px-6 py-10 md:flex-row md:gap-16">
      <div className="max-w-md space-y-5 text-center md:text-left">
        <div className="flex justify-center md:justify-start">
          <Argi size={140} />
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-verde">residuolingo</h1>
        <p className="text-lg font-bold">
          Sistema de Aprendizaje y Entretenimiento para informáticos que creían que un <em>puente salino</em> era una obra vial.
        </p>
        <p className="text-gris">
          Aminoácidos, ADN, interacciones, dinámica molecular, RIP-MD y comunidades, en lecciones de 5 minutos. Con rachas, XP y una
          arginina que te mira fijo si no practicas.
        </p>
      </div>
      <AuthForm />
    </main>
  );
}
