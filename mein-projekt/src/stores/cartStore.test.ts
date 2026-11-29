import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "./cartStore";
import type { Product } from "../types/products";

const hoodie: Product = {
  id: 1,
  name: "Premium Hoodie",
  description: "Test",
  price: 59.99,
  imageUrl: "/products/hoodie.svg",
  category: "Clothing",
  size: ["M", "L"],
  color: ["Black", "Gray"],
};

describe("cartStore", () => {
  beforeEach(() => {
    // Warenkorb leeren
    useCartStore.setState({ items: [] });
  });
  it("fasst dieselbe Variante zu einer Position zusammen", () => {
    // Arrange: ist schon erledigt, der Warenkorb ist leer (beforeEach)
    
    //Den Hoodie zweimal in Schwarz, Größe M hinzufügen
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().addItem(hoodie, "Black", "M");
    //Genau eine Position mit Menge 2 prüfen
    const items = useCartStore.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].quantity).toBe(2);

  });
});