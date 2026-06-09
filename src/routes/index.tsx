import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { useAuth, useCart, setCart, getCart } from "@/lib/auth";
import { FOODS, CATEGORIES, type Food } from "@/lib/food-data";
import { Navbar } from "@/components/Navbar";
import { Star, Plus, Sparkles, ShoppingCart, Leaf } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartFood — ML-powered food delivery" },
      { name: "description", content: "Order food with ML-powered recommendations and predictive delivery." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const user = useAuth();
  const navigate = useNavigate();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (hydrated && !user) navigate({ to: "/login" });
  }, [hydrated, user, navigate]);

  const cart = useCart(user?.email);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [vegOnly, setVegOnly] = useState(false);

  const filtered = useMemo(() => {
    return FOODS.filter((f) => {
      if (cat !== "All" && f.category !== cat) return false;
      if (vegOnly && !f.veg) return false;
      if (search && !f.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [cat, vegOnly, search]);

  const addToCart = (id: string) => {
    if (!user) return;
    const c = getCart(user.email);
    const ex = c.find((i) => i.id === id);
    if (ex) ex.qty++;
    else c.push({ id, qty: 1 });
    setCart(user.email, c);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => {
    const f = FOODS.find((x) => x.id === i.id);
    return s + (f ? f.price * i.qty : 0);
  }, 0);

  if (!hydrated || !user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar search={search} onSearch={setSearch} />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-red-600 to-orange-500 p-8 sm:p-12 text-white shadow-lg">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80')] bg-cover bg-center" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium mb-4">
              <Sparkles className="h-3.5 w-3.5" /> ML Recommends for you
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">Hello {user.name.split(" ")[0]}, hungry?</h1>
            <p className="mt-3 text-white/90 text-base sm:text-lg max-w-lg">Our Random Forest model predicts you'll love biryani and pizza tonight — fastest routes optimized in real-time.</p>
          </div>
        </section>

        {/* Mobile search */}
        <div className="md:hidden mt-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for food..."
            className="w-full h-11 rounded-full border border-input bg-secondary/50 px-4 text-sm outline-none focus:border-primary"
          />
        </div>

        {/* Filters */}
        <div className="mt-8 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                cat === c ? "bg-primary text-primary-foreground shadow" : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {c}
            </button>
          ))}
          <div className="shrink-0 ml-2 flex items-center gap-2 rounded-full bg-secondary px-3 py-2">
            <Leaf className="h-4 w-4 text-green-600" />
            <label className="text-sm font-medium">Veg only</label>
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="h-4 w-4 accent-primary" />
          </div>
        </div>

        {/* Grid */}
        <h2 className="mt-8 text-xl font-bold">{filtered.length} items available</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((f) => <FoodCard key={f.id} food={f} onAdd={() => addToCart(f.id)} />)}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-16">No items found. Try a different search or filter.</p>
        )}
      </main>

      {/* Floating cart */}
      {cartCount > 0 && (
        <Link
          to="/cart"
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-primary-foreground font-semibold shadow-xl hover:scale-105 transition"
        >
          <ShoppingCart className="h-5 w-5" />
          <span>{cartCount} items</span>
          <span className="opacity-80">·</span>
          <span>₹{cartTotal}</span>
        </Link>
      )}
    </div>
  );
}

function FoodCard({ food, onAdd }: { food: Food; onAdd: () => void }) {
  return (
    <div className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img src={food.image} alt={food.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className={`absolute top-3 left-3 flex h-6 w-6 items-center justify-center rounded border-2 bg-white ${food.veg ? "border-green-600" : "border-red-600"}`}>
          <span className={`block h-2.5 w-2.5 rounded-full ${food.veg ? "bg-green-600" : "bg-red-600"}`} />
        </div>
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2 py-1 text-xs font-semibold">
          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" /> {food.rating}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{food.name}</h3>
          <span className="font-bold text-primary shrink-0">₹{food.price}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-1">{food.desc}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{food.deliveryMin} min delivery</span>
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition shadow-sm"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
