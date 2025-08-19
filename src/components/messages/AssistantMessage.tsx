"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface AssistantMessageProps {
  content: string;
}

const AssistantMessage: React.FC<AssistantMessageProps> = ({ content }) => {
  return (
    <div className="flex justify-start w-full relative group">
      <div className="bg-gray-200 text-black text-sm font-mono whitespace-pre-wrap px-4 py-3 rounded-lg rounded-bl-none w-fit max-w-full relative">
        <div className="prose max-w-none text-sm">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline"
                >
                  {children}
                </a>
              ),
              code: ({ inline, className, children, ...props }) => {
                const codeText = String(children).trim();

                if (inline) {
                  return (
                    <code className="bg-gray-800 text-green-300 px-1 py-0.5 rounded">
                      {codeText}
                    </code>
                  );
                }

                return (
                  <div className="relative my-4">
                    <SyntaxHighlighter language="javascript" style={oneDark}>
                      {codeText}
                    </SyntaxHighlighter>

                    <button
                      onClick={() => navigator.clipboard.writeText(codeText)}
                      className="absolute top-2 right-2 text-xs bg-gray-700 text-white px-2 py-1 rounded hover:bg-gray-600"
                    >
                      Copy
                    </button>
                  </div>
                );
              },
              p: ({ children }) => (
                <p className="mb-2 leading-relaxed">{children}</p>
              ),
              li: ({ children }) => (
                <li className="ml-4 list-disc">{children}</li>
              ),
              ol: ({ children }) => (
                <ol className="ml-4 list-decimal">{children}</ol>
              ),
              ul: ({ children }) => (
                <ul className="ml-4 list-disc">{children}</ul>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      </div>

      {/* Copy entire assistant message button */}
      <button
        onClick={() => navigator.clipboard.writeText(content)}
        className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition text-white bg-gray-800 hover:bg-gray-700 p-1 rounded"
        title="Copy to clipboard"
      >
        <ClipboardDocumentIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default AssistantMessage;
