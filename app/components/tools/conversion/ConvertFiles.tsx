import Layout from "./shared/Layout";
import CsvJson from "./shared/auto";

export default function ConvertFiles() {
  return <Layout kind="data" convert={CsvJson.fromText} fileConvert={CsvJson.fromFile} />;
}
