import { createFileRoute } from "@tanstack/react-router";
import PrayerTimes from "@/components/prayer-times";

export const Route = createFileRoute("/prayer-old")({
  component: App,
});

function App() {
  return (
    <main className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl mt-5">
        <PrayerTimes />
      </div>
    </main>
  );
}
