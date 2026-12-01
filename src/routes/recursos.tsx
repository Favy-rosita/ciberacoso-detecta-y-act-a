import { createFileRoute } from "@tanstack/react-router";

import { Pagina, Recursos } from "@/components/secciones";

export const Route = createFileRoute("/recursos")({
  head: () => ({
    meta: [
      { title: "Recursos de ayuda | Navega Seguro" },
      { name: "description", content: "Sitios y líneas de ayuda para víctimas de ciberacoso." },
      { property: "og:title", content: "Recursos de ayuda | Navega Seguro" },
      { property: "og:description", content: "Sitios y líneas de ayuda para víctimas de ciberacoso." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Pagina>
      <Recursos />
    </Pagina>
  );
}
