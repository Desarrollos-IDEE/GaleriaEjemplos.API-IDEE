"use client";

import JSZip from "jszip";
import React, { useEffect, useState } from "react";

import LoadingIcon from "@/components/Helpers/LoadingIcon";
import Map from "@/components/Map/Map";
import Code from "@/components/Code/Code";
import Header from "@/components/Header/Header";

import { generateJS } from "@/utils/jsGenerator";
import { generateHTML } from "@/utils/htmlGenerator";
import { generateCSS } from "@/utils/cssGenerator";

import "./MapPage.css";

/**
 * Crea un fichero .zip con los ficheros HTML, CSS y JS y lo descarga.
 * @param {object} params
 * @param {string} params.htmlCode - El código HTML.
 * @param {string} params.cssCode - El código CSS.
 * @param {string} params.jsCode - El código JavaScript.
 * @param {boolean} params.showCSS - Si se debe incluir el CSS.
 * @param {boolean} params.showJS - Si se debe incluir el JS.
 * @param {string} params.fileName - El nombre para el fichero zip.
 */
const handleDownload = async ({ htmlCode, cssCode, jsCode, showCSS, showJS, fileName = "ejemplo" }) => {
  const zip = new JSZip();

  // Usamos DOMParser para modificar el HTML de forma segura
  const doc = new DOMParser().parseFromString(htmlCode, "text/html");

  // Añadir la etiqueta <link> para el CSS en el <head>
  if (showCSS && cssCode) {
    const head = doc.querySelector("head");
    if (head) {
      const linkTag = doc.createElement("link");
      linkTag.rel = "stylesheet";
      linkTag.href = "style.css";
      head.appendChild(linkTag);
    }
  }

  // Añadir la etiqueta <script> para el JS antes de cerrar el <body>
  if (showJS && jsCode) {
    const body = doc.querySelector("body");
    if (body) {
      const scriptTag = doc.createElement("script");
      scriptTag.src = "script.js";
      body.appendChild(scriptTag);
    }
  }

  const finalHtmlCode = `<!DOCTYPE html>\n${doc.documentElement.outerHTML}`;

  // Añadir los ficheros al zip
  zip.file("index.html", finalHtmlCode);
  if (showCSS && cssCode) zip.file("style.css", cssCode);
  if (showJS && jsCode) zip.file("script.js", jsCode);

  // Generar el .zip y disparar la descarga
  const zipContent = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(zipContent);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileName.replace(/\s+/g, '_')}.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export default function MapPage({ title, config }) {
  const [showCSS, setShowCSS] = useState(true);
  const [showJS, setShowJS] = useState(true);
  const [htmlCode, setHtmlCode] = useState("");
  const [cssCode, setCssCode] = useState("");
  const [jsCode, setJsCode] = useState("");
  const [executedCode, setExecutedCode] = useState({ html: "", css: "", js: "" });
  const [executionError, setExecutionError] = useState(null);
  const [leftWidth, setLeftWidth] = useState(40);
  const [isResizing, setIsResizing] = useState(false);


  useEffect(() => {
    if (!config) return;
    const { favicon, mapOptions, layers, plugins, customJSbefore, customJSafter, customCSS, customHTML, includeJS, includeCSS } = config;
    const showCssTab = includeCSS !== false;
    const showJsTab = includeJS !== false;
    setShowCSS(showCssTab);
    setShowJS(showJsTab);

    const html = generateHTML(favicon, plugins, customHTML, includeJS);
    const css = showCssTab ? (typeof includeCSS === 'string' ? includeCSS : generateCSS(customCSS)) : "";
    const js = showJsTab ? (typeof includeJS === 'string' ? includeJS : generateJS(mapOptions, layers, plugins, customJSbefore, customJSafter)) : "";

    setHtmlCode(html);
    setCssCode(css);
    setJsCode(js);

    setExecutedCode({ html, css, js });

  }, [config]);

  useEffect(() => {
    const handleIframeMessage = (event) => {
      if (event.data?.type !== "MAP_ERROR") return;

      setExecutionError(event.data.error || "Error desconocido en el visor");
    };

    window.addEventListener("message", handleIframeMessage);

    return () => {
      window.removeEventListener("message", handleIframeMessage);
    };
  }, []);


  const startResize = (event) => {
    event.preventDefault();
    setIsResizing(true);
  };

  useEffect(() => {

    if (!isResizing) return;


    const handleMouseMove = (event) => {
      const width = (event.clientX / window.innerWidth) * 100;
      const newWidth = Math.min(80, Math.max(20, width));

      setLeftWidth(newWidth);
    };

    const handleMouseUp = () => { setIsResizing(false); };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

  }, [isResizing]);

  const handleExecute = () => {
    setExecutionError(null);
    setExecutedCode({ html: htmlCode, css: cssCode, js: jsCode });
  };

  const handleExecutionError = (error) => {
    setExecutionError(error);
  };

  if (!config) {
    return (
      <div className="block-loader-container">
        <LoadingIcon width={256} height={256} />
      </div>
    );
  }

  return (
    <div className="page-root">
      <Header showSearch={false} title={title} />
      <div className={`page-content ${isResizing ? "is-resizing" : ""}`}>
        <section className="panel-left" style={{ width: `${leftWidth}%` }}>
          <Code
            htmlCode={htmlCode}
            cssCode={cssCode}
            jsCode={jsCode}
            onChangeHTML={setHtmlCode}
            onChangeCSS={setCssCode}
            onChangeJS={setJsCode}
            onExecute={handleExecute}
            onDownload={() => handleDownload({ htmlCode, cssCode, jsCode, showCSS, showJS, fileName: title })}
            executionError={executionError}
            showJS={showJS}
            showCSS={showCSS} />
        </section>
        <div
          className="panel-resizer"
          onMouseDown={startResize}
          title="Arrastrar para redimensionar los paneles"
        >
          <div className="resizer-handle">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <section className="panel-right">
          <Map htmlCode={executedCode.html} cssCode={executedCode.css} jsCode={executedCode.js} onExecutionError={handleExecutionError} />
        </section>
      </div>
    </div>
  );
}