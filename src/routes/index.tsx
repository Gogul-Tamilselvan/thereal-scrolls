import { createFileRoute } from "@tanstack/react-router";
import { ArooHome } from "../components/ArooHome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aroo Artifacts | Divine Artistry in Metal" },
      { name: "description", content: "Custom deity sculptures, sacred idols, 3D modelling, and traditional metal casting by Aroo Artifacts." },
      { property: "og:title", content: "Aroo Artifacts | Divine Artistry in Metal" },
      { property: "og:description", content: "Ancient iconography shaped through contemporary precision in brass, copper, silver, and Panchaloga." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ArooHome />;
}
