import { projects } from "../../content/profile";
import posts from "../../content/articles.json";
import { loadContent } from "../content";
import Site from "../site";
export const generateStaticParams = () =>
  [...projects, ...posts].map((r) => ({ slug: String(r[0]) }));
export async function generateMetadata({ params }: any) {
  const { slug } = await params;
  const post = posts.find((row) => row[0] === slug);
  const title =
    (await loadContent())[
      generateStaticParams().findIndex((r) => r.slug === slug)
    ][0].title + " | Adou JAK";
  if (!post?.[4]) return { title, robots: post ? { index: false } : undefined };
  const description = String(post[4]);
  return {
    title,
    description,
    openGraph: { type: "article", title, description, images: ["/globe.webp"] },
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
