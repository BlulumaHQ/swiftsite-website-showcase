import { createFileRoute } from "@tanstack/react-router";
import { PreviewPage } from "@/components/PreviewPage";

// Short preview link in client emails: /p/<business>-<code>.
export const Route = createFileRoute("/p/$slug")({
  head: () => ({
    meta: [{ title: "Your new website — SwiftSite" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: PreviewPage,
});
