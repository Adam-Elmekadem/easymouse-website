// Generates the real, scannable QR code shown in the "Quick connect" card.
// Run: node scripts/make-qr.mjs
import QRCode from "qrcode";
import { writeFile } from "node:fs/promises";

const url = "https://easymouse.netlify.app/#builds";
const svg = await QRCode.toString(url, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 2,
  color: { dark: "#0b1440", light: "#cad9fc" },
});
await writeFile(new URL("../public/qr-download.svg", import.meta.url), svg);
console.log("public/qr-download.svg ->", url);
