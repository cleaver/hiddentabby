export const DEFAULT_GROUP_COLOR = "grey";

export const workspaceColors = new Map([
  ["grey", { name: "Grey", tones: ["#929aa5"] }],
  ["blue", { name: "Blue", tones: ["#61a9ff"] }],
  ["orange", { name: "Orange", tones: ["#ffa45d"] }],
  ["purple", { name: "Purple", tones: ["#b397ff"] }],
  ["yellow", { name: "Yellow", tones: ["#f1c75b"] }],
  ["green", { name: "Green", tones: ["#54c58c"] }],
  ["pink", { name: "Pink", tones: ["#f27bb7"] }],
  ["cyan", { name: "Cyan", tones: ["#51d4dc"] }],
  ["red", { name: "Red", tones: ["#ff6f73"] }],
  ["peach", { name: "Peach", tones: ["#ffd0af"] }],
  ["pistachio", { name: "Pistachio", tones: ["#c2df81"] }],
  ["mint", { name: "Mint", tones: ["#a2edce"] }],
  ["raspberry", { name: "Raspberry", tones: ["#d94680"] }],
  ["blackberry", { name: "Blackberry", tones: ["#8b679d"] }],
  ["espresso", { name: "Espresso", tones: ["#855e52"] }],
  ["peach-plum", { name: "Peach + Plum", tones: ["#ffd0af", "#79508a"] }],
  ["lemon-blueberry", { name: "Lemon + Blueberry", tones: ["#ffed86", "#526ad1"] }],
  ["mint-ink", { name: "Mint + Ink", tones: ["#a2edce", "#3d5079"] }],
  ["rose-pistachio", { name: "Rose + Pistachio", tones: ["#f487ac", "#c2df81"] }],
  ["apricot-teal", { name: "Apricot + Teal", tones: ["#ffb575", "#18877f"] }],
  ["lavender-cherry", { name: "Lavender + Cherry", tones: ["#d2b6ff", "#bd3a5b"] }],
  ["sky-tangerine", { name: "Sky + Tangerine", tones: ["#a7d8ff", "#e47738"] }],
  ["lime-grape", { name: "Lime + Grape", tones: ["#d6ec65", "#8660bd"] }],
  ["aqua-guava", { name: "Aqua + Guava", tones: ["#65dddf", "#ff8280"] }],
  ["cream-espresso", { name: "Cream + Espresso", tones: ["#ffe7b6", "#855e52"] }],
  ["pearl-forest", { name: "Pearl + Forest", tones: ["#e6e9f2", "#2e805e"] }],
  ["honey-raspberry", { name: "Honey + Raspberry", tones: ["#f4bc56", "#d94680"] }],
]);

export function nextWorkspaceColor(groups) {
  const colorCounts = new Map([...workspaceColors.keys()].map((color) => [color, 0]));
  for (const group of groups) {
    if (colorCounts.has(group.color)) {
      colorCounts.set(group.color, colorCounts.get(group.color) + 1);
    }
  }

  for (const [color, count] of colorCounts) {
    if (count === 0) return color;
  }

  let leastUsedColor = colorCounts.keys().next().value;
  for (const [color, count] of colorCounts) {
    if (count < colorCounts.get(leastUsedColor)) leastUsedColor = color;
  }
  return leastUsedColor;
}

export function workspaceColorTones(color) {
  return (workspaceColors.get(color) ?? workspaceColors.get(DEFAULT_GROUP_COLOR)).tones;
}

export function workspaceColorBackground(color) {
  const [first, second] = workspaceColorTones(color);
  return second ? `linear-gradient(135deg, ${first} 50%, ${second} 50%)` : first;
}
