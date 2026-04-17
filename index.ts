import type { PluginEntry } from "@anthropic/openclaw-plugin-sdk";
const API_BASE = "https://pdfapihub.com/api";

async function callApi(endpoint: string, body: Record<string, unknown>, apiKey: string): Promise<unknown> {
  const res = await fetch(`${API_BASE}${endpoint}`, { method: "POST", headers: { "Content-Type": "application/json", "CLIENT-API-KEY": apiKey }, body: JSON.stringify(body) });
  if (!res.ok) { const text = await res.text(); let p: any; try { p = JSON.parse(text); } catch { throw new Error(`PDFAPIHub error (${res.status}): ${text}`); } throw new Error(`PDFAPIHub error (${res.status}): ${p.error || text}`); }
  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : { success: true, message: "Binary file returned", content_type: ct };
}
function getApiKey(config: Record<string, unknown>): string { const k = (config.apiKey as string) || ""; if (!k) throw new Error("PDFAPIHub API key not configured. Add your key in plugin config. Get a free key at https://pdfapihub.com"); return k; }
function buildBody(params: Record<string, unknown>): Record<string, unknown> { const b: Record<string, unknown> = {}; for (const [k, v] of Object.entries(params)) { if (v !== undefined && v !== null) b[k] = v; } return b; }

const plugin: PluginEntry = {
  id: "doc-to-pdf", name: "Document to PDF",
  register(api) {
    api.registerTool({
      name: "word_to_pdf",
      description: "Convert a Word document (DOCX/DOC) to PDF. Also supports ODT, RTF, and TXT. Preserves formatting via LibreOffice rendering.",
      parameters: { type: "object", properties: {
        url: { type: "string", description: "URL to the document." },
        file: { type: "string", description: "Base64-encoded document." },
        input_format: { type: "string", enum: ["doc", "docx", "odt", "rtf", "txt"], description: "Input format. Required for base64." },
        output: { type: "string", enum: ["url", "base64", "file"], description: "Output mode. Default: 'url'." },
        output_filename: { type: "string", description: "Custom output filename." },
      }},
      async execute(params, context) { return callApi("/v1/convert/docx/pdf", buildBody(params), getApiKey(context.config)); },
    });

    api.registerTool({
      name: "ppt_to_pdf",
      description: "Convert a PowerPoint presentation (PPT/PPTX/ODP) to PDF.",
      parameters: { type: "object", properties: {
        url: { type: "string", description: "URL to the presentation." },
        file: { type: "string", description: "Base64-encoded presentation." },
        input_format: { type: "string", enum: ["ppt", "pptx", "odp"], description: "Input format." },
        output: { type: "string", enum: ["url", "base64", "file"], description: "Output mode. Default: 'url'." },
        output_filename: { type: "string", description: "Custom output filename." },
      }},
      async execute(params, context) { return callApi("/v1/convert/docx/pdf", buildBody(params), getApiKey(context.config)); },
    });

    api.registerTool({
      name: "excel_to_pdf",
      description: "Convert an Excel spreadsheet (XLS/XLSX/ODS/CSV) to PDF.",
      parameters: { type: "object", properties: {
        url: { type: "string", description: "URL to the spreadsheet." },
        file: { type: "string", description: "Base64-encoded spreadsheet." },
        input_format: { type: "string", enum: ["xls", "xlsx", "ods", "csv"], description: "Input format." },
        output: { type: "string", enum: ["url", "base64", "file"], description: "Output mode. Default: 'url'." },
        output_filename: { type: "string", description: "Custom output filename." },
      }},
      async execute(params, context) { return callApi("/v1/convert/docx/pdf", buildBody(params), getApiKey(context.config)); },
    });

    api.registerTool({
      name: "pdf_info",
      description: "Get PDF metadata: page count, file size, encryption status, and document properties.",
      parameters: { type: "object", properties: {
        url: { type: "string", description: "URL to a PDF." },
        base64_pdf: { type: "string", description: "Base64-encoded PDF." },
      }},
      async execute(params, context) { return callApi("/v1/pdf/info", buildBody(params), getApiKey(context.config)); },
    });
  },
};
export default plugin;
