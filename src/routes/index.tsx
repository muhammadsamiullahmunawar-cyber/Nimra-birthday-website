import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import characters from "@/assets/nimra-characters.png.asset.json";
import park from "@/assets/nimra-tea-park.png.asset.json";
import icecream from "@/assets/nimra-icecream-real.png.asset.json";
const Experience = lazy(() => import("@/components/birthday/Experience"));
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "For Nimra — A Birthday Story" },
      {
        name: "description",
        content:
          "Eight little moments. One beautiful celebration. A cinematic birthday story for Nimra, from Hashir.",
      },
      { property: "og:title", content: "For Nimra — A Birthday Story" },
      {
        property: "og:description",
        content: "A little magic, just for you. An interactive birthday celebration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <ClientOnly
      fallback={
        <div className="experience experience-dark loading-screen">
          A little magic is on its way…
        </div>
      }
    >
      <Suspense
        fallback={
          <div className="experience experience-dark loading-screen">
            A little magic is on its way…
          </div>
        }
      >
        <Experience characters={characters.url} memories={[park.url, icecream.url]} />
      </Suspense>
    </ClientOnly>
  );
}
