import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useAuth, getOrders, type Order } from "@/lib/auth";
import { MapPin, CheckCircle2, Sparkles, Route as RouteIcon } from "lucide-react";

export const Route = createFileRoute("/orders")({
  component: OrdersPage,
});

function OrdersPage() {
  const user = useAuth();
  const navigate = useNavigate();
  const [hydrated, setHydrated] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (hydrated && !user) navigate({ to: "/login" });
    if (user) setOrders(getOrders(user.email));
  }, [hydrated, user, navigate]);

  if (!hydrated || !user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-3xl font-bold">Your Orders</h1>
        <p className="text-muted-foreground mt-1">{orders.length} {orders.length === 1 ? "order" : "orders"} placed</p>

        {orders.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">No orders yet.</p>
            <Link to="/" className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Order now</Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
                  <div>
                    <div className="text-xs text-muted-foreground">Order #{o.id}</div>
                    <div className="mt-1 text-sm font-medium">{new Date(o.createdAt).toLocaleString("en-IN")}</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {o.status}
                  </span>
                </div>

                <div className="mt-4 grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-2">
                    {o.items.map((i) => (
                      <div key={i.id} className="flex items-center gap-3">
                        <img src={i.image} alt={i.name} className="h-12 w-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{i.name}</div>
                          <div className="text-xs text-muted-foreground">Qty {i.qty} · ₹{i.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-primary" /> {o.location}</div>
                    <div className="text-lg font-bold">₹{o.total}</div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-semibold">
                    <Sparkles className="h-3.5 w-3.5" /> ML Insight: arriving in {o.estimatedMin} min
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 text-orange-700 px-3 py-1 text-xs font-semibold">
                    <RouteIcon className="h-3.5 w-3.5" /> Route optimized via Dijkstra + ML
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
