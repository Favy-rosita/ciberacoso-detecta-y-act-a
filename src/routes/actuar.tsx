import { createFileRoute } from "@tanstack/react-router";

import { Pagina, Actuar } from "@/components/secciones";

export const Route = createFileRoute("/actuar")({
  head: () => ({
    meta: [
      { title: "Qué hacer ante el ciberacoso | Navega Seguro" },
      { name: "description", content: "Pasos claros para actuar con calma si sufres ciberacoso." },
      { property: "og:title", content: "Qué hacer ante el ciberacoso | Navega Seguro" },
      { property: "og:description", content: "Pasos claros para actuar con calma si sufres ciberacoso." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Pagina>
      <Actuar />
    </Pagina>
  );
}
