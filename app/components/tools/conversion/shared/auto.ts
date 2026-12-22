import { cellText, csvParse, csvString, xmlToRows } from "./data";

function csvToJson(input: string) {
  const [headers, ...rows] = csvParse(input);
  return JSON.stringify(rows.map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ""]))), null, 2);
}
function jsonToCsv(input: string) {
  const data = JSON.parse(input);
  if (!Array.isArray(data) || data.some((r) => typeof r !== "object" || r === null || Array.isArray(r)))
    throw new Error("Enter a JSON array of objects.");
  const headers = Array.from(new Set(data.flatMap((r: Record<string, unknown>) => Object.keys(r))));
  return csvString([headers, ...data.map((r: Record<string, unknown>) => headers.map((h) => cellText(r[h])))]);
}
const xmlToJson = (input: string) => JSON.stringify(xmlToRows(input).rows, null, 2);

const auto = {
  fromText(input: string) {
    const s = input.trim();
    return s.startsWith("<") ? xmlToJson(input) : /^[\[{]/.test(s) ? jsonToCsv(input) : csvToJson(input);
  },
  fromFile(ext: string, text: string) {
    return ext === "json" ? jsonToCsv(text) : ext === "xml" ? xmlToJson(text) : csvToJson(text);
  },
};
export default auto;
