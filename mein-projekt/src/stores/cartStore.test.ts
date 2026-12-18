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

    //Den Hoodie zweimal in Schwarz, Größe M hinzufügen
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().addItem(hoodie, "Black", "M");

    const items = useCartStore.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].quantity).toBe(2);
  });
  it("Dasselbe Produkt in zwei Farben ergibt zwei getrennte Positionen.", () => {
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().addItem(hoodie, "Gray", "M");

    const items = useCartStore.getState().items;
    expect(items.length).toBe(2);
    expect(items[0].quantity).toBe(1);
    expect(items[1].quantity).toBe(1);
  });
  it("verringert die Menge um 1, wenn decreaseQuantity aufgerufen wird", () => {    
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().decreaseQuantity(hoodie.id, "Black", "M");
    
    const items = useCartStore.getState().items;
    expect(items.length).toBe(1);  
    expect(items[0].quantity).toBe(1);      
  });
  it("entfernt die Position, wenn decreaseQuantity aufgerufen wird und die Menge 1 ist", () => {
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().decreaseQuantity(hoodie.id, "Black", "M");

    const items = useCartStore.getState().items;
    expect(items.length).toBe(0);
  });
  it("entfernt die Position, wenn removeItem aufgerufen wird", () => {
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().addItem(hoodie, "Black", "M");
    useCartStore.getState().addItem(hoodie, "Gray", "M"); 
    useCartStore.getState().removeItem(hoodie.id, "Black", "M");

    const items = useCartStore.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].color).toBe("Gray");
  });
});