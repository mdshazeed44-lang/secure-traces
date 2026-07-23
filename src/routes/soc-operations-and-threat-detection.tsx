import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/soc-operations-and-threat-detection")({
  beforeLoad: () => {
    throw redirect({ to: "/services/$slug", params: { slug: "ot-security" }, replace: true });
  },
  component: () => null,
});
