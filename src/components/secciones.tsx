import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ShieldCheck, MessageCircleWarning, Eye, MapPin, Lock, HeartCrack, UserX, VenetianMask,
  Megaphone, Video, Users, KeyRound, Settings, Ban, Camera, Phone, Heart, Save, Flag,
  Star, Wifi, ExternalLink, LifeBuoy, Lightbulb, ArrowLeft,
} from "lucide-react";

export const paginas = [
  { to: "/que-es", l: "¿Qué es?", d: "Qué es el ciberacoso y por qué importa conocerlo.", icon: Wifi },
  { to: "/tipos", l: "Tipos", d: "Las 10 formas más comunes, con ejemplos claros.", icon: Eye },
  { to: "/prevencion", l: "Prevención", d: "Consejos prácticos para cuidarte en internet.", icon: KeyRound },
  { to: "/actuar", l: "Qué hacer", d: "Pasos a seguir, con calma, si te ocurre.", icon: Flag },
  { to: "/recursos", l: "Ayuda", d: "Sitios y líneas donde pedir apoyo.", icon: LifeBuoy },
] as const;

const tipos = [
  { icon: MessageCircleWarning, t: "Ciberbullying", d: "Acoso entre iguales (muy común entre adolescentes).", e: "Insultos, burlas o amenazas repetidas en redes o chats." },
  { icon: Eye, t: "Cyberstalking", d: "Acoso persistente y obsesivo a través de internet.", e: "Seguir a alguien en todas sus redes, enviarle mensajes constantes, vigilar su actividad." },
  { icon: MapPin, t: "Doxxing", d: "Publicar información personal privada sin consentimiento.", e: "Difundir dirección, teléfono, lugar de trabajo o datos familiares." },
  { icon: Lock, t: "Sextorsión", d: "Amenazar con publicar fotos o videos íntimos a cambio de dinero o favores.", e: "“Si no me pagas, subo tus fotos”." },
  { icon: HeartCrack, t: "Revenge porn", d: "Difundir contenido sexual de una persona sin su consentimiento.", e: "Publicar fotos o videos íntimos después de una ruptura." },
  { icon: UserX, t: "Grooming", d: "Cuando un adulto se gana la confianza de un menor para abusar sexualmente.", e: "Contacto progresivo a través de redes o juegos online." },
  { icon: VenetianMask, t: "Suplantación de identidad", d: "Crearse un perfil falso haciéndose pasar por otra persona.", e: "Crear una cuenta falsa para difamar o engañar a otros." },
  { icon: Megaphone, t: "Acoso por odio (Hate speech)", d: "Ataques basados en raza, género, orientación sexual, religión, etc.", e: "Comentarios discriminatorios y ofensivos de forma reiterada." },
  { icon: Video, t: "Happy slapping", d: "Grabar una agresión física y difundirla por internet.", e: "Grabar una pelea o humillación y subirla a redes." },
  { icon: Users, t: "Exclusión digital", d: "Aislar deliberadamente a alguien de grupos o comunidades online.", e: "Expulsar a alguien de un grupo y hablar mal de esa persona." },
];

const prevenir = [
  { icon: KeyRound, t: "Contraseñas fuertes", d: "Usa contraseñas distintas y activa la verificación en dos pasos." },
  { icon: Settings, t: "Perfiles privados", d: "Revisa la privacidad de tus redes y decide quién ve lo que publicas." },
  { icon: Camera, t: "Piensa antes de compartir", d: "No envíes fotos íntimas ni datos personales: una vez en internet, es difícil borrarlo." },
  { icon: UserX, t: "Cuidado con desconocidos", d: "Desconfía de quien pide secretos, fotos o quedar en persona." },
];

