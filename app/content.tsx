import fs from "node:fs";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import highlight from "rehype-highlight";
import articles from "../content/articles.json";
import { projects } from "../content/profile";
export async function loadContent() {
  return Promise.all(
    [...projects, ...articles].map(async (row, i) =>
      Promise.all(
        ["fr", "en"].map(async (lang, l) => {
          const source = fs.readFileSync(
            "content/" +
              (i < projects.length ? i : row[0]) +
              "-" +
              lang +
              ".mdx",
            "utf8",
          );
          const { default: Body } = await evaluate(
            source.replace(/^# .*\n/, ""),
            { ...runtime, rehypePlugins: [highlight] },
          );
          let index = 0;
          return {
            title:
              i < projects.length
                ? source.split("\n")[0].slice(2)
                : String(row[2 + l]),
            toc: Array.from(source.matchAll(/^## (.*)$/gm), (m) => m[1]),
            minutes: Math.ceil(source.split(/\s+/).length / 200),
            body: (
              <Body
                components={{
                  h2: ({ children }: any) => (
                    <h3 id={"part" + index++}>{children}</h3>
                  ),
                }}
              />
            ),
          };
        }),
      ),
    ),
  );
}
