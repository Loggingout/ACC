// addOns: [{ name: string, price: string, hours?: number }], or null to hide the add-ons section
export const PACKAGES = [
  { name: "The Cheerful Start", includes: [ "2 hours of service", "Espresso machine service", "Professional on-site barista", "Full coffee cart setup and cleanup", "8 Flavored syrups (Classic caramel, Classic caramel sugar free, French vanilla, Vanilla bean, Vanilla bean sugar free, Classic hazelnut, Classic hazelnut sugar free, Toasted Marshmallow, and Irish Cream)", "Chai", "Hot Chocolate"], hours: 2, addOns:[{ name: "Pastry Bundle (Muffins + Danishes)", price: "Market Price"}, {name: "Glazzed Donuts", price:"Market Price"}, {name: "Seasonal Drinks (Pumpkin spice latte, Peppermint mocha, Caramel Apple latte, Gingerbread latte)", price:"Market Price"}, {name: "Additional hour", price: "$150", hours: 1} ], target: "20-40 guests", price: "$350", setup: "20 minutes", tearDown: "20 minutes" }
];

export function parsePrice(price) {
  return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(amount);
}

export function isMarketPrice(price) {
  return /market/i.test(String(price));
}

export function getPackageTotals(cateringPackage, selectedAddOnNames) {
  const addOns = (cateringPackage.addOns ?? []).filter((addOn) => selectedAddOnNames.includes(addOn.name));
  const pricedAddOns = addOns.filter((addOn) => !isMarketPrice(addOn.price));
  return {
    addOns,
    hours: cateringPackage.hours + addOns.reduce((sum, addOn) => sum + (addOn.hours ?? 0), 0),
    total: parsePrice(cateringPackage.price) + pricedAddOns.reduce((sum, addOn) => sum + parsePrice(addOn.price), 0),
    hasMarketPrice: addOns.length > pricedAddOns.length,
  };
}
