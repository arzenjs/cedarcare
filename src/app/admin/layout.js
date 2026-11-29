import { requireUser } from "@/lib/access";
import PortalShell from "@/components/dashboard/PortalShell";

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }) {
  const user = await requireUser("admin");
  return <PortalShell user={user}>{children}</PortalShell>;
}
