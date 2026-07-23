import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/why-healthcare-is-the-biggest-target-for-cyber-attacks")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "why-healthcare-is-the-biggest-target-for-cyber-attacks" }, replace: true });
  },
  component: () => null,
});