/** Invented demo data used by both example apps. */

export type Role = "Admin" | "Editor" | "Viewer";
export type Status = "Active" | "Invited" | "Suspended";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  /** ISO date, null when the person never signed in. */
  lastSeen: string | null;
}

export interface Order {
  id: string;
  customer: string;
  status: "Paid" | "Pending" | "Refunded";
  total: number;
}

export type Range = "3m" | "6m" | "12m";
export const ranges: { value: Range; label: string }[] = [
  { value: "3m", label: "3M" },
  { value: "6m", label: "6M" },
  { value: "12m", label: "12M" },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const revenue = [18200, 19400, 22100, 21300, 24800, 26900, 26100, 28400, 31200, 30500, 34800, 38600];
const previous = [15100, 16300, 17800, 18900, 19200, 21400, 22800, 22100, 24600, 26300, 27100, 29900];
const orders = [412, 431, 498, 471, 540, 588, 569, 611, 672, 658, 741, 815];
const refunds = [14, 12, 19, 16, 15, 21, 18, 17, 20, 23, 19, 18];
const online = [262, 280, 331, 318, 372, 407, 391, 428, 470, 455, 529, 590];

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

/** Everything the overview shows for one time range, so all numbers agree. */
export function overview(range: Range) {
  const count = { "3m": 3, "6m": 6, "12m": 12 }[range];
  const last = (values: number[]) => values.slice(-count);
  const change = (sum(last(revenue)) / sum(last(previous)) - 1) * 100;
  return {
    labels: months.slice(-count),
    revenue: last(revenue),
    previous: last(previous),
    orders: last(orders),
    online: last(online),
    store: last(orders).map((value, i) => value - last(online)[i]),
    totals: {
      revenue: formatMoney(sum(last(revenue))),
      revenueChange: `${change >= 0 ? "+" : "−"}${Math.abs(change).toFixed(1)}%`,
      orders: formatNumber(sum(last(orders))),
      average: formatMoney(sum(last(revenue)) / sum(last(orders))),
      refundRate: `${((sum(last(refunds)) / sum(last(orders))) * 100).toFixed(1)}%`,
    },
  };
}

export const recentOrders: Order[] = [
  { id: "#1048", customer: "Lighthouse Books", status: "Paid", total: 248.5 },
  { id: "#1047", customer: "Pier 9 Coffee", status: "Pending", total: 1120 },
  { id: "#1046", customer: "Northwind Sails", status: "Paid", total: 86.9 },
  { id: "#1045", customer: "Tidal Studio", status: "Refunded", total: 312 },
  { id: "#1044", customer: "Anchor & Oak", status: "Paid", total: 540.25 },
];

export const initialUsers: User[] = [
  ["Mara Lindqvist", "Admin", "Active", "2026-12-21"],
  ["Jonas Okafor", "Editor", "Active", "2026-12-20"],
  ["Priya Raman", "Viewer", "Invited", null],
  ["Tom Baskerville", "Editor", "Active", "2026-12-18"],
  ["Elif Demir", "Admin", "Active", "2026-12-21"],
  ["Noah Vermeer", "Viewer", "Suspended", "2026-09-02"],
  ["Sofia Marchetti", "Editor", "Active", "2026-12-15"],
  ["Kenji Morita", "Viewer", "Active", "2026-12-11"],
  ["Hannah Weiss", "Viewer", "Invited", null],
  ["Lucas Ferreira", "Editor", "Active", "2026-11-28"],
  ["Amina Yusuf", "Viewer", "Active", "2026-12-19"],
  ["Oskar Nyman", "Viewer", "Suspended", "2026-08-14"],
].map(([name, role, status, lastSeen], i) => ({
  id: i + 1,
  name: name as string,
  email: `${(name as string).split(" ")[0].toLowerCase()}@example.com`,
  role: role as Role,
  status: status as Status,
  lastSeen: lastSeen as string | null,
}));

export const roles: Role[] = ["Admin", "Editor", "Viewer"];

export const statusTone = {
  Active: "success",
  Invited: "info",
  Suspended: "danger",
  Paid: "success",
  Pending: "warning",
  Refunded: "neutral",
} as const;

export function filterUsers(users: User[], search: string, role: string): User[] {
  const term = search.trim().toLowerCase();
  return users.filter(
    (user) => (!role || user.role === role) && (!term || `${user.name} ${user.email}`.toLowerCase().includes(term)),
  );
}

/** Returns an error message, or an empty string when the invitation can be sent. */
export function checkInvite(email: string, users: User[]): string {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  if (users.some((user) => user.email === email.toLowerCase())) return "This person already has access.";
  return "";
}

export function invitedUser(email: string, role: Role, users: User[]): User {
  const id = Math.max(0, ...users.map((user) => user.id)) + 1;
  return { id, name: email.split("@")[0], email: email.toLowerCase(), role, status: "Invited", lastSeen: null };
}

export const formatNumber = (value: number) => value.toLocaleString("en-US");
export const formatMoney = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: value < 1000 ? 2 : 0 });
export const formatAxisMoney = (value: number) => (value === 0 ? "$0" : `$${value / 1000}K`);
export const formatDate = (iso: string | null) =>
  iso ? new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Never";
