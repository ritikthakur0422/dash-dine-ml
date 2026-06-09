import { Link, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingCart, BarChart3, LogOut, UtensilsCrossed } from "lucide-react";
import { useAuth, useCart, logout } from "@/lib/auth";

export function Navbar({
  search,
  onSearch,
}: {
  search?: string;
  onSearch?: (v: string) => void;
}) {
  const user = useAuth();
  const cart = useCart(user?.email);
  const navigate = useNavigate();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <UtensilsCrossed className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">SmartFood</span>
        </Link>

        {onSearch && (
          <div className="relative flex-1 max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={search ?? ""}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search for food..."
              className="w-full h-10 rounded-full border border-input bg-secondary/50 pl-10 pr-4 text-sm outline-none focus:border-primary transition"
            />
          </div>
        )}

        <div className="flex-1 md:flex-none" />

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/analytics"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary transition"
          >
            <BarChart3 className="h-4 w-4" /> View Analytics
          </Link>
          <Link to="/orders" className="hidden sm:inline-flex rounded-full px-3 py-2 text-sm font-medium hover:bg-secondary">
            Orders
          </Link>
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-1.5 rounded-full bg-primary px-3 sm:px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition shadow-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white text-primary text-xs font-bold px-1.5">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-2 pl-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-orange-500 text-white font-semibold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="hidden md:inline text-sm font-medium">{user.name}</span>
              <button
                onClick={() => {
                  logout();
                  navigate({ to: "/login" });
                }}
                title="Logout"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="rounded-full px-3 py-2 text-sm font-medium hover:bg-secondary">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
