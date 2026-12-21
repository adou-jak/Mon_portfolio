import { projects } from "../content/profile";
import { siteOrigin } from "./origin";
export const dynamic = "force-static";
export default function sitemap() {
  return ["", ...projects.map((p) => p[0] + "/")].map((path) => ({
    url: siteOrigin + "/" + path,
  }));
}
