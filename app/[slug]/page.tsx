import { projects } from "../../content/profile";
import posts from "../../content/articles.json";
import { loadContent } from "../content";
import Site from "../site";
export const generateStaticParams = () =>
  [...projects, ...posts].map((r) => ({ slug: String(r[0]) }));
export async function generateMetadata({ params }: any) {
  const { slug } = await params;
  return {
    robots:
      generateStaticParams().findIndex((r) => r.slug === slug) >=
      projects.length
        ? { index: false }
        : undefined,
    title:
      (await loadContent())[
        generateStaticParams().findIndex((r) => r.slug === slug)
      ][0].title + " | Adou JAK",
  };
}
export default async function Detail({ params }: any) {
  const { slug } = await params;
  return (
    <Site
      items={await loadContent()}
      initial={generateStaticParams().findIndex((r) => r.slug === slug)}
    />
  );
}
