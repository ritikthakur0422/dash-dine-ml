import { useEffect, useState, useSyncExternalStore } from "react";

export type User = { name: string; email: string };
type StoredUser = User & { password: string };

const USERS_KEY = "sfd_users";
const SESSION_KEY = "sfd_session";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const safeLS = (): Storage | null => (typeof window !== "undefined" ? window.localStorage : null);

function getUsers(): StoredUser[] {
  const ls = safeLS();
  if (!ls) return [];
  try {
    return JSON.parse(ls.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function setUsers(u: StoredUser[]) {
  safeLS()?.setItem(USERS_KEY, JSON.stringify(u));
}

export function getSession(): User | null {
  const ls = safeLS();
  if (!ls) return null;
  try {
    const s = ls.getItem(SESSION_KEY);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

export function signup(name: string, email: string, password: string): { ok: boolean; error?: string } {
  const e = email.trim().toLowerCase();
  const users = getUsers();
  if (users.some((u) => u.email === e)) return { ok: false, error: "Email already registered" };
  users.push({ name: name.trim(), email: e, password });
  setUsers(users);
  const session: User = { name: name.trim(), email: e };
  safeLS()?.setItem(SESSION_KEY, JSON.stringify(session));
  emit();
  return { ok: true };
}

export function login(email: string, password: string): { ok: boolean; error?: string } {
  const e = email.trim().toLowerCase();
  const user = getUsers().find((u) => u.email === e && u.password === password);
  if (!user) return { ok: false, error: "Invalid email or password" };
  const session: User = { name: user.name, email: user.email };
  safeLS()?.setItem(SESSION_KEY, JSON.stringify(session));
  emit();
  return { ok: true };
}

export function logout() {
  safeLS()?.removeItem(SESSION_KEY);
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = () => cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useAuth() {
  const user = useSyncExternalStore(
    subscribe,
    () => safeLS()?.getItem(SESSION_KEY) || null,
    () => null,
  );
  return user ? (JSON.parse(user) as User) : null;
}

// Cart & Orders per user
export type CartItem = { id: string; qty: number };
export type Order = {
  id: string;
  items: { id: string; name: string; price: number; qty: number; image: string }[];
  location: string;
  total: number;
  status: "Confirmed";
  createdAt: number;
  estimatedMin: number;
};

const cartKey = (email: string) => `sfd_cart_${email}`;
const ordersKey = (email: string) => `sfd_orders_${email}`;

export function getCart(email: string): CartItem[] {
  const ls = safeLS();
  if (!ls) return [];
  try {
    return JSON.parse(ls.getItem(cartKey(email)) || "[]");
  } catch {
    return [];
  }
}
export function setCart(email: string, items: CartItem[]) {
  safeLS()?.setItem(cartKey(email), JSON.stringify(items));
  cartListeners.forEach((l) => l());
}

const cartListeners = new Set<() => void>();
export function useCart(email: string | undefined) {
  const [, setTick] = useState(0);
  useEffect(() => {
    const cb = () => setTick((t) => t + 1);
    cartListeners.add(cb);
    return () => {
      cartListeners.delete(cb);
    };
  }, []);
  return email ? getCart(email) : [];
}

export function getOrders(email: string): Order[] {
  const ls = safeLS();
  if (!ls) return [];
  try {
    return JSON.parse(ls.getItem(ordersKey(email)) || "[]");
  } catch {
    return [];
  }
}
export function addOrder(email: string, order: Order) {
  const all = getOrders(email);
  all.unshift(order);
  safeLS()?.setItem(ordersKey(email), JSON.stringify(all));
}
