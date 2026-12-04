import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Deutsche Dezimalkommas in Formeln: KaTeX setzt nach „,“ ein Leerzeichen.
 * Innerhalb von $…$ und $$…$$ wird daher „3,5“ zu „3{,}5“.
 */
export function fixMathCommas(src: string) {
  return src.replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, (m) => m.replace(/(\d),(?=\d)/g, "$1{,}"));
}

export function Markdown({ children, className, inline = false }: { children: string; className?: string; inline?: boolean }) {
  return (
    <div className={cn(inline ? "prose-makro prose-inline" : "prose-makro", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { strict: false, throwOnError: false }]]}
        components={{
          a: ({ href, children }) =>
            href && href.startsWith("/") ? (
              <Link href={href}>{children}</Link>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
          table: ({ children }) => (
            <div className="my-4 w-full overflow-x-auto">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {fixMathCommas(children)}
      </ReactMarkdown>
    </div>
  );
}

/** Einzelne Formel (LaTeX ohne $) als Blocksatz */
export function MathBlock({ latex, className }: { latex: string; className?: string }) {
  return <Markdown className={cn("formula-block", className)}>{`$$${latex}$$`}</Markdown>;
}
