"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <Button variant="ghost" size="icon" aria-label="Search products" onClick={() => setOpen(true)}>
        <Search aria-hidden="true" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-0 sm:max-w-lg">
          <DialogHeader className="p-5 pb-0 sm:p-6 sm:pb-0">
            <DialogTitle>Find a product</DialogTitle>
            <DialogDescription>Search by product name or category.</DialogDescription>
          </DialogHeader>
          <Command>
            <CommandInput aria-label="Search products" placeholder="Search products..." />
            <CommandList className="max-h-[min(55vh,24rem)] overflow-y-auto">
              <CommandEmpty>No products found.</CommandEmpty>
              <CommandGroup heading="Products">
                {products.map((product) => (
                  <CommandItem
                    key={product.slug}
                    value={`${product.name} ${product.category}`}
                    onSelect={() => {
                      router.push(product.route);
                      setOpen(false);
                    }}
                    className="min-h-12 gap-3"
                  >
                    <span className="min-w-0 flex-1 truncate">{product.name} · {product.size}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">INR {product.price}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
