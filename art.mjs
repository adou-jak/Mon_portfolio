import { feature } from "topojson-client";
import { geoOrthographic, geoPath, geoGraticule10 } from "d3-geo";
import fs from "fs";
import sharp from "sharp";
const atlas = JSON.parse(
  fs.readFileSync("node_modules/world-atlas/land-50m.json"),
);
const land = feature(atlas, atlas.objects.land);
let proj = geoOrthographic()
    .translate([500, 500])
    .scale(360)
    .rotate([-12, -12, -10])
    .precision(0.2),
  path = geoPath(proj);
let seed = 10,
  R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1800" viewBox="0 0 1000 1000"><defs><radialGradient id="sea" cx=".65" cy=".63" r=".67"><stop stop-color="#010817"/><stop offset=".65" stop-color="#031536"/><stop offset=".94" stop-color="#093d91"/><stop offset="1" stop-color="#1896ff"/></radialGradient><radialGradient id="halo"><stop offset=".65" stop-color="#007bff" stop-opacity=".65"/><stop offset=".75" stop-color="#005dff" stop-opacity=".28"/><stop offset="1" stop-color="#005aff" stop-opacity="0"/></radialGradient><radialGradient id="star"><stop stop-color="white"/><stop offset=".17" stop-color="#41eaff"/><stop offset="1" stop-color="#0472ff" stop-opacity="0"/></radialGradient></defs>';
function dot(x, y, r, c, o = 1) {
  svg +=
    '<circle cx="' +
    x.toFixed(2) +
    '" cy="' +
    y.toFixed(2) +
    '" r="' +
    r.toFixed(2) +
    '" fill="' +
    c +
    '" opacity="' +
    o.toFixed(2) +
    '"/>';
}
function line(d, c, w, o) {
  svg +=
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" opacity="' +
    o +
    '" fill="none"/>';
}
dot(500, 500, 499, "url(#halo)");
for (let i = 0; i < 850; i++)
  dot(R() * 1000, R() * 1000, R() * 1.35, "#67cfff", R() * 0.7);
dot(500, 500, 360, "url(#sea)");
line(path(geoGraticule10()), "#368aff", 0.65, 0.35);
let mask = await sharp(
  Buffer.from(
    '<svg width="1000" height="1000" xmlns="http://www.w3.org/2000/svg"><path fill="white" d="' +
      path(land) +
      '"/></svg>',
  ),
)
  .ensureAlpha()
  .raw()
  .toBuffer();
for (let lat = -85; lat <= 86; lat += 0.78)
  for (
    let lon = -100;
    lon < 125;
    lon += 0.78 / Math.cos((lat * Math.PI) / 180)
  ) {
    let [x, y] = proj([lon, lat]),
      rr = Math.hypot(x - 500, y - 500) / 360;
    if (Math.abs(lon - 12) > 90 && rr < 0.99) continue;
    let on = mask[4 * (Math.floor(x) + 1000 * Math.floor(y)) + 3] > 90;
    if (on)
      dot(
        x,
        y,
        (1.45 + R() * 0.7) * (1 - 0.45 * rr ** 5),
        R() > 0.46 ? "#38d9ff" : "#1889ff",
        0.48 + R() * 0.52,
      );
    else if (R() < 0.27) dot(x, y, 0.75, "#3288ff", R() * 0.58);
  }
svg +=
  '<circle cx="500" cy="500" r="360" fill="none" stroke="#5fcaff" stroke-width="1.6"/>';
let cities = [
  [-4, 5.34],
  [8.8, 3.75],
  [-17, 15],
  [31, 30],
  [37, -1],
  [28, -26],
  [2, 49],
  [-0.1, 51],
  [55, 25],
  [12, 42],
  [-44, -22],
  [73, 19],
  [17, 59],
  [39, 9],
  [-8, 33],
  [10, 36],
  [-63, 12],
  [48, -19],
  [15, -5],
  [3, 6],
  [31, 59],
].map((p) => proj(p));
let routes = [];
for (let [i, j, h] of [
  [0, 1, 45],
  [0, 6, 113],
  [0, 10, 144],
  [0, 4, 115],
  [1, 8, 160],
  [1, 5, 75],
  [1, 9, 108],
  [2, 7, 129],
  [2, 16, 130],
  [6, 8, 105],
  [7, 12, 60],
  [14, 3, 44],
  [3, 4, 60],
  [5, 4, 73],
  [4, 11, 145],
  [8, 11, 65],
  [5, 17, 50],
  [14, 2, 40],
  [13, 3, 32],
  [18, 5, 30],
  [6, 20, 110],
  [2, 0, 40],
  [1, 13, 42],
  [4, 17, 38],
  [16, 7, 205],
  [10, 5, 160],
]) {
  let [x, y] = cities[i],
    [a, b] = cities[j],
    d =
      "M" +
      x +
      " " +
      y +
      " Q" +
      ((x + a) / 2 + (b - y) * 0.24) +
      " " +
      ((y + b) / 2 - h) +
      " " +
      a +
      " " +
      b;
  line(d, "#128cff", 4, 0.16);
  line(d, "#67dfff", 1.3, 0.82);
  routes.push(d);
}
for (let [i, [x, y]] of cities.entries()) {
  dot(x, y, 22, "url(#star)");
  dot(x, y, i < 2 ? 7 : 4, i < 2 ? "#ff8c37" : "white");
  if (i < 2)
    svg +=
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="13" stroke="#ff8833" stroke-width="2" fill="none"/>';
}
await sharp(Buffer.from(svg + "</svg>"))
  .webp({ quality: 94 })
  .toFile("public/globe.webp");
fs.writeFileSync("app/routes.json", JSON.stringify(routes));
