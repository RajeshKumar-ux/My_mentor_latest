import { AlertTriangle, BookOpen, Download, ExternalLink, Lightbulb, ListChecks } from "lucide-react";
import type { TheoryContent } from "@/lib/skillhub/types";

export function TheoryPanel({ theory }: { theory: TheoryContent }) {
  return (
    <div className="h-full overflow-y-auto p-5">
      <div className="mb-5 flex items-center gap-2 text-sh-heading">
        <BookOpen className="h-4.5 w-4.5 text-sh-primary-2" />
        <h3 className="font-bold">Theory</h3>
      </div>

      <section className="mb-6">
        <h4 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sh-muted">
          <ListChecks className="h-3.5 w-3.5" /> Learning Objectives
        </h4>
        <ul className="flex flex-col gap-1.5 text-sm text-sh-body">
          {theory.objectives.map((o) => (
            <li key={o} className="flex gap-2">
              <span className="text-sh-primary-2">•</span> {o}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-6">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-sh-muted">Explanation</h4>
        <p className="text-sm leading-relaxed text-sh-body">{theory.explanation}</p>
      </section>

      {theory.codeExamples.map((ex) => (
        <section key={ex.title} className="mb-6">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-sh-muted">{ex.title}</h4>
          <pre className="overflow-x-auto rounded-xl border border-sh-border bg-black/30 p-3 font-mono text-xs text-sh-body">
            {ex.code}
          </pre>
        </section>
      ))}

      <section className="mb-6">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-sh-muted">Best Practices</h4>
        <ul className="flex flex-col gap-1.5 text-sm text-sh-body">
          {theory.bestPractices.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="text-sh-success">✓</span> {b}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-6">
        <h4 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sh-muted">
          <AlertTriangle className="h-3.5 w-3.5" /> Common Mistakes
        </h4>
        <ul className="flex flex-col gap-1.5 text-sm text-sh-body">
          {theory.commonMistakes.map((m) => (
            <li key={m} className="flex gap-2">
              <span className="text-sh-error">✗</span> {m}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-sh-muted">Resources</h4>
        <div className="flex flex-col gap-2">
          <a href={theory.notesUrl} className="flex items-center gap-1.5 text-sm text-sh-primary-2 hover:underline">
            <Download className="h-3.5 w-3.5" /> Downloadable Notes
          </a>
          {theory.referenceLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="flex items-center gap-1.5 text-sm text-sh-primary-2 hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" /> {link.label}
            </a>
          ))}
        </div>
      </section>

      <section className="mt-6 flex items-start gap-2 rounded-xl border border-sh-primary/20 bg-sh-primary/5 p-3">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sh-primary-2" />
        <p className="text-xs text-sh-body">This panel stays visible throughout the lesson — refer back anytime.</p>
      </section>
    </div>
  );
}
