// The money format the admin panel uses.
//
// The storefront has its own formatting in src/lib/storefront.js; this one is
// here for the admin screens, which show the same numbers as the shop.

let currencySymbol = "Rs.";

export const setCurrency = (value: string) => {
  currencySymbol = value.trim() || "Rs.";
};

export const money = (n: number) => {
  const override =
    typeof window === "undefined" ? null : window.localStorage.getItem("sofaone-currency");
  const symbol = override || currencySymbol;
  if (symbol === "USD") {
    return `$ ${(n / 133).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `${symbol} ${Math.round(n).toLocaleString("en-NP")}`;
};
