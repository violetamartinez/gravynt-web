import { createFileRoute } from "@tanstack/react-router";
import Landing from "@/components/Landing";
import { I18nProvider } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: () => (
    <I18nProvider>
      <Landing />
    </I18nProvider>
  ),
  head: () => ({
    meta: [
      { title: "Gravynt — Building the next generation of digital ecosystems" },
      { name: "description", content: "Gravynt builds the infrastructure behind marketplaces, multiservice platforms and scalable digital products. Systems thinking, premium execution." },
      { property: "og:title", content: "Gravynt — Digital ecosystems infrastructure" },
      { property: "og:description", content: "Marketplaces, multiservice platforms and scalable digital products engineered for growth." },
    ],
  }),
});
