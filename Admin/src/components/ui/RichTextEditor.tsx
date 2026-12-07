"use client";

import { useEffect, useRef } from "react";
import {
  Bold,
  Eraser,
  Heading3,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Underline,
} from "lucide-react";

interface RichTextEditorProps {
  label: string;
  helperText?: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

const TOOLBAR_TOOLS = [
  { icon: Bold, title: "Bold", command: "bold" },
  { icon: Italic, title: "Italic", command: "italic" },
  { icon: Underline, title: "Underline", command: "underline" },
  { icon: Heading3, title: "Section Heading", command: "formatBlock", arg: "H3" },
  { icon: List, title: "Bullet List", command: "insertUnorderedList" },
  { icon: ListOrdered, title: "Numbered List", command: "insertOrderedList" },
  { icon: LinkIcon, title: "Insert Link", command: "createLink" },
  { icon: Eraser, title: "Clear Formatting", command: "removeFormat" },
] as const;

/**
 * Strips injected form controls (e.g. browser translator/IME <select> widgets) and unsafe tags.
 */
function sanitizeRichHtml(html: string): string {
  if (!html) return "";
  if (typeof window === "undefined") return html;
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.body
    .querySelectorAll("select, option, optgroup, input, textarea, button, form, script, style, iframe")
    .forEach((node) => node.remove());
  return doc.body.innerHTML;
}

/**
 * Clean WYSIWYG rich text editor that initializes cleanly without cursor jumps while typing.
 */
export function RichTextEditor({
  label,
  helperText,
  value,
  onChange,
  placeholder = "Write formatted specifications, terms, or highlights here...",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    const el = editorRef.current;
    if (!el || initializedRef.current) return;
    const clean = sanitizeRichHtml(value || "");
    el.innerHTML = clean;
    initializedRef.current = true;
    if (clean !== (value || "")) {
      onChange(clean);
    }
  }, [value, onChange]);

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      onChange(sanitizeRichHtml(editorRef.current.innerHTML));
    }
  };

  const handleToolAction = (command: string, arg?: string) => {
    if (command === "createLink") {
      const url = window.prompt("Enter URL (e.g. https://...):");
      if (url) exec("createLink", url);
      return;
    }
    exec(command, arg);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-bold uppercase text-slate-500">{label}</label>
        {helperText && <span className="text-[11px] text-slate-400">{helperText}</span>}
      </div>

      <div className="rounded-[4px] border border-[#DCE3EC] bg-white overflow-hidden focus-within:border-[#0054A6]">
        <div className="flex flex-wrap items-center gap-1 px-2.5 py-2 bg-[#F5F7FA] border-b border-[#DCE3EC]">
          {TOOLBAR_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.title}
                type="button"
                title={tool.title}
                aria-label={tool.title}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleToolAction(tool.command, "arg" in tool ? tool.arg : undefined);
                }}
                className="p-1.5 rounded-[4px] text-[#062A53] hover:bg-white hover:text-[#0054A6] border border-transparent hover:border-[#DCE3EC] transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          translate="no"
          spellCheck={false}
          data-gramm="false"
          data-lt-active="false"
          onInput={(e) => onChange(sanitizeRichHtml(e.currentTarget.innerHTML))}
          data-placeholder={placeholder}
          className="notranslate min-h-[140px] max-h-[280px] overflow-y-auto p-3.5 text-sm text-[#062A53] leading-relaxed focus:outline-none [&_select]:hidden [&_option]:hidden [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_h3]:font-bold [&_h3]:text-base [&_h3]:text-[#0054A6] [&_a]:text-[#0054A6] [&_a]:underline empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400"
        />
      </div>
    </div>
  );
}
