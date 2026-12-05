import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { company, shareImage } from "../data/site.js";

// Fonts are fetched only when regenerating this static image; nothing is added to the client bundle.
const fontSources = [
  { name: "Inter", weight: 400, url: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf" },
  { name: "Cormorant Garamond", weight: 500, url: "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_s06GnM.ttf" }
];
const fonts = [];
for (const { name, weight, url } of fontSources) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Cannot fetch ${name}: ${response.status}`);
  fonts.push({ name, weight, style: "normal", data: await response.arrayBuffer() });
}
const photo = `data:image/png;base64,${(await readFile("public/legacy/assets/glory-dome-aerial.png")).toString("base64")}`;
const logo = `data:image/jpeg;base64,${(await readFile("public/legacy/assets/samuel-alonge-profile.jpg")).toString("base64")}`;
const tree = h("div", { style: { width: "100%", height: "100%", display: "flex", background: "#111111", color: "#ffffff", fontFamily: "Inter" } },
  h("div", { style: { display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640, padding: "52px 56px" } },
    h("div", { style: { display: "flex", alignItems: "center", gap: 16 } },
      h("img", { src: logo, width: 52, height: 52, alt: "" }),
      h("span", { style: { fontSize: 20, letterSpacing: 3, color: "#c6a978" } }, "CRYSTAL STAIRS LTD")),
    h("div", { style: { display: "flex", flexDirection: "column" } },
      h("span", { style: { fontFamily: "Cormorant Garamond", fontWeight: 500, fontSize: 66, lineHeight: 1.04 } }, "Architecture & Project Management"),
      h("span", { style: { marginTop: 22, fontSize: 22, color: "rgba(255,255,255,0.75)" } }, "Abuja, Nigeria · Est. 1999")),
    h("span", { style: { fontSize: 15, color: "rgba(255,255,255,0.6)" } }, company.tagline)),
  h("div", { style: { display: "flex", flex: 1, alignItems: "center", justifyContent: "center", background: "#222522" } },
    h("img", { src: photo, width: 560, height: 298, alt: "", style: { objectFit: "cover" } })));
const response = new ImageResponse(tree, { width: shareImage.width, height: shareImage.height, fonts });
await mkdir("public/images", { recursive: true });
await writeFile(`public${shareImage.src}`, Buffer.from(await response.arrayBuffer()));
console.log(`Generated public${shareImage.src}: ${shareImage.width} x ${shareImage.height}`);
