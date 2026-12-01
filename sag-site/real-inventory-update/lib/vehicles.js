// TEMPORARY DATA SOURCE
// --------------------------------------------------------------------------
// Right now this file exports a hardcoded array. Once Frazer is set up and
// you have a feed URL or API key from either Frazer's Web Connector or
// Dealer Car Search's Frazer integration, replace the body of getVehicles()
// below with a real fetch() call to that feed. Every page that shows
// inventory imports from THIS file, so that's the only place that changes.
//
// AUTOMATIC VIN DECODING (works right now, no Frazer needed):
// As long as a vehicle has a real 17-character `vin`, these fields fill
// themselves in automatically from a free, no-signup government VIN
// database — you never have to type them by hand:
//   engine, drivetrain, trans (transmission), fuel
// If you DO type one of those fields in manually below, your value always
// wins over the auto-decoded one. So the only fields you ever truly need to
// type for a new vehicle are: id, stock, vin, year, make, model, price,
// miles, and type (body style — Truck/SUV/Sedan, used for the filters).
// Everything else is optional (image, description, carfaxUrl) or automatic.
// --------------------------------------------------------------------------

const VEHICLES = [
  {
    id: 1, stock: "1001", vin: "1FD8W3HT1HEC73248", year: 2017, make: "Ford", model: "F-350 Super Duty Lariat",
    price: 28995, miles: 177844, type: "Truck",
    engine: "6.7L Power Stroke V8 Turbo Diesel", drivetrain: "4WD", fuel: "Diesel", trans: "Automatic",
    photos: 12,
    description: "Crew cab Lariat with a steel flatbed, dual rear wheels, and four-wheel drive, powered by the 6.7L Power Stroke turbo diesel. Inside, the Lariat trim brings leather seating with heated and cooled front seats, power-adjustable front seats and pedals, dual-zone climate control, the Sync 3 touchscreen, and a Sony premium audio system, plus tubular side steps and a 110-volt household outlet. Ready for work, and comfortable enough for the road.",
  },
  {
    id: 2, stock: "1002", vin: "3GTU2NEC0JG169914", year: 2018, make: "GMC", model: "Sierra 1500 SLT",
    price: 23995, miles: 132434, type: "Truck", drivetrain: "4WD", fuel: "Gas",
    photos: 10,
    description: "Crew cab SLT Texas Edition with four-wheel drive. One owner, no accidents. Leather seating with heated front seats, a touchscreen radio with Apple CarPlay, a tonneau cover, and step bars. Aftermarket upgrades include a camshaft and lifters, long-tube headers, and a full exhaust system. Ask us about the modifications.",
  },
  {
    id: 3, stock: "1003", vin: "KM8NUDCC8BU162375", year: 2011, make: "Hyundai", model: "Veracruz",
    price: 2995, miles: 268453, type: "SUV", sold: true, photos: 1,
  },
  {
    id: 4, stock: "1004", vin: "1C4RJYB60R8956131", year: 2024, make: "Jeep", model: "Grand Cherokee Limited 4xe",
    price: 26995, miles: 58905, type: "SUV", drivetrain: "4WD", fuel: "Plug-in Hybrid", trans: "Automatic",
    image: "/vehicles/jeep-grand-cherokee-4xe.jpg",
    description: "Plug-in hybrid Limited with four-wheel drive. Two owners and in great shape. Leather seating with heated and cooled front seats and heated rear seats, a full panoramic sunroof, power liftgate, Apple CarPlay, a wireless charging pad, and a digital instrument cluster.",
  },
];

// HOW TO ADD A VEHICLE: copy one block above, change the values, and put your
// photos in public/vehicles/<stock>/ named 01.jpg, 02.jpg, 03.jpg ... then set
// photos: <how many>. Add  sold: true  to show the SOLD badge.
// Fields you leave out (engine, trans, drivetrain, fuel) fill in from the VIN.

