import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/property-and-casualty-pc-it-solutions")({
  beforeLoad: () => {
    throw redirect({ to: "/services/$slug", params: { slug: "insurance-pc" }, replace: true });
  },
  component: () => null,
});
