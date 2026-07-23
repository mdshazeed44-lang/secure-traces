import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/insurance-software-development")({
  beforeLoad: () => {
    throw redirect({ to: "/services/$slug", params: { slug: "healthcare-pharmacy" }, replace: true });
  },
  component: () => null,
});
