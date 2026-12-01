import { createFileRoute } from "@tanstack/react-router";

import { Pagina, Tipos } from "@/components/secciones";

export const Route = createFileRoute("/tipos")({
  head: () => ({
    meta: [
      { title: "Tipos de ciberacoso | Navega Seguro" },
      { name: "description", content: "Los 10 tipos principales de ciberacoso explicados con lenguaje sencillo y ejemplos." },
      { property: "og:title", content: "Tipos de ciberacoso | Navega Seguro" },
      { property: "og:description", content: "Los 10 tipos principales de ciberacoso explicados con lenguaje sencillo y ejemplos." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Pagina>
      <Tipos />
    </Pagina>
  );
}
