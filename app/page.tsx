import { PromptBuilder } from "@/components/PromptBuilder";

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-[1200px] flex-col px-6 pb-16 pt-20 md:px-10 lg:px-20">
      <div className="pointer-events-none absolute left-1/2 top-[-180px] h-96 w-[520px] -translate-x-1/2 rounded-full bg-primary-500/30 blur-[180px]" />
      <PromptBuilder />
      <footer className="mt-16 text-center text-xs text-slate-500">
        Crafted for disciplined trading reflections. Save and revisit your
        prompt after each session.
      </footer>
    </main>
  );
}
