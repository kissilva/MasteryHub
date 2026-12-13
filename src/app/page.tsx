import { LEARNING_TRACKS } from "@/tracks";
import { readProgressStore } from "@/lib/storage";
import { MasteryHubApp } from "@/components/MasteryHubApp";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialStore = await readProgressStore();

  return (
    <MasteryHubApp tracks={LEARNING_TRACKS} initialStore={initialStore} />
  );
}
