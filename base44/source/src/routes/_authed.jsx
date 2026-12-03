import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import AppShell from "@/components/AppShell";
import { profileQuery } from "@/hooks/useProfile";

export const Route = createFileRoute("/_authed")({
  ssr: false,
  beforeLoad: async ({ context, location }) => {
    const { user } = await requireSignedIn({ context, location });
    if (location.pathname === "/bienvenue") return { user };
    const profile = await context.queryClient.ensureQueryData(profileQuery(user.id));
    if (!profile?.onboardingCompleted) throw redirect({ to: "/bienvenue", replace: true });
    return { user };
  },
  errorComponent: AuthGateError,
  component: AuthedLayout,
});

function AuthedLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}