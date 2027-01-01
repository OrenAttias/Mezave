// Quick entry to the home inventory page. The widget holds no inventory data: each tile opens 1 part of the page.
const PAGE = "https://claude.ai/artifact/REPLACE_WITH_YOUR_PAGE";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const GROUND = { light: "#6B2AA0", dark: "#451B69" }, WELL = { light: "#571F84", dark: "#331150" }, INK = "#FFFFFF", ACCENT = "#FFC9E1", DEEP = "#3D1260";

// A drawer of the fridge: an icon over its name, all of it opens the page there.
const drawer = (hash, icon, name, o = {}) => {
  const { lead, font = 15, size = 17, ...box } = o, color = lead ? DEEP : INK;
  return Link(PAGE + hash, VStack({ spacing: lead ? 8 : 6, ...FULL, background: lead ? ACCENT : WELL, cornerRadius: 16, ...box },
    Icon(icon, { font: size, style: lead ? "duotone" : "regular", fill: lead ? "#F27FB5" : undefined, color, accentable: !!lead }),
    Text(name, { font, weight: lead ? "bold" : "semibold", color, lineLimit: 1, minScale: 0.8 })));
};
const eat = o => drawer("#eat", "fork-knife", "מה אכלתי", { lead: true, ...o });
const receipt = (name, o) => drawer("#receipt", "receipt", name, o);
const shopping = (name, o) => drawer("#shopping", "shopping-cart", name, o);
const stats = o => drawer("#stats", "chart-bar", "נתונים", o);
const everything = (name, o) => drawer("", "package", name, o);
const row = (...kids) => HStack({ spacing: 8, ...FULL }, kids);
const title = () => Text("המלאי של הבית", { font: 17, weight: "semibold", color: INK, height: 24, lineLimit: 1 });
const places = () => [["#pantry", "jar", "מזווה"], ["#fridge", "egg", "מקרר"], ["#freezer", "snowflake", "מקפיא"], ["#drinks", "drop", "שתייה"], ["#household", "broom", "לבית"]]
  .map(([hash, icon, name]) => drawer(hash, icon, name, { font: 13 }));

widget = {
  layout: 2,
  initialState: {},
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const f = ctx.family, root = { containerBackground: { linear: [GROUND, GROUND] }, tint: ACCENT, color: INK, design: "rounded", spacing: 8, ...FULL };
    if (f === "small") return VStack(root, eat({ font: 17, size: 28 }), HStack({ spacing: 8, height: 54, maxWidth: "infinity" }, receipt("קנייה", { font: 13, spacing: 4 }), shopping("לקנות", { font: 13, spacing: 4 })));
    if (f === "medium") return HStack(root, eat({ font: 20, size: 34 }), VStack({ spacing: 8, ...FULL }, row(receipt("קנייה"), shopping("לקנות")), row(stats(), everything("הכול"))));
    const lead = h => HStack({ height: h, maxWidth: "infinity" }, eat({ font: 28, size: 48 }));
    const rest = [row(receipt("הוספת קנייה"), shopping("מה לקנות")), row(stats(), everything("כל המלאי"))];
    if (f === "large") return VStack(root, title(), lead(126), rest);
    if (f === "extraLarge") return VStack(root, title(), lead(168), rest, HStack({ spacing: 8, height: 80, maxWidth: "infinity" }, places()));
    return HStack({ ...root, spacing: 24 },
      VStack({ spacing: 8, ...FULL }, title(), eat({ font: 34, size: 48 })),
      VStack({ spacing: 8, ...FULL }, rest, HStack({ spacing: 8, height: 86, maxWidth: "infinity" }, places())));
  },
};
