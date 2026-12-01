import { createFileRoute } from "@tanstack/react-router";

import { Pagina, Prevencion } from "@/components/secciones";

export const Route = createFileRoute("/prevencion")({
  head: () => ({
    meta: [
      { title: "Cómo prevenir el ciberacoso | Navega Seguro" },
      { name: "description", content: "Consejos prácticos para protegerte y evitar ser víctima de ciberacoso." },
      { property: "og:title", content: "Cómo prevenir el ciberacoso | Navega Seguro" },
      { property: "og:description", content: "Consejos prácticos para protegerte y evitar ser víctima de ciberacoso." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Pagina>
      <Prevencion />
    </Pagina>
  );
}
