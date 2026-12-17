import { SitePage } from "@/components/SitePage";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata("en");
export default function Page() {
  return <SitePage lang="en" />;
}
