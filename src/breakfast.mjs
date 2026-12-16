export const TIME_SLOTS = [
  "08:30 AM",
  "08:45 AM",
  "09:00 AM",
  "09:15 AM",
  "09:30 AM",
  "09:45 AM",
  "10:00 AM",
  "10:15 AM",
  "10:30 AM",
  "Continental",
];

export const createEmptyPlate = (num) => ({
  plateNumber: num,
  plateType: "", // 'Egg' | 'Griddle'
  eggStyle: "Scrambled",
  griddleType: "Crepes",
  griddleFlavor: "No Hazelnut Spread",
  griddleToppings: [],
  sides: [],
  beverages: [],
  notes: "",
});

export function formatGriddleMain({
  griddleType,
  griddleFlavor,
  griddleToppings,
}) {
  const spread = griddleFlavor === "Hazelnut Spread" ? "Hazelnut Spread " : "";
  if (griddleToppings.length) {
    return spread + griddleType + " with " + griddleToppings.join(" & ");
  }
  return (spread || "Plain ") + griddleType;
}

export const eggStyles = [
  "Scrambled",
  "Over Easy",
  "Over Medium",
  "Over Hard",
  "Poached",
  "Hard Boiled",
];
export const griddleTypes = ["Crepes", "French Toast", "Pancakes"];

export const griddleToppings = ["Strawberries", "Banana"];
export const sideOptions = [
  "Bacon",
  "Hashbrowns",
  "Whole Wheat Toast",
  "White Toast",
];
export const bevOptions = ["Coffee", "Orange Juice", "Black Tea", "Green Tea"];

export const rooms = [
  {
    id: 1,
    name: "Bissing",
    slug: "Bissing",
    chapter: "The carpenter",
    story:
      "Look up at the gables on your way out. Justus Bissing Jr., a Hays carpenter, built this house in 1909. His workshop also turned out musical instruments.",
  },
  {
    id: 2,
    name: "Basgall",
    slug: "Basgall",
    chapter: "The family heirlooms",
    story:
      "The Basgalls cared for this house for more than eighty years. Some of the antiques you’ll see on your way to breakfast came down to us from their family.",
  },
  {
    id: 3,
    name: "Tea Rose",
    slug: "TeaRose",
    chapter: "An inn remembered",
    story:
      "Before we called it Bissing House, travelers knew this address as the Tea Rose Inn, then The Inn at 117. Your suite keeps the earlier name alive.",
  },
];
export function currentRoom(url) {
  const query = url.searchParams.getAll("room");
  const path = url.pathname.split("/").filter(Boolean);
  if (query.length > 1 || path.length > 1) return;
  const fromPath = path.length ? resolveRoom(path[0]) : undefined;
  if (!query.length) return fromPath;
  const fromQuery = resolveRoom(query[0]);
  if (path.length && fromPath !== fromQuery) return;
  return fromQuery;
}
function resolveRoom(part) {
  const normalized = part
    .toLowerCase()
    .replace(/(%20|[ _-])/g, "")
    .replace(/suite$|\.html$/g, "");
  return rooms.find(
    (r) =>
      r.slug.toLowerCase() === normalized ||
      (r.id === 3 && normalized === "tea"),
  );
}
export function makeOrder(room, date, time, plates) {
  const continental = time === "Continental";
  const lines = continental
    ? ["Continental Setup - Guest notified to check dining room and fridge."]
    : plates.map((p) => {
        const main =
          p.plateType === "Egg"
            ? "Egg Breakfast (" + p.eggStyle + ")"
            : formatGriddleMain(p);
        const notes = p.notes.trim();
        return (
          main +
          " - Sides: " +
          (p.sides.join(", ") || "No sides") +
          " | Drinks: " +
          (p.beverages.join(", ") || "No beverages") +
          (notes ? " [Special Request: " + notes + "]" : "")
        );
      });
  return {
    room_id: room.id,
    service_date: date,
    requested_time: time,
    guest_count: lines.length,
    dietary_notes: "",
    order_items: lines.map((customization_note) => ({
      menu_item_id: 1,
      quantity: 1,
      customization_note,
    })),
  };
}
export function readOrder(order) {
  const time = order.requested_time;
  if (!TIME_SLOTS.includes(time)) throw Error("Unknown time");
  const plates = [createEmptyPlate(1), createEmptyPlate(2)];
  if (time === "Continental") return { time, plates, count: 1 };
  const count = order.items.length;
  if (![1, 2].includes(count) || Number(order.guest_count || count) !== count)
    throw Error("Missing plate");
  order.items.forEach(({ item_name }, i) => {
    const parts =
      /^(.+?) - Sides: (.*?) \| Drinks: (.*?)(?: \[Special Request: ([\s\S]*)\])?$/.exec(
        item_name,
      );
    if (!parts) throw Error("Unknown order");
    const [, main, sides, drinks, notes = ""] = parts;
    const egg = main.match(/^Egg Breakfast \((.+)\)$/);
    const p = plates[i];
    Object.assign(p, {
      notes,
      sides: sides === "No sides" ? [] : sides.split(", "),
      beverages: drinks === "No beverages" ? [] : drinks.split(", "),
    });
    if (egg) Object.assign(p, { plateType: "Egg", eggStyle: egg[1] });
    else {
      p.plateType = "Griddle";
      p.griddleType = griddleTypes.find((t) => main.includes(t));
      if (main.startsWith("Hazelnut Spread"))
        p.griddleFlavor = "Hazelnut Spread";
      p.griddleToppings = main.split(" with ")[1]?.split(" & ") || [];
      if (!p.griddleType || formatGriddleMain(p) !== main)
        throw Error("Unknown breakfast");
    }
  });
  return { time, count, plates };
}
