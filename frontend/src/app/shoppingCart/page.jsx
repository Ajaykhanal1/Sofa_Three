import { redirect } from "next/navigation";

// The cart lives on /shoppingCartInfo — keep the old route working.
export default function ShoppingCart() {
  redirect("/shoppingCartInfo");
}
