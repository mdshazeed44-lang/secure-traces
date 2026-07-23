import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/what-is-an-mcp-gateway-and-why-getting-it-right-defines-the-ai-era")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "what-is-an-mcp-gateway" }, replace: true });
  },
  component: () => null,
});