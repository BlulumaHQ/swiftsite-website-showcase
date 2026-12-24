import { createFileRoute } from "@tanstack/react-router";
import { PreviewPage } from "@/components/PreviewPage";

// Older email links: /preview?p=<project>. New ones use /p/<business>-<code>.
export const Route = createFileRoute("/preview")({
  head: () => ({
    meta: [{ title: "Your new website — SwiftSite" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: PreviewPage,
});
