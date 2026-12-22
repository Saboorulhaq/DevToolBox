"use client";

import type { ComponentType } from "react";
import BinaryToDecimal from "./tools/conversion/BinaryToDecimal";
import BinaryToHex from "./tools/conversion/BinaryToHex";
import BinaryToOctal from "./tools/conversion/BinaryToOctal";
import BinaryToString from "./tools/conversion/BinaryToString";
import ConvertFiles from "./tools/conversion/ConvertFiles";
import CsvToHtml from "./tools/conversion/CsvToHtml";
import CsvToJson from "./tools/conversion/CsvToJson";
import CsvToTsv from "./tools/conversion/CsvToTsv";
import CsvToXml from "./tools/conversion/CsvToXml";
import DataSize from "./tools/conversion/DataSize";
import DecimalToBinary from "./tools/conversion/DecimalToBinary";
import DecimalToHex from "./tools/conversion/DecimalToHex";
import DecimalToOctal from "./tools/conversion/DecimalToOctal";
import HexToBinary from "./tools/conversion/HexToBinary";
import HexToDecimal from "./tools/conversion/HexToDecimal";
import HexToOctal from "./tools/conversion/HexToOctal";
import HexToString from "./tools/conversion/HexToString";
import HtmlEscape from "./tools/conversion/HtmlEscape";
import JsonToCsv from "./tools/conversion/JsonToCsv";
import JsonToHtml from "./tools/conversion/JsonToHtml";
import JsonToTsv from "./tools/conversion/JsonToTsv";
import JsonToXml from "./tools/conversion/JsonToXml";
import OctalToBinary from "./tools/conversion/OctalToBinary";
import OctalToDecimal from "./tools/conversion/OctalToDecimal";
import OctalToHex from "./tools/conversion/OctalToHex";
import StringToBinary from "./tools/conversion/StringToBinary";
import StringToHex from "./tools/conversion/StringToHex";
import StripHtmlTags from "./tools/conversion/StripHtmlTags";
import StripXmlTags from "./tools/conversion/StripXmlTags";
import Unescape from "./tools/conversion/Unescape";
import UnitConverter from "./tools/conversion/UnitConverter";
import WordCounter from "./tools/conversion/WordCounter";
import XmlEscape from "./tools/conversion/XmlEscape";
import XmlToCsv from "./tools/conversion/XmlToCsv";
import XmlToHtml from "./tools/conversion/XmlToHtml";
import XmlToJson from "./tools/conversion/XmlToJson";
import XmlToTsv from "./tools/conversion/XmlToTsv";

const tools: Record<string, ComponentType> = {
  "csv-to-html-converter": CsvToHtml,
  "csv-to-json-converter": CsvToJson,
  "csv-to-tsv-converter": CsvToTsv,
  "csv-to-xml-converter": CsvToXml,
  "json-to-csv-converter": JsonToCsv,
  "json-to-tsv-converter": JsonToTsv,
  "json-to-html-converter": JsonToHtml,
  "json-to-xml-converter": JsonToXml,
  "xml-to-json-converter": XmlToJson,
  "xml-to-html-converter": XmlToHtml,
  "xml-to-csv-converter": XmlToCsv,
  "xml-to-tsv-converter": XmlToTsv,
  "convert-files": ConvertFiles,
  "binary-to-decimal-converter": BinaryToDecimal,
  "binary-to-hex-converter": BinaryToHex,
  "binary-to-octal-converter": BinaryToOctal,
  "decimal-to-binary-converter": DecimalToBinary,
  "decimal-to-hex-converter": DecimalToHex,
  "decimal-to-octal-converter": DecimalToOctal,
  "hex-to-binary-converter": HexToBinary,
  "hex-to-decimal-converter": HexToDecimal,
  "hex-to-octal-converter": HexToOctal,
  "octal-to-binary-converter": OctalToBinary,
  "octal-to-decimal-converter": OctalToDecimal,
  "octal-to-hex-converter": OctalToHex,
  "unit-converter": UnitConverter,
  "data-size-converter": DataSize,
  "string-to-binary-converter": StringToBinary,
  "string-to-hex-converter": StringToHex,
  "binary-to-string-converter": BinaryToString,
  "hex-to-string-converter": HexToString,
  "strip-and-remove-xml-tags": StripXmlTags,
  "strip-and-remove-html-tags": StripHtmlTags,
  "word-counter": WordCounter,
  "binary-converter": BinaryToDecimal,
  "html-entities-escape": HtmlEscape,
  "html-entities-unescape": Unescape,
  "xml-entities-escape": XmlEscape,
  "xml-entities-unescape": Unescape,
};

export default function ConversionTool({ slug }: { slug: string }) {
  const Tool = tools[slug];
  return Tool ? <Tool key={slug} /> : null;
}