const actuar = [
  { icon: Ban, t: "No respondas", d: "Responder suele alimentar al acosador. Mantén la calma." },
  { icon: Save, t: "Guarda pruebas", d: "Haz capturas de pantalla con fecha, usuario y mensajes." },
  { icon: Flag, t: "Bloquea y denuncia", d: "Usa las herramientas de la plataforma para bloquear y reportar." },
  { icon: Heart, t: "Habla con alguien", d: "Cuéntalo a una persona de confianza: familia, docentes o amistades." },
  { icon: Phone, t: "Pide ayuda profesional", d: "Si hay amenazas o delitos, acude a la policía o a líneas de ayuda de tu país." },
];

export const tonos = [
  { card: "bg-pink-soft", icon: "bg-pink text-primary-foreground" },
  { card: "bg-sky-soft", icon: "bg-sky text-foreground" },
  { card: "bg-violet-soft", icon: "bg-primary text-primary-foreground" },
  { card: "bg-sun-soft", icon: "bg-sun text-foreground" },
];

const recursos = [
  { t: "Te Protejo", d: "Línea de denuncia de contenidos y situaciones de riesgo para menores en Latinoamérica.", href: "https://www.teprotejo.org" },
  { t: "UNICEF: ciberacoso", d: "Respuestas claras sobre qué es el ciberacoso y cómo detenerlo.", href: "https://www.unicef.org/es/end-violence/ciberacoso-que-es-y-como-detenerlo" },
  { t: "PantallasAmigas", d: "Recursos y guías para un uso seguro y saludable de internet.", href: "https://www.pantallasamigas.net" },
];

export function Encabezado() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-primary">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
            <ShieldCheck className="h-5 w-5" />
            <Heart className="absolute -right-1 -top-1 h-4 w-4 fill-pink text-pink" />
          </span>
          Navega Seguro
        </Link>
        <div className="hidden gap-1 text-sm font-semibold md:flex">
          {paginas.map((p) => (
            <Link key={p.to} to={p.to} className="rounded-full px-4 py-2 text-muted-foreground transition hover:bg-violet-soft hover:text-primary" activeProps={{ className: "bg-violet-soft text-primary" }}>{p.l}</Link>
          ))}
        </div>
        <Link to="/recursos" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft md:hidden">Ayuda</Link>
      </nav>
    </header>
  );
}

export function Pie() {
  return (
    <footer className="bg-primary py-12 text-center text-primary-foreground">
      <div className="flex justify-center gap-2"><Star className="h-5 w-5 fill-sun text-sun" /><Heart className="h-5 w-5 fill-pink text-pink" /><Star className="h-5 w-5 fill-sun text-sun" /></div>
      <p className="mt-4 font-display text-2xl font-semibold">Construyamos juntos un internet más seguro</p>
      <p className="mt-2 opacity-85">En internet, el respeto también importa.</p>
    </footer>
  );
}

export function Pagina({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground">
      <Encabezado />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 pt-8">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full border-2 border-primary/30 bg-card px-5 py-2.5 font-semibold text-primary transition hover:-translate-x-0.5 hover:border-primary">
            <ArrowLeft className="h-5 w-5" /> Volver al inicio
          </Link>
        </div>
        {children}
      </main>
      <Pie />
    </div>
  );
}

