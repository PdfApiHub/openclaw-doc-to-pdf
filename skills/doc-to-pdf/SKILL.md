---
name: doc-to-pdf
description: "Convert office documents to PDF — Word (DOCX/DOC), PowerPoint (PPT/PPTX), Excel (XLS/XLSX/CSV), TXT, ODT, RTF. 12 formats supported. Powered by PDFAPIHub."
---
# Document to PDF
Convert office documents to PDF with dedicated tools for Word, PowerPoint, and Excel.
## Tools
| Tool | Description |
|------|-------------|
| `word_to_pdf` | Convert DOCX/DOC/ODT/RTF/TXT to PDF |
| `ppt_to_pdf` | Convert PPT/PPTX/ODP to PDF |
| `excel_to_pdf` | Convert XLS/XLSX/ODS/CSV to PDF |
| `pdf_info` | Check PDF metadata |
## Setup
Get your **free API key** at [https://pdfapihub.com](https://pdfapihub.com).
```json
{ "plugins": { "entries": { "doc-to-pdf": { "enabled": true, "env": { "PDFAPIHUB_API_KEY": "your-key" } } } } }
```
**Privacy note:** Files you process are uploaded to PDFAPIHub's cloud service. Files are auto-deleted after 30 days.

## Examples
- *"Convert this Word document to PDF"*
- *"Convert this PowerPoint to PDF"*
- *"Convert this spreadsheet to PDF"*
## Documentation
Full API docs: [https://pdfapihub.com/docs](https://pdfapihub.com/docs)
