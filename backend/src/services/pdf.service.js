import pdfParse from "pdf-parse";

export const parsePdf = async (buffer) => {
  const parsed = await pdfParse(buffer);
  return {
    text: parsed.text,
    numPages: parsed.numpages || 1,
    info: parsed.info || {}
  };
};
