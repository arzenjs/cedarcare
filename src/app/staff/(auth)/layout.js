export const metadata = { robots: { index: false, follow: false } };

// Sign in and invitation acceptance: no portal navigation, since there may be no session yet.
export default function StaffAuthLayout({ children }) {
  return children;
}
