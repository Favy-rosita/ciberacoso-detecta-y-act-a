import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck, MessageCircleWarning, Eye, MapPin, Lock, HeartCrack, UserX, VenetianMask,
  Megaphone, Video, Users, KeyRound, Settings, Ban, Camera, Phone, Heart, Save, Flag, Info,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Navega Seguro: guía sobre el ciberacoso" },
      { name: "description", content: "Qué es el ciberacoso, sus tipos con ejemplos y consejos prácticos para prevenirlo y actuar." },
    ],
  }),
  component: Index,
});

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

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#inicio" className="flex items-center gap-2 font-display text-lg font-bold">
            <ShieldCheck className="h-6 w-6 text-primary" /> Navega Seguro
          </a>
          <div className="hidden gap-6 text-sm font-medium text-muted-foreground sm:flex">
            <a href="#que-es" className="hover:text-primary">¿Qué es?</a>
            <a href="#tipos" className="hover:text-primary">Tipos</a>
            <a href="#prevencion" className="hover:text-primary">Prevención</a>
          </div>
        </nav>
      </header>

      <section id="inicio" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            <Info className="h-4 w-4" /> Guía para estar seguros en internet
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-6xl">
            Ciberacoso: <span className="text-primary">conócelo</span>, prevénlo y actúa
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Internet es un espacio para aprender y conectar. Aquí descubrirás cómo reconocer el acoso en línea y qué hacer para protegerte a ti y a los demás.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#tipos" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-md transition hover:opacity-90">Ver tipos de ciberacoso</a>
            <a href="#prevencion" className="rounded-full border border-border bg-card px-6 py-3 font-semibold transition hover:bg-secondary">Cómo prevenirlo</a>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute inset-0 rounded-[3rem] bg-secondary rotate-6" />
          <div className="absolute inset-0 flex items-center justify-center rounded-[3rem] bg-accent">
            <ShieldCheck className="h-40 w-40 text-primary" strokeWidth={1.25} />
          </div>
          <div className="absolute -left-4 top-8 rounded-2xl bg-card p-3 shadow-lg"><Lock className="h-7 w-7 text-primary" /></div>
          <div className="absolute -right-3 bottom-10 rounded-2xl bg-card p-3 shadow-lg"><Heart className="h-7 w-7 text-primary" /></div>
        </div>
      </section>

      <section id="que-es" className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">¿Qué es el ciberacoso?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-card p-8 shadow-sm">
              <p className="text-lg leading-relaxed">
                El <strong>ciberacoso</strong> es el uso de internet, redes sociales, videojuegos o mensajes para <strong>molestar, humillar, amenazar o dañar</strong> a una persona de forma intencionada y, normalmente, repetida.
              </p>
            </div>
            <div className="rounded-3xl bg-card p-8 shadow-sm">
              <h3 className="font-display text-xl font-semibold">¿Por qué es importante conocerlo?</h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>• Puede ocurrir a cualquier hora y llegar a mucha gente en segundos.</li>
                <li>• Afecta la autoestima, el sueño, los estudios y la salud emocional.</li>
                <li>• Saber reconocerlo ayuda a pedir ayuda a tiempo y a apoyar a otros.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="tipos" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Principales tipos de ciberacoso</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Reconocer cada forma es el primer paso para frenarla.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tipos.map(({ icon: Icon, t, d, e }) => (
            <article key={t} className="flex flex-col rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
              <p className="mt-4 rounded-2xl bg-secondary p-3 text-sm"><strong>Ejemplo:</strong> {e}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="prevencion" className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Prevención</h2>
          <h3 className="mt-10 font-display text-2xl font-semibold">Consejos para evitar ser víctima</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {prevenir.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-3xl bg-card p-6 shadow-sm">
                <Icon className="h-8 w-8 text-primary" />
                <h4 className="mt-3 font-semibold">{t}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-14 font-display text-2xl font-semibold">¿Qué hacer si ocurre?</h3>
          <ol className="mt-6 space-y-4">
            {actuar.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="flex items-start gap-4 rounded-3xl bg-card p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{i + 1}</span>
                <div className="min-w-0">
                  <h4 className="flex items-center gap-2 font-semibold"><Icon className="h-5 w-5 text-primary" /> {t}</h4>
                  <p className="mt-1 text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-muted-foreground">
        <ShieldCheck className="mx-auto mb-2 h-6 w-6 text-primary" />
        No estás solo. Pedir ayuda es un acto de valentía.
      </footer>
    </div>
  );
}
