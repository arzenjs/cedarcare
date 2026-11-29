import { requireUser } from "@/lib/access";
import PortalShell from "@/components/dashboard/PortalShell";

// Every signed-in staff page is wrapped here, so the portal navigation is rendered once
// and unauthorized visitors are redirected to sign in before any page code runs.
export default async function StaffPortalLayout({ children }) {
  const user = await requireUser("staff");
  return <PortalShell user={user}>{children}</PortalShell>;
}
