import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/building-a-security-operations-center-best-practices-for-small-and-medium-enterprises")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "pitfalls-of-diy-soc-operations" }, replace: true });
  },
  component: () => null,
});