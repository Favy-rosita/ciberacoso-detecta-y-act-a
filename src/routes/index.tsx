import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, Heart, Star, MessageCircle, Wifi, Sparkles, ArrowRight } from "lucide-react";

import { Encabezado, Pie, paginas, tonos } from "@/components/secciones";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Navega Seguro: guía sobre el ciberacoso" },
      { name: "description", content: "Qué es el ciberacoso, sus tipos con ejemplos y consejos prácticos para prevenirlo y actuar." },
      { property: "og:title", content: "Navega Seguro: guía sobre el ciberacoso" },
      { property: "og:description", content: "Qué es el ciberacoso, sus tipos con ejemplos y consejos prácticos para prevenirlo y actuar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Encabezado />

      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-sky-soft to-background" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-1.5 text-sm font-bold text-foreground">
              <Sparkles className="h-4 w-4" /> Campaña juvenil de concientización
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-6xl">
              Ciberacoso: <span className="text-primary">conócelo</span>, <span className="text-pink">prevenlo</span> y actúa
            </h1>
            <p className="mt-4 font-display text-xl font-semibold text-primary">En internet, el respeto también importa.</p>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              El ciberacoso se puede prevenir. Aprende a reconocerlo, a protegerte y a apoyar a quien lo necesita.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/tipos" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:opacity-95">Conoce los tipos</Link>
              <Link to="/prevencion" className="rounded-full border-2 border-primary/30 bg-card px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5 hover:border-primary">Cómo prevenirlo</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-4 rotate-6 rounded-[3rem] bg-pink/80" />
            <div className="absolute inset-4 flex items-center justify-center rounded-[3rem] bg-sky shadow-soft">
              <div className="flex h-44 w-44 items-center justify-center rounded-full bg-card">
                <ShieldCheck className="h-24 w-24 text-primary" strokeWidth={1.5} />
              </div>
            </div>
            <div className="animate-floaty absolute -left-2 top-6 flex items-center gap-2 rounded-2xl bg-card px-3 py-2 shadow-soft">
              <MessageCircle className="h-5 w-5 text-primary" /><span className="text-sm font-semibold">¡Tú importas!</span>
            </div>
            <div className="animate-floaty absolute -right-2 bottom-8 rounded-2xl bg-sun p-3 shadow-soft [animation-delay:1.5s]"><Lock className="h-6 w-6 text-foreground" /></div>
            <div className="animate-floaty absolute bottom-0 left-10 rounded-full bg-card p-2.5 shadow-soft [animation-delay:.8s]"><Wifi className="h-5 w-5 text-pink" /></div>
            <Star className="absolute right-6 top-0 h-7 w-7 fill-sun text-sun" />
            <Heart className="absolute -left-1 bottom-24 h-5 w-5 fill-pink text-pink" />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5">
          <span className="text-sm font-bold uppercase tracking-wider text-pink">Explora</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">¿Por dónde quieres empezar?</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paginas.map(({ to, l, d, icon: Icon }, i) => {
              const c = tonos[i % tonos.length]!;
              return (
                <Link key={to} to={to} className={`group flex flex-col rounded-3xl p-6 shadow-soft transition duration-300 hover:-translate-y-1.5 ${c.card}`}>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${c.icon}`}><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{l}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{d}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary">Abrir <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Pie />
    </div>
  );
}
