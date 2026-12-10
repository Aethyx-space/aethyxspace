import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

/**
 * Slim bar pinned to the top of every non-admin page when an admin is signed in,
 * linking back to the admin dashboard. Adds `has-admin-bar` to <html> so fixed
 * headers (Navbar, portal banners) shift down via the --admin-bar-h variable.
 */
const AdminReturnBar = () => {
  const { isAdmin, loading, adminChecked } = useAuth();
  const { pathname } = useLocation();
  const show = !loading && adminChecked && isAdmin && !pathname.startsWith("/admin");

  useEffect(() => {
    document.documentElement.classList.toggle("has-admin-bar", show);
    return () => document.documentElement.classList.remove("has-admin-bar");
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[var(--admin-bar-h)] bg-primary text-primary-foreground text-xs tracking-widest uppercase flex items-center justify-center">
      <Link to="/admin" className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity">
        <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Admin Dashboard
      </Link>
    </div>
  );
};

export default AdminReturnBar;
