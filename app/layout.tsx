import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./style.css";
const url =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://adou-jak.khakiroadrunner7.chatgpt.site";
export const metadata = {
  metadataBase: new URL(url),
  title: "KANGA Adou Jésus — Adou JAK | Systèmes, réseaux & stratégie digitale",
  description:
    "Informaticien ivoirien à Malabo, j’accompagne les organisations en Afrique et à l’international en support informatique, infrastructures réseaux et stratégie digitale.",
  keywords:
    "IT Specialist Africa, administrateur systèmes et réseaux, consultant informatique, développeur web freelance, consultant digital, transformation digitale en Afrique",
  openGraph: { title: "Adou JAK | KANGA Adou Jésus", images: ["/globe.webp"] },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "KANGA Adou Jésus",
              alternateName: "Adou JAK",
              jobTitle: "IT Specialist",
              url,
              sameAs: ["https://github.com/adou-jak"],
            }),
          }}
        />
      </body>
    </html>
  );
}
