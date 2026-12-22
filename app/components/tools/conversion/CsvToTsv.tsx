import Layout from "./shared/Layout";
import { csvParse, csvString } from "./shared/data";
function convert(input: string) {
  return csvString(csvParse(input), "\t");
}

export default function CsvToTsv() {
  return <Layout convert={convert} kind="data" />;
}
