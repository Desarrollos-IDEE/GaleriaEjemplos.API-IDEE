"use client";

import { useEffect, useRef, useState } from "react";

import { EditorView, basicSetup } from "codemirror";
import { EditorState } from "@codemirror/state";

import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";

import { oneDark } from "@codemirror/theme-one-dark";

import "./Code.css";


export default function Code({ htmlCode, cssCode, jsCode, onChangeHTML, onChangeCSS, onChangeJS, onExecute, onDownload, executionError, showJS, showCSS }) {
  const [tab, setTab] = useState(showJS ? "js" : "html");

  const editorRef = useRef(null);
  const viewRef = useRef(null);

  useEffect(() => {
    if ((tab === 'js' && !showJS) || (tab === 'css' && !showCSS)) {
      setTab('html');
    }
  }, [showJS, showCSS, tab]);

  useEffect(() => {

    if (!editorRef.current) return;

    if (viewRef.current) {
      viewRef.current.destroy();
    }

    const language = tab === "html" ? html() : tab === "css" ? css() : javascript();
    const code = tab === "html" ? htmlCode : tab === "css" ? cssCode : jsCode;
    const handleChange = { html: onChangeHTML, css: onChangeCSS, js: onChangeJS }[tab];

    const startState = EditorState.create({
      doc: code,
      extensions: [
        basicSetup,
        language,
        EditorView.lineWrapping,
        oneDark,
        EditorView.updateListener.of((update) => {
          if (update.docChanged && handleChange) {
            handleChange(update.state.doc.toString());
          }
        }),

        EditorView.theme({
          "&": { height: "100%" }, ".cm-scroller": { overflow: "auto" },
        }),

      ],

    });

    viewRef.current = new EditorView({ state: startState, parent: editorRef.current });

    return () => {
      if (viewRef.current) {
        viewRef.current.destroy();
        viewRef.current = null;
      }
    };

  }, [tab]);

  useEffect(() => {

    if (!viewRef.current) return;

    const currentValue = viewRef.current.state.doc.toString();
    const newValue = tab === "html" ? htmlCode : tab === "css" ? cssCode : jsCode;

    if (currentValue !== newValue) {
      viewRef.current.dispatch({
        changes: { from: 0, to: currentValue.length, insert: newValue },
      });
    }

  }, [htmlCode, cssCode, jsCode]);

  return (
    <div className="m-code-panel">
      <div className="m-code-header">
        <div className="m-code-tabs">
          <button className={tab === "html" ? "active" : ""} onClick={() => setTab("html")}> HTML </button>
          {showCSS && (<button className={tab === "css" ? "active" : ""} onClick={() => setTab("css")}> CSS </button>)}
          {showJS && (<button className={tab === "js" ? "active" : ""} onClick={() => setTab("js")}> JS </button>)}
        </div>
        <div className="m-code-actions">
          <button className="m-code-execute" onClick={onExecute} title="Ejecutar">
            <span className="m-code-icon icon-play" />
            <span>Ejecutar</span>
          </button>
          <button className="m-code-execute" onClick={onDownload} title="Descargar">
            <span className="m-code-icon icon-download" />
            <span>Descargar</span>
          </button>
        </div>
      </div>
      <div ref={editorRef} className="m-code-editor" />
      {executionError && (
        <div className="m-code-error">
          <pre> {executionError} </pre>
        </div>
      )}
    </div>
  );
}