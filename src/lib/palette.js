const PALETTES = [
  ["#f0c7d8", "#c1a3de"],
  ["#d9c8f0", "#b9a3e0"],
  ["#f4ede4", "#e7ddcf"],
  ["#c9a7d8", "#9c6fb0"],
  ["#f2d3d9", "#e7a9b6"],
  ["#dcd3f0", "#b3a6e6"],
  ["#eee1d3", "#dcc7ae"],
  ["#e5ded0", "#cbb8e0"],
];

export function paletteFromSeed(seed) {
  const str = String(seed ?? "0");
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return PALETTES[hash % PALETTES.length];
}
