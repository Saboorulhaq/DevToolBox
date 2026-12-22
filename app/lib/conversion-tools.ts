export type ConversionGroup = "data" | "numbers" | "strings";
export type ConversionTool = { group: ConversionGroup; name: string; slug: string };
export const conversionTools: ConversionTool[] = [
  {
    "group": "data",
    "name": "CSV To HTML Converter",
    "slug": "csv-to-html-converter"
  },
  {
    "group": "data",
    "name": "CSV To JSON Converter",
    "slug": "csv-to-json-converter"
  },
  {
    "group": "data",
    "name": "CSV To TSV Converter",
    "slug": "csv-to-tsv-converter"
  },
  {
    "group": "data",
    "name": "CSV To XML Converter",
    "slug": "csv-to-xml-converter"
  },
  {
    "group": "data",
    "name": "JSON To CSV Converter",
    "slug": "json-to-csv-converter"
  },
  {
    "group": "data",
    "name": "JSON To HTML Converter",
    "slug": "json-to-html-converter"
  },
  {
    "group": "data",
    "name": "JSON To TSV Converter",
    "slug": "json-to-tsv-converter"
  },
  {
    "group": "data",
    "name": "JSON To XML Converter",
    "slug": "json-to-xml-converter"
  },
  {
    "group": "data",
    "name": "XML To CSV Converter",
    "slug": "xml-to-csv-converter"
  },
  {
    "group": "data",
    "name": "XML To HTML Converter",
    "slug": "xml-to-html-converter"
  },
  {
    "group": "data",
    "name": "XML To JSON Converter",
    "slug": "xml-to-json-converter"
  },
  {
    "group": "data",
    "name": "XML To TSV Converter",
    "slug": "xml-to-tsv-converter"
  },
  {
    "group": "data",
    "name": "Convert Files",
    "slug": "convert-files"
  },
  {
    "group": "numbers",
    "name": "Binary Converter",
    "slug": "binary-converter"
  },
  {
    "group": "numbers",
    "name": "Binary To Decimal Converter",
    "slug": "binary-to-decimal-converter"
  },
  {
    "group": "numbers",
    "name": "Binary To Hex Converter",
    "slug": "binary-to-hex-converter"
  },
  {
    "group": "numbers",
    "name": "Binary To Octal Converter",
    "slug": "binary-to-octal-converter"
  },
  {
    "group": "numbers",
    "name": "Unit Converter",
    "slug": "unit-converter"
  },
  {
    "group": "numbers",
    "name": "Decimal To Binary Converter",
    "slug": "decimal-to-binary-converter"
  },
  {
    "group": "numbers",
    "name": "Decimal To Hex Converter",
    "slug": "decimal-to-hex-converter"
  },
  {
    "group": "numbers",
    "name": "Decimal To Octal Converter",
    "slug": "decimal-to-octal-converter"
  },
  {
    "group": "numbers",
    "name": "Hex To Binary Converter",
    "slug": "hex-to-binary-converter"
  },
  {
    "group": "numbers",
    "name": "Hex To Decimal Converter",
    "slug": "hex-to-decimal-converter"
  },
  {
    "group": "numbers",
    "name": "Hex To Octal Converter",
    "slug": "hex-to-octal-converter"
  },
  {
    "group": "numbers",
    "name": "Data Size Converter",
    "slug": "data-size-converter"
  },
  {
    "group": "numbers",
    "name": "Octal To Binary Converter",
    "slug": "octal-to-binary-converter"
  },
  {
    "group": "numbers",
    "name": "Octal To Decimal Converter",
    "slug": "octal-to-decimal-converter"
  },
  {
    "group": "numbers",
    "name": "Octal To Hex Converter",
    "slug": "octal-to-hex-converter"
  },
  {
    "group": "strings",
    "name": "Binary To String Converter",
    "slug": "binary-to-string-converter"
  },
  {
    "group": "strings",
    "name": "Hex To String Converter",
    "slug": "hex-to-string-converter"
  },
  {
    "group": "strings",
    "name": "HTML Entities Escape",
    "slug": "html-entities-escape"
  },
  {
    "group": "strings",
    "name": "HTML Entities Unescape",
    "slug": "html-entities-unescape"
  },
  {
    "group": "strings",
    "name": "String To Binary Converter",
    "slug": "string-to-binary-converter"
  },
  {
    "group": "strings",
    "name": "String To Hex Converter",
    "slug": "string-to-hex-converter"
  },
  {
    "group": "strings",
    "name": "Strip and Remove HTML Tags",
    "slug": "strip-and-remove-html-tags"
  },
  {
    "group": "strings",
    "name": "Strip and Remove XML Tags",
    "slug": "strip-and-remove-xml-tags"
  },
  {
    "group": "strings",
    "name": "Word Counter",
    "slug": "word-counter"
  },
  {
    "group": "strings",
    "name": "XML Entities Escape",
    "slug": "xml-entities-escape"
  },
  {
    "group": "strings",
    "name": "XML Entities Unescape",
    "slug": "xml-entities-unescape"
  }
];
export const conversionPath = (slug: string) => `/tools/conversion/${slug}`;
export const getConversionTool = (slug: string) => conversionTools.find((tool) => tool.slug === slug);
