import React from "react";
import { FileCode, Download, Copy, Code2, Globe, Share2 } from "lucide-react";
import useBuilderStore from "../store/builderStore";
import {
  generatePageFile,
  downloadFile,
  createIframeEmbed,
  createScriptEmbed,
} from "../utils/exporter";

export default function ExportPanel() {
  const elements = useBuilderStore((s) => s.elements);

  const handleDownloadCombined = () => {
    const { fullHtml } = generatePageFile(elements, { title: "My Exported Page" });
    downloadFile("exported-page.html", fullHtml, "text/html");
  };

  const handleCopyIframe = async () => {
    const { fullHtml } = generatePageFile(elements);
    const snippet = createIframeEmbed(fullHtml);
    await navigator.clipboard.writeText(snippet);
    alert("✅ iframe embed code copied!");
  };

  const handleCopyScript = async () => {
    const { fullHtml } = generatePageFile(elements);
    const snippet = createScriptEmbed(fullHtml);
    await navigator.clipboard.writeText(snippet);
    alert("✅ Script embed code copied!");
  };

  return (
    <div className="bg-linear-to-b from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-2xl border border-gray-700 p-5 shadow-lg space-y-5 transition-all duration-300">
      <div className="flex items-center gap-2 border-b border-gray-700 pb-3">
        <FileCode size={20} className="text-indigo-400" />
        <h4 className="font-semibold text-sm text-gray-200 uppercase tracking-wide">
          Export & Embed Options
        </h4>
      </div>

      <div className="space-y-3">
        <button
          onClick={handleDownloadCombined}
          className="group relative w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition-all shadow-md hover:shadow-indigo-500/25"
        >
          <Download size={18} className="group-hover:scale-110 transition" />
          <span className="font-medium">Download Full HTML + CSS</span>
        </button>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleCopyIframe}
            className="group flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl transition-all shadow-md hover:shadow-emerald-500/25"
          >
            <Code2 size={18} className="group-hover:scale-110 transition" />
            <span className="font-medium">Copy iframe Embed</span>
          </button>

          <button
            onClick={handleCopyScript}
            className="group flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-xl transition-all shadow-md hover:shadow-amber-400/30"
          >
            <Share2 size={18} className="group-hover:scale-110 transition" />
            <span className="font-medium">Copy Script Embed</span>
          </button>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-4 text-xs text-gray-400 leading-relaxed">
        <p className="flex items-center gap-2">
          <Globe size={14} className="text-gray-500" />
          Exported pages include inline CSS and minimal JS.
        </p>
        <p className="mt-1">
          You can use the downloaded HTML file directly or embed it using the copied code snippets.
        </p>
      </div>
    </div>
  );
}