export function QueEs() {
  return (
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-5">
          <Titulo eyebrow="Lo básico" title="¿Qué es el ciberacoso?" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-sky-soft p-8 shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky"><Wifi className="h-6 w-6" /></div>
              <p className="mt-5 text-lg leading-relaxed">
                El <strong className="text-primary">ciberacoso</strong> es el uso de internet, redes sociales, videojuegos o mensajes para <strong>molestar, humillar, amenazar o dañar</strong> a una persona de forma intencionada y, normalmente, repetida.
              </p>
            </div>
            <div className="rounded-3xl bg-card p-8 shadow-soft ring-1 ring-border">
              <h3 className="font-display text-xl font-semibold text-primary">¿Por qué es importante conocerlo?</h3>
              <ul className="mt-5 space-y-3">
                {["Puede ocurrir a cualquier hora y llegar a mucha gente en segundos.","Afecta la autoestima, el sueño, los estudios y la salud emocional.","Saber reconocerlo ayuda a pedir ayuda a tiempo y a apoyar a otros."].map((x) => (
                  <li key={x} className="flex gap-3"><Star className="mt-1 h-4 w-4 shrink-0 fill-sun text-sun" /><span className="text-muted-foreground">{x}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
  );
}

export function Tipos() {
  return (
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-5">
          <Titulo eyebrow="Identifícalos" title="Tipos de ciberacoso" sub="Reconocer cada forma es el primer paso para frenarla." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tipos.map(({ icon: Icon, t, d, e }, i) => {
              const c = tonos[i % tonos.length]!;
              return (
                <article key={t} className={`flex flex-col rounded-3xl p-6 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:rotate-[-0.5deg] ${c.card}`}>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${c.icon}`}><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{t}</h3>
                  <p className="mt-2 text-muted-foreground">{d}</p>
                  <p className="mt-auto pt-4"><span className="block rounded-2xl bg-card/80 p-3 text-sm"><strong className="text-primary">Ejemplo:</strong> {e}</span></p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
  );
}

export function Prevencion() {
  return (
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-5">
          <Titulo eyebrow="Cuídate" title="¿Cómo prevenirlo?" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {prevenir.map(({ icon: Icon, t, d }, i) => (
              <div key={t} className="group rounded-3xl bg-card p-6 shadow-soft ring-1 ring-border transition hover:-translate-y-1">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl transition group-hover:scale-110 ${tonos[i % 4]!.icon}`}><Icon className="h-6 w-6" /></div>
                <h4 className="mt-4 font-display text-lg font-semibold">{t}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-start gap-4 rounded-3xl bg-sun-soft p-6 ring-2 ring-sun">
            <Lightbulb className="h-7 w-7 shrink-0 text-foreground" />
            <p><strong>Consejo importante:</strong> si algo te hace sentir incómodo en internet, confía en tu instinto y aléjate. No tienes que dar explicaciones.</p>
          </div>
        </div>
      </section>
  );
}

export function Actuar() {
  return (
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-5">
          <Titulo eyebrow="Con calma" title="¿Qué hacer si ocurre?" sub="No es tu culpa. Sigue estos pasos, uno a uno." />
          <ol className="mt-10 max-w-4xl space-y-4">
            {actuar.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="flex items-start gap-4 rounded-3xl bg-sky-soft p-5 shadow-soft transition hover:translate-x-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">{i + 1}</span>
                <div className="min-w-0">
                  <h4 className="flex items-center gap-2 font-display text-lg font-semibold"><Icon className="h-5 w-5 text-pink" /> {t}</h4>
                  <p className="mt-1 text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
  );
}

export function Recursos() {
  return (
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-5">
          <Titulo eyebrow="No estás solo" title="Recursos de ayuda" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {recursos.map((r, i) => (
              <a key={r.t} href={r.href} target="_blank" rel="noopener noreferrer" className={`group flex flex-col rounded-3xl p-6 shadow-soft transition hover:-translate-y-1 ${tonos[i % 4]!.card}`}>
                <LifeBuoy className="h-8 w-8 text-primary" />
                <h3 className="mt-4 font-display text-xl font-semibold">{r.t}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.d}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary">Visitar <ExternalLink className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
              </a>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-3xl bg-pink-soft p-5">
            <Phone className="h-6 w-6 shrink-0 text-pink" />
            <p className="text-sm">Si estás en peligro, llama al número de emergencias de tu país o acude a la policía.</p>
          </div>
        </div>
      </section>
  );
}

export function Titulo({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div>
      <span className="text-sm font-bold uppercase tracking-wider text-pink">{eyebrow}</span>
      <h1 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">{title}</h1>
      {sub && <p className="mt-3 max-w-2xl text-muted-foreground">{sub}</p>}
    </div>
  );
}
