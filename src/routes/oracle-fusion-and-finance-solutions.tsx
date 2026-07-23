import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/oracle-fusion-and-finance-solutions")({
  beforeLoad: () => {
    throw redirect({ to: "/services/$slug", params: { slug: "workforce-enablement" }, replace: true });
  },
  component: () => null,
});
