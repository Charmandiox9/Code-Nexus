"use client";

import { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { EditorState, Prec, Transaction } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { indentWithTab } from "@codemirror/commands";
import { indentUnit } from "@codemirror/language";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { rust } from "@codemirror/lang-rust";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";
import { sql, PostgreSQL } from "@codemirror/lang-sql";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { go } from "@codemirror/lang-go";
import { oneDark } from "@codemirror/theme-one-dark";

const grammars = {
  c: cpp,
  cpp,
  css,
  html,
  go,
  java,
  javascript,
  "express-node": javascript,
  python,
  "ciberseguridad-ctf": python,
  "python-cientifico": python,
  rust,
  sql: () => sql({ dialect: PostgreSQL }),
  typescript: () => javascript({ typescript: true }),
};

type Props = {
  language: string;
  label: string;
  value: string;
  readOnly?: boolean;
  onChange: (value: string) => void;
  onRun: (value: string) => void;
};

export function PracticeEditor({ language, label, value, readOnly = false, onChange, onRun }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const live = useRef({ value, onChange, onRun });
  useEffect(() => { live.current = { value, onChange, onRun }; }, [value, onChange, onRun]);

  useEffect(() => {
    if (!mount.current) return;
    const grammar = grammars[language as keyof typeof grammars];
    const width = ["javascript", "express-node", "typescript", "sql"].includes(language) ? 2 : 4;
    const editor = new EditorView({
      parent: mount.current,
      state: EditorState.create({
        doc: live.current.value,
        extensions: [
          basicSetup,
          oneDark,
          grammar ? grammar() : [],
          EditorState.tabSize.of(width),
          indentUnit.of(" ".repeat(width)),
          EditorState.readOnly.of(readOnly),
          EditorView.contentAttributes.of({ "aria-label": label, "aria-describedby": "editor-hint", spellcheck: "false" }),
          Prec.high(keymap.of([
            { key: "Mod-Enter", run: (view) => { live.current.onRun(view.state.doc.toString()); return true; } },
            ...(!readOnly ? [indentWithTab] : []),
          ])),
          EditorState.changeFilter.of((transaction) => transaction.newDoc.length <= 20_000),
          EditorView.updateListener.of((update) => {
            if (update.docChanged && !update.transactions.some((tr) => tr.annotation(Transaction.userEvent) === "external.sync")) {
              live.current.onChange(update.state.doc.toString());
            }
          }),
        ],
      }),
    });
    view.current = editor;
    return () => { editor.destroy(); view.current = null; };
  }, [label, language, readOnly]);

  useEffect(() => {
    const editor = view.current;
    if (editor && editor.state.doc.toString() !== value) {
      editor.dispatch({
        changes: { from: 0, to: editor.state.doc.length, insert: value },
        annotations: [Transaction.userEvent.of("external.sync"), Transaction.addToHistory.of(false)],
      });
    }
  }, [value]);

  return <div className="practice-code-editor" ref={mount} />;
}