const DRIVE_TYPE_MAP = {
  "4WD/4-Wheel Drive/4x4": "4WD",
  "AWD/All-Wheel Drive": "AWD",
  "FWD/Front-Wheel Drive": "FWD",
  "RWD/Rear-Wheel Drive": "RWD",
};

async function decodeVin(vin) {
  if (!vin || vin.replace(/[^A-Za-z0-9]/g, "").length !== 17) return {};
  try {
    const res = await fetch(
      `https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vin}?format=json`,
      { next: { revalidate: 86400 } } // cache a day — factory specs never change
    );
    if (!res.ok) return {};
    const data = await res.json();
    const r = data?.Results?.[0];
    if (!r) return {};

    const engineParts = [];
    if (r.DisplacementL) engineParts.push(`${parseFloat(r.DisplacementL).toFixed(1)}L`);
    if (r.EngineCylinders) engineParts.push(`${r.EngineCylinders}-Cylinder`);
    const engine = engineParts.length ? engineParts.join(" ") : undefined;

    return {
      engine,
      drivetrain: DRIVE_TYPE_MAP[r.DriveType] || (r.DriveType || undefined),
      trans: r.TransmissionStyle || undefined,
      fuel: r.FuelTypePrimary || undefined,
    };
  } catch {
    return {}; // NHTSA hiccup or bad VIN — fields just stay hidden, site keeps working
  }
}

// Swap this function's body for a real fetch() once you have a Frazer feed
// URL, e.g.:
//
// export async function getVehicles() {
//   const res = await fetch(process.env.FRAZER_FEED_URL, { next: { revalidate: 300 } });
//   const data = await res.json();
//   const list = data.vehicles.map(v => ({ ...v, /* map Frazer's field names to ours if needed */ }));
//   return Promise.all(list.map(async (v) => ({ ...(await decodeVin(v.vin)), ...v })));
// }
function withImages(v) {
  const pad = (n) => String(n).padStart(2, "0");
  const images = v.photos
    ? Array.from({ length: v.photos }, (_, i) => `/vehicles/${v.stock}/${pad(i + 1)}.jpg`)
    : v.image
    ? [v.image]
    : [];
  return { ...v, images, image: images[0] };
}

export async function getVehicles() {
  const list = await Promise.all(
    VEHICLES.map(async (v) => withImages({ ...(await decodeVin(v.vin)), ...v }))
  );
  // Sold vehicles always sit at the end of the lot
  return [...list.filter((v) => !v.sold), ...list.filter((v) => v.sold)];
}

export function estimatePayment(price, rate = 0.099, months = 60) {
  const r = rate / 12;
  return Math.round((price * r) / (1 - Math.pow(1 + r, -months)));
}

// Same pattern for staff — swap for a CMS (Airtable, Sanity, etc.) fetch
// once you want to edit this without touching code.
const TEAM = [
  { id: 1, name: "Nathan Hereford", role: "Managing Partner", initials: "NH", bio: "After five years in automotive sales, Nathan founded Southern Automotive Group with a simple goal: to provide a better car-buying experience. He brings his industry experience and passion for customer service into the dealership every day, personally working with customers and overseeing day-to-day operations to ensure every vehicle and every customer receives the attention they deserve." },
  { id: 2, name: "Paul Burns", role: "Partner", initials: "PB", bio: "Paul brings decades of business experience and leadership to Southern Automotive Group. As a founding partner, he plays an important role in the dealership's direction and long-term growth, helping ensure the business is built on strong values, sound decisions, and a commitment to serving our customers and community." },
  { id: 3, name: "Ellie Dunn", role: "Media Manager", initials: "ED", bio: "Ellie is the creative force behind Southern Automotive Group's marketing and media. With an eye for detail and a passion for great content, she keeps our brand looking sharp, and professional." },
  { id: 4, name: "Brayden Hereford", role: "Detailing Manager", initials: "BH", bio: "Brayden is a full time highschool student here in Rabun County and is a hardworking young man, however if a vehicle you come to see is not clean this is the man to complain to." },
];

export async function getTeam() {
  return TEAM;
}
