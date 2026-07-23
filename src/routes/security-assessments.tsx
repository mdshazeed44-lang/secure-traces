import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/security-assessments")({
  beforeLoad: () => {
    throw redirect({ to: "/services/$slug", params: { slug: "oracle-cloud-erp" }, replace: true });
  },
  component: () => null,
});
