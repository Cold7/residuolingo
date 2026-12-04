# residuolingo 🧬⚡

**Sistema de Aprendizaje y Entretenimiento para informáticos que creían que un *puente salino* era una obra vial.**

Una app tipo Duolingo para que un estudiante de informática aprenda la biología y la química que necesita para su tesis: aminoácidos, ácidos nucleicos, interacciones no covalentes, dinámica molecular (agua, iones, temperatura, pH), por qué no se usa mecánica cuántica, RIP-MD, comunidades Leiden y la diferencia entre *método general* y *caso de estudio (FOXA1)*.

La mascota es **Argi**, una arginina siempre cargada (+1).

## Qué tiene

- **9 unidades, 27 lecciones, 152 ejercicios y 74 tarjetas de lectura**, con analogías para informáticos ("Para informáticos" en cada tarjeta).
- **5 tipos de ejercicio**: selección múltiple, verdadero o falso, completar, ordenar y emparejar. Después de cada respuesta se muestra la explicación. Si se equivoca, el ejercicio vuelve al final de la lección.
- **Camino de lecciones** que se desbloquean en orden, con estrellas según el mejor puntaje.
- **XP, racha diaria, meta diaria** (configurable) y **liga semanal**.
- **Repaso de errores**: ejercicios cuya última respuesta fue incorrecta.
- **Glosario** con buscador (≈50 términos).
- **Registro de conexión**: mientras la pestaña está visible, el navegador avisa cada 60 s. Así se guardan los minutos por día y las sesiones de conexión (inicio y minutos).
- **Panel del profe** (`/profe`, solo para usuarios en `ADMIN_USERS`):
  - por cada alumno: si está en línea ahora, última conexión, racha, XP, minutos de hoy y de 7 días;
  - en el detalle: mapa de calor de actividad, precisión por unidad, **ejercicios que más falla** (con la respuesta correcta y si ya la corrigió), lecciones con intentos y mejor puntaje, sesiones de conexión e inicios de sesión.
  - Los profes ven todas las lecciones desbloqueadas.

## Instalarla en el celular y recordatorios diarios

La app se puede instalar como aplicación (es una PWA) y enviar un **recordatorio a las 20:00 de Chile** los días en que el alumno todavía no ha practicado. Si tenía racha, el aviso dice *"Tu racha de N días está en riesgo"*.

- **Android (Chrome):** abrir la app y, en el menú ⋮, elegir **Instalar app** o **Agregar a la pantalla principal**. Luego, en **Perfil → Recordatorios**, tocar **Activar recordatorios** y aceptar el permiso.
- **iPhone (iOS 16.4 o posterior):** abrir la app en **Safari**, tocar **Compartir → Agregar a inicio** y **abrirla desde el ícono nuevo**. Recién ahí aparece el botón **Activar recordatorios** en Perfil. En iPhone no funciona desde Safari sin instalar; es una restricción de Apple.
- Cada dispositivo se activa por separado. El botón **Enviar prueba** confirma que llegan.
- En el panel del profe aparece 🔔 junto a quienes tienen recordatorios activos.

**Cómo funciona el horario.** Vercel ejecuta `/api/cron/recordatorio` dos veces al día, a las 23:00 y a las 00:00 UTC (ver `vercel.json`). La función solo envía en la corrida en que la hora de Chile es la de `REMINDER_HOUR` (20). Como Chile cambia de horario, en verano coincide la de las 23:00 UTC y en invierno la de las 00:00 UTC. En el plan gratuito, Vercel puede ejecutar el cron en cualquier minuto dentro de esa hora, así que el aviso llega entre las 20:00 y las 20:59. Nunca se envía más de un aviso por día.

## Tecnología

Next.js 15 (App Router) + TypeScript + Tailwind CSS 4, Postgres en **Neon**, despliegue en **Vercel**. Las cuentas usan usuario y contraseña (bcrypt) con sesión en una cookie firmada (JWT, 30 días). Para registrarse hace falta un **código de invitación**.

## Publicarla en Vercel + Neon (paso a paso)

1. **Sube esta carpeta a GitHub** (repositorio privado está bien):
   ```bash
   git init && git add . && git commit -m "residuolingo"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/residuolingo.git
   git push -u origin main
   ```
2. En **vercel.com → Add New → Project**, importa el repositorio. Vercel detecta Next.js solo. *Todavía no le des Deploy.*
3. **Base de datos:** en el proyecto de Vercel, ve a **Storage → Create Database → Neon (Postgres)** y conéctala al proyecto. Esto crea la variable `DATABASE_URL` automáticamente.
4. **Variables de entorno** (Settings → Environment Variables). Agrega:

   | Variable | Valor |
   |---|---|
   | `AUTH_SECRET` | un texto aleatorio largo (por ejemplo, la salida de `openssl rand -base64 32`) |
   | `INVITE_CODE` | el código que le darás a tu alumno, por ejemplo `argi-mas-uno` |
   | `ADMIN_USERS` | tu usuario de profe, por ejemplo `profe` (varios separados por coma) |
   | `APP_TZ` | `America/Santiago` (define qué es "un día" para la racha) |

