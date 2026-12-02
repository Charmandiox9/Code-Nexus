import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { isValidElement, type ReactNode } from "react";

export function CodeBlock({ code, language, showLineNumbers = true }: { code: string; language: string; showLineNumbers?: boolean }) {
  return <SyntaxHighlighter language={language} style={vscDarkPlus} showLineNumbers={showLineNumbers} customStyle={{ margin: 0, background: "transparent", fontSize: "0.875rem", padding: showLineNumbers ? undefined : "0" }}>{code}</SyntaxHighlighter>;
}

export function RichContent({ source }: { source: string }) {
  return <div className="rich-content">
    <Markdown remarkPlugins={[remarkGfm]} skipHtml components={{
      pre({ children }) {
        if (isValidElement<{ className?: string; children?: ReactNode }>(children)) {
          const language = /^language-([\w+-]+)$/.exec(children.props.className ?? "")?.[1];
          if (language && typeof children.props.children === "string") {
            return <div className="hero-terminal"><CodeBlock code={children.props.children.replace(/\n$/, "")} language={language} /></div>;
          }
        }
        return <pre>{children}</pre>;
      },
    }}>{source}</Markdown>
  </div>;
}
