import {
  Boxes,
  ClipboardList,
  Download,
  LayoutDashboard,
  Package,
  Tags,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Orders", icon: ClipboardList },
  { label: "Products", icon: Package },
  { label: "Categories", icon: Tags },
  { label: "Inventory", icon: Boxes },
  { label: "Customers", icon: Users },
];

const kpis = [
  { label: "Revenue", value: "₹1,24,300", delta: "+12.4%" },
  { label: "Orders", value: "318", delta: "+8.1%" },
  { label: "Customers", value: "1,204", delta: "+3.9%" },
  { label: "Avg. order", value: "₹391", delta: "+2.2%" },
];

/** Bar heights as static classes so Tailwind can see them. */
const bars = [
  "h-[35%]",
  "h-[52%]",
  "h-[44%]",
  "h-[68%]",
  "h-[58%]",
  "h-[74%]",
  "h-[62%]",
  "h-[80%]",
  "h-[71%]",
  "h-[88%]",
  "h-[76%]",
  "h-full",
];

type OrderStatus = "Delivered" | "Packed" | "Out for delivery";

const orders: { id: string; status: OrderStatus; total: string }[] = [
  { id: "#SG-1042", status: "Delivered", total: "₹412" },
  { id: "#SG-1041", status: "Out for delivery", total: "₹1,180" },
  { id: "#SG-1040", status: "Packed", total: "₹256" },
  { id: "#SG-1039", status: "Delivered", total: "₹730" },
];

const statusClassName: Record<OrderStatus, string> = {
  Delivered: "bg-success-soft text-success",
  Packed: "bg-accent-soft text-accent",
  "Out for delivery": "bg-warning-soft text-warning",
};

/** Abstract illustration of the Shalgam admin dashboard. Decorative; described for screen readers. */
export function AdminPreview() {
  return (
    <div className="flex">
      <p className="sr-only">
        Illustration of the Shalgam admin dashboard: sidebar navigation, KPI cards, an orders
        chart and a recent orders table.
      </p>
      <div aria-hidden="true" className="flex w-full">
        <aside className="hidden w-40 shrink-0 border-r border-border bg-subtle p-3 sm:block">
          <p className="px-2 text-xs font-semibold tracking-tight">Shalgam Admin</p>
          <ul className="mt-3 space-y-0.5">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px]",
                    index === 0
                      ? "bg-background font-medium text-foreground shadow-xs"
                      : "text-muted-foreground",
                  )}
                >
                  <Icon className="size-3.5" />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold tracking-tight">Dashboard</p>
            <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground">
              <Download className="size-3" />
              Export CSV
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-lg border border-border bg-card p-2.5">
                <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                  {kpi.label}
                </p>
                <p className="mt-1 text-sm font-semibold tabular-nums">{kpi.value}</p>
                <p className="mt-0.5 text-[10px] font-medium text-success tabular-nums">
                  {kpi.delta}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-2 grid gap-2 md:grid-cols-5">
            <div className="rounded-lg border border-border bg-card p-3 md:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium">Orders per day</p>
                <span className="text-[10px] text-muted-foreground">Last 12 days</span>
              </div>
              <div className="mt-3 flex h-20 items-end gap-1">
                {bars.map((height, index) => (
                  <span
                    key={index}
                    className={cn(
                      "flex-1 rounded-sm",
                      height,
                      index === bars.length - 1 ? "bg-accent" : "bg-foreground/15",
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-border bg-card md:col-span-3">
              <table className="w-full text-[11px]">
                <thead className="bg-subtle text-muted-foreground">
                  <tr>
                    <th className="px-2.5 py-1.5 text-left font-medium">Order</th>
                    <th className="hidden px-2.5 py-1.5 text-left font-medium sm:table-cell">
                      Customer
                    </th>
                    <th className="px-2.5 py-1.5 text-left font-medium">Status</th>
                    <th className="px-2.5 py-1.5 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-t border-border">
                      <td className="px-2.5 py-2 font-mono text-[10px]">{order.id}</td>
                      <td className="hidden px-2.5 py-2 sm:table-cell">
                        <span className="block h-2 w-16 rounded-full bg-foreground/10" />
                      </td>
                      <td className="px-2.5 py-2">
                        <span
                          className={cn(
                            "inline-block rounded-md px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap",
                            statusClassName[order.status],
                          )}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-2.5 py-2 text-right font-medium tabular-nums">
                        {order.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