5. **Claves para los recordatorios.** En tu computador ejecuta `npx web-push generate-vapid-keys` y agrega en Vercel:

   | Variable | Valor |
   |---|---|
   | `VAPID_PUBLIC_KEY` | la *Public Key* generada |
   | `VAPID_PRIVATE_KEY` | la *Private Key* generada (no la compartas) |
   | `VAPID_SUBJECT` | `mailto:tu-correo@…` |
   | `CRON_SECRET` | un texto aleatorio largo; Vercel lo usa para llamar al cron |

   Si no configuras estas variables, la app funciona igual, solo que sin recordatorios.

6. **Crear las tablas** (una sola vez). Elige una opción:
   - En la consola de Neon, abre **SQL Editor**, pega el contenido de `db/schema.sql` y ejecútalo.
   - O, desde tu computador: `DATABASE_URL="(la de Neon)" npm run db:setup`.

   El script es idempotente: se puede correr de nuevo sin perder datos. **Si ya tenías la app funcionando, vuelve a ejecutarlo**: agrega la tabla de recordatorios sin tocar lo existente.
7. **Deploy.**
8. Entra a la URL, **crea tu cuenta** con el usuario que pusiste en `ADMIN_USERS` y el código de invitación. Después pásale la URL y el código a tu alumno para que cree la suya.

Si después cambias `ADMIN_USERS`, el rol se actualiza la próxima vez que esa persona inicie sesión.

## Correrla en tu computador

```bash
npm install
cp .env.example .env.local      # y completa los valores (puede ser la misma base de Neon)
npm run db:setup                # crea las tablas
npm run dev                     # http://localhost:3000
```

## Cómo se calculan las cosas

- **XP**: lección nueva 15 XP (+5 si es perfecta); lección repetida 8 XP (+2); repaso 10 XP (+2).
- **Puntaje de una lección**: aciertos **al primer intento** / total. Los reintentos dentro de la lección no suben el puntaje.
- **Racha**: sube 1 el primer día en que completa una lección o un repaso, si el día anterior también practicó. Si pasa un día completo sin practicar, vuelve a 0. Los días se cuentan en `APP_TZ`.
- **Minutos**: un latido cada 60 s con la pestaña visible = 1 minuto. Con dos pestañas abiertas no se cuenta doble. Una sesión se cierra tras 5 minutos sin latidos.
- **"En línea"**: hubo un latido en los últimos 2 minutos.

## Editar o agregar contenido

Todo el contenido está en `content/u1.ts` … `content/u9.ts` (y `content/glossary.ts`). Cada lección tiene `cards` (lecturas) y `exercises`. Formatos:

```ts
{ type: 'mc', prompt: '¿…?', options: ['a', 'b', 'c'], answer: 1, explain: '…' }
{ type: 'tf', prompt: 'Afirmación', answer: false, explain: '…' }
{ type: 'fill', prompt: 'Texto con ___ un hueco', options: ['x', 'y'], answer: 0, explain: '…' }
{ type: 'order', prompt: 'Ordena…', items: ['primero', 'segundo', 'tercero'], explain: '…' }
{ type: 'match', prompt: 'Une…', pairs: [['izq', 'der'], ['izq2', 'der2']], explain: '…' }
```

Los textos admiten `**negrita**`, `` `código` ``, bloques con triple comilla invertida y viñetas con `- `.

**Importante:** los IDs de los ejercicios se generan por posición (`u3-lectores-4`). Para no mezclar el historial de respuestas, **agrega ejercicios nuevos al final** de cada lista en vez de insertarlos al medio.

Después de editar, valida con:

```bash
npm run check:content
```

## Estructura

```
app/                  páginas y API (Next.js App Router)
  (app)/              páginas con menú: aprender, repaso, glosario, perfil, profe
  (juego)/            pantalla completa: lección y práctica
  api/                registro, login, latido, completar lección, meta diaria,
                      suscripción push y cron del recordatorio
  manifest.ts         manifiesto para instalarla como app
public/sw.js          service worker (recibe las notificaciones)
public/icons/         íconos de la app (Argi)
vercel.json           horarios del cron
components/           reproductor de lecciones, ejercicios, figuras SVG, Argi
content/              unidades, lecciones, ejercicios y glosario
db/schema.sql         tablas de Postgres
lib/                  conexión a la base, sesiones, consultas
scripts/              creación de tablas y validador de contenido
```
