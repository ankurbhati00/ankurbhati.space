import { Cookie, Leaf, MapPin, Milk, Plus, Search, ShoppingCart, Timer, Wheat } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Fruits & Veg", "Dairy", "Snacks", "Bakery", "Household"];

const products = [
  { name: "Bananas", detail: "1 dozen", price: "₹48", icon: Leaf, tint: "bg-success-soft" },
  { name: "Toned Milk", detail: "500 ml", price: "₹29", icon: Milk, tint: "bg-accent-soft" },
  { name: "Whole Wheat Atta", detail: "5 kg", price: "₹245", icon: Wheat, tint: "bg-warning-soft" },
  { name: "Butter Cookies", detail: "200 g", price: "₹85", icon: Cookie, tint: "bg-muted" },
];

/** Abstract illustration of the Shalgam storefront. Decorative; described for screen readers. */
export function StorefrontPreview() {
  return (
    <div className="p-3 sm:p-4">
      <p className="sr-only">
        Illustration of the Shalgam storefront: a header with search and cart, category filters
        and a product grid.
      </p>
      <div aria-hidden="true">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <span className="size-5 rounded-md bg-accent" />
            Shalgam
          </span>
          <span className="hidden items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground md:inline-flex">
            <MapPin className="size-3" />
            Sector 49, Gurugram
          </span>
          <span className="ml-auto hidden items-center gap-1 rounded-md bg-success-soft px-2 py-1 text-[11px] font-medium text-success sm:inline-flex">
            <Timer className="size-3" />
            Delivery in 12 min
          </span>
          <span className="relative ml-auto inline-flex size-8 items-center justify-center rounded-md border border-border sm:ml-0">
            <ShoppingCart className="size-3.5" />
            <span className="absolute -top-1.5 -right-1.5 grid size-4 place-items-center rounded-full bg-accent text-[9px] font-semibold text-accent-foreground">
              2
            </span>
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-md border border-border bg-subtle px-3 py-2 text-xs text-muted-foreground">
          <Search className="size-3.5" />
          Search for atta, milk, bananas…
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {categories.map((category, index) => (
            <span
              key={category}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px]",
                index === 0
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground",
              )}
            >
              {category}
            </span>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div key={product.name} className="rounded-lg border border-border bg-card p-2.5">
                <div
                  className={cn(
                    "flex aspect-[4/3] items-center justify-center rounded-md",
                    product.tint,
                  )}
                >
                  <Icon className="size-6 text-foreground/60" />
                </div>
                <p className="mt-2.5 truncate text-xs font-medium">{product.name}</p>
                <p className="text-[11px] text-muted-foreground">{product.detail}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-semibold tabular-nums">{product.price}</span>
                  <span className="inline-flex items-center gap-0.5 rounded-md border border-accent/30 bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">
                    <Plus className="size-3" />
                    ADD
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
