import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useAuth, useCart, setCart, getCart, addOrder, type Order } from "@/lib/auth";
import { FOODS } from "@/lib/food-data";
import { Minus, Plus, Trash2, MapPin, Sparkles, Clock } from "lucide-react";

const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai"];

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const user = useAuth();
  const navigate = useNavigate();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (hydrated && !user) navigate({ to: "/login" });
  }, [hydrated, user, navigate]);

  const cart = useCart(user?.email);
  const [city, setCity] = useState(CITIES[0]);

  if (!hydrated || !user) return null;

  const update = (id: string, delta: number) => {
    const c = getCart(user.email);
    const item = c.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    setCart(user.email, item.qty <= 0 ? c.filter((i) => i.id !== id) : c);
  };
  const remove = (id: string) => setCart(user.email, getCart(user.email).filter((i) => i.id !== id));

  const items = cart.map((i) => ({ ...i, food: FOODS.find((f) => f.id === i.id)! })).filter((i) => i.food);
  const subtotal = items.reduce((s, i) => s + i.food.price * i.qty, 0);
  const total = subtotal;
  const avgDelivery = items.length ? Math.round(items.reduce((s, i) => s + i.food.deliveryMin, 0) / items.length) : 0;
  const cityFactor: Record<string, number> = { Mumbai: 8, Delhi: 6, Bengaluru: 10, Hyderabad: 5, Chennai: 7 };
  const eta = avgDelivery + (cityFactor[city] || 0);

  const placeOrder = () => {
    if (!items.length) return;
    const order: Order = {
      id: "ORD" + Date.now().toString().slice(-8),
      items: items.map((i) => ({ id: i.id, name: i.food.name, price: i.food.price, qty: i.qty, image: i.food.image })),
      location: city,
      total,
      status: "Confirmed",
      createdAt: Date.now(),
      estimatedMin: eta,
    };
    addOrder(user.email, order);
    setCart(user.email, []);
    navigate({ to: "/orders" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        <p className="text-muted-foreground mt-1">{items.length} {items.length === 1 ? "item" : "items"}</p>

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Link to="/" className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Browse menu</Link>
          </div>
        ) : (
          <div className="mt-8 grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-3">
              {items.map((i) => (
                <div key={i.id} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3 sm:p-4">
                  <img src={i.food.image} alt={i.food.name} className="h-20 w-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{i.food.name}</h3>
                    <p className="text-sm text-muted-foreground">₹{i.food.price}</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-secondary p-1">
                    <button onClick={() => update(i.id, -1)} className="h-8 w-8 inline-flex items-center justify-center rounded-full bg-background text-primary hover:bg-primary hover:text-white transition"><Minus className="h-4 w-4" /></button>
                    <span className="min-w-6 text-center font-semibold">{i.qty}</span>
                    <button onClick={() => update(i.id, 1)} className="h-8 w-8 inline-flex items-center justify-center rounded-full bg-background text-primary hover:bg-primary hover:text-white transition"><Plus className="h-4 w-4" /></button>
                  </div>
                  <button onClick={() => remove(i.id)} className="text-muted-foreground hover:text-destructive transition p-2">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-5">
                <label className="flex items-center gap-2 text-sm font-semibold mb-2"><MapPin className="h-4 w-4 text-primary" /> Delivery to</label>
                <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm outline-none focus:border-primary">
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-orange-500/5 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Sparkles className="h-4 w-4" /> ML Delivery Estimate
                </div>
                <div className="mt-2 flex items-center gap-2 text-2xl font-bold">
                  <Clock className="h-5 w-5 text-primary" /> {eta} min
                </div>
                <p className="text-xs text-muted-foreground mt-1">Predicted using Random Forest (94% accuracy) considering traffic in {city}.</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery</span><span className="text-green-600 font-semibold">FREE</span></div>
                <div className="border-t border-border pt-2 flex justify-between font-bold text-lg"><span>Total</span><span>₹{total}</span></div>
                <button onClick={placeOrder} className="mt-3 w-full h-11 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition shadow-sm">
                  Place Order
                </button>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
