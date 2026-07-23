import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/how-hackers-break-in-common-attack-methods-explained")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "enhancing-cybersecurity-with-chatgpt" }, replace: true });
  },
  component: () => null,
});