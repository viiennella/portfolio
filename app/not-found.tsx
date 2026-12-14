import { Bow } from "@/components/decor/Bow";
import { Footer } from "@/components/sections/Footer";
import { TopBar } from "@/components/sections/TopBar";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <TopBar />
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-24 text-center sm:px-10">
        <Bow size={110} />
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-cherry">
          (404) Archive Notice
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.02em] text-ink sm:text-7xl">
          This page has been <span className="italic">retired</span> from the
          collection.
        </h1>

        <div className="mt-9">
          <ButtonLink href="/projects" variant="primary" size="md">
            Back to the collection
          </ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
