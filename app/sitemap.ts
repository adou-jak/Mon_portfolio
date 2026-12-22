import posts from "../content/articles.json";
import { projects } from "../content/profile";
import { siteOrigin } from "./origin";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "",
    ...[...projects, ...posts.filter((row) => row[4])].map((p) => p[0] + "/"),
  ].map((path) => ({
    url: siteOrigin + "/" + path,
  }));
}
