import Button from "@/components/ui/Button";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] items-center justify-center px-6 text-center">
      <BlueprintGrid />

      <div className="relative">
        <p className="font-mono text-xs tracking-[0.3em] text-white/50">
          ERROR / 404
        </p>

        <h1 className="mt-6 font-serif text-7xl md:text-9xl">
          Lost your way?
        </h1>

        <p className="mt-6 text-sm text-white/60">
          The address you are looking for could not
          be found.
        </p>

        <Button href="/" className="mt-8">
          Return Home
        </Button>
      </div>
    </main>
  );
}