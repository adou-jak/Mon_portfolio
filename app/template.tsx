import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CvProvider } from "./site";

function readCV(lang: "fr" | "en") {
  const name = "CV-Adou-JAK-" + lang + ".pdf";
  try {
    const bytes = readFileSync(join(process.cwd(), "public", name));
    if (
      !bytes.subarray(0, 1024).includes("%PDF-") ||
      !bytes.includes("%%EOF")
    ) {
      console.error("PDF invalide ou incomplet dans public/", name);
      return "";
    }
    return bytes.toString("base64");
  } catch {
    console.error("Lecture impossible dans public/", name);
    return "";
  }
}

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <CvProvider files={{ fr: readCV("fr"), en: readCV("en") }}>
      {children}
    </CvProvider>
  );
}
