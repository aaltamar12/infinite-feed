import { Feed } from "@/components/Feed";
import { QueryProvider } from "@/components/QueryProvider";

export default function HomePage() {
  return (
    <QueryProvider>
      <main className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Feed</h1>
        <Feed />
      </main>
    </QueryProvider>
  );
}
