import { loadContent } from "./content";
import Site from "./site";
export default async function Page() {
  return <Site items={await loadContent()} initial={-1} />;
}
