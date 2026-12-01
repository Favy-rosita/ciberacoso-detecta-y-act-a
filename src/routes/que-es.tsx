import { createFileRoute } from "@tanstack/react-router";

import { Pagina, QueEs } from "@/components/secciones";

export const Route = createFileRoute("/que-es")({
  head: () => ({
    meta: [
      { title: "¿Qué es el ciberacoso? | Navega Seguro" },
      { name: "description", content: "Qué es el ciberacoso y por qué es importante saber reconocerlo." },
      { property: "og:title", content: "¿Qué es el ciberacoso? | Navega Seguro" },
      { property: "og:description", content: "Qué es el ciberacoso y por qué es importante saber reconocerlo." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Pagina>
      <QueEs />
    </Pagina>
  );
}
