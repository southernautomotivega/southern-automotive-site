// Builds each vehicle's CARFAX report link from its VIN, using the dealer
// partner link from the CARFAX dashboard. Nothing to type per car — add a
// vehicle with a real 17-character VIN and its Carfax button appears.
// (To override for one car, set carfaxUrl: "..." on that vehicle.)
export function carfaxLink(v) {
  if (v.carfaxUrl) return v.carfaxUrl;
  const vin = (v.vin || "").trim();
  if (vin.length !== 17) return null;
  return `https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`;
}
