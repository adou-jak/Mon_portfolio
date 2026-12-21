import { projects } from "../content/profile";
export const dynamic = "force-static";
export default function sitemap() {
  return ["", ...projects.map((p) => p[0] + "/")].map((path) => ({
    url:
      (process.env.NEXT_PUBLIC_SITE_URL ||
        "https://adou-jak.khakiroadrunner7.chatgpt.site") +
      "/" +
      path,
  }));
}
