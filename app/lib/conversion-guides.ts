import type { Guide } from "./guides";

/** Unique <meta name="description"> for every conversion page, keyed by slug. */
export const conversionDescriptions: Record<string, string> = {
  "csv-to-html-converter": "Turn CSV rows into an HTML table with a header row and escaped cells, ready to paste into a web page or email template.",
  "csv-to-json-converter": "Convert CSV to a JSON array of objects, using the first row as keys. Handles quoted commas and line breaks, right in your browser.",
  "csv-to-tsv-converter": "Change comma-separated data to tab-separated values that paste cleanly into spreadsheet columns, with quoted fields handled.",
  "csv-to-xml-converter": "Generate XML from CSV data: each row becomes an element and each column header becomes a child tag. Free and browser-based.",
  "json-to-csv-converter": "Export a JSON array of objects to CSV for Excel or Google Sheets. Columns are gathered from every object and values are quoted safely.",
  "json-to-html-converter": "Render JSON records as an HTML table you can copy into a page, report or documentation without writing markup by hand.",
  "json-to-tsv-converter": "Flatten a JSON array into tab-separated values, ideal for pasting API results straight into spreadsheet cells.",
  "json-to-xml-converter": "Turn JSON objects and arrays into XML elements for legacy APIs, feeds and config files. Conversion happens on your device.",
  "xml-to-csv-converter": "Extract repeated XML elements into CSV rows and columns, so feeds and exports can be opened in a spreadsheet.",
  "xml-to-html-converter": "Display repeated XML records as a clean HTML table. Paste your XML and copy the generated markup.",
  "xml-to-json-converter": "Convert XML with repeated records into a JSON array for use in JavaScript. See how child elements map to keys and values.",
  "xml-to-tsv-converter": "Turn XML records into tab-separated text that drops neatly into spreadsheet columns, without installing anything.",
  "convert-files": "Upload a CSV, JSON or XML file and convert it in your browser: CSV to JSON, JSON to CSV, or XML to JSON. No upload to a server.",
  "binary-converter": "Enter a base-2 number and get its everyday decimal value instantly. A quick binary calculator for students and programmers.",
  "binary-to-decimal-converter": "Convert binary to decimal with exact results for very large integers. Includes a worked example of the place-value method.",
  "binary-to-hex-converter": "Shorten long bit strings into hexadecimal, handy for reading masks, memory dumps and register values.",
  "binary-to-octal-converter": "Convert base-2 integers to base-8 notation, useful for Unix permission bits and low-level programming exercises.",
  "unit-converter": "Convert length between millimetres, centimetres, metres, kilometres, inches, feet, yards and miles.",
  "decimal-to-binary-converter": "See any whole number as bits. Convert decimal to binary for homework, bit masks and networking practice.",
  "decimal-to-hex-converter": "Convert decimal integers to hexadecimal for colour values, memory addresses and byte-level debugging.",
  "decimal-to-octal-converter": "Turn base-10 whole numbers into octal notation, with support for large and negative integers.",
  "hex-to-binary-converter": "Expand hexadecimal values into binary to inspect individual bits and flags.",
  "hex-to-decimal-converter": "Read hex values as ordinary numbers: convert hexadecimal to decimal exactly, even for long inputs.",
  "hex-to-octal-converter": "Convert hexadecimal integers directly to octal without working through decimal or binary by hand.",
  "data-size-converter": "Enter a number of bytes and see it in KB, MB, GB and TB, calculated with 1,024 bytes per kilobyte.",
  "octal-to-binary-converter": "Convert octal numbers to binary and see the bits behind permission values such as 755.",
  "octal-to-decimal-converter": "Find the decimal value of any octal integer, from small permission codes to very large numbers.",
  "octal-to-hex-converter": "Convert base-8 values to hexadecimal in one step for systems programming and debugging.",
  "binary-to-string-converter": "Decode binary bytes back into readable text. Paste groups of bits and reveal the hidden message.",
  "hex-to-string-converter": "Decode hexadecimal bytes into text, useful for inspecting payloads, logs and encoded values.",
  "html-entities-escape": "Escape <, >, &, and quotes so code samples and user text display safely inside HTML.",
  "html-entities-unescape": "Decode HTML entities such as &amp; and &lt; back to the characters they represent.",
  "string-to-binary-converter": "Translate text into binary bytes using UTF-8, including accented letters and emoji.",
  "string-to-hex-converter": "Encode text as hexadecimal UTF-8 bytes for debugging, protocols and test data.",
  "strip-and-remove-html-tags": "Remove HTML tags, scripts and styles to get plain text from a web page snippet or email source.",
  "strip-and-remove-xml-tags": "Pull the text out of XML by removing tags and comments while keeping CDATA content.",
  "word-counter": "Count words, characters, characters without spaces and lines. Live word count for essays, posts and meta descriptions.",
  "xml-entities-escape": "Escape reserved XML characters so values can be placed safely in elements and attributes.",
  "xml-entities-unescape": "Turn XML entities back into plain characters when reading feeds, SOAP messages or config files.",
};

export type ConversionGuide = Guide & {
  example: { input: string; output: string; note?: string };
  related: string[];
};

export const conversionGuides: Record<string, ConversionGuide> = {
  "csv-to-json-converter": {
    seoDescription: conversionDescriptions["csv-to-json-converter"],
    shortName: "CSV to JSON Converter",
    steps: [
      "Paste your CSV into the Input box, with column names on the first line.",
      "Press Convert, or Ctrl+Enter (Cmd+Enter on a Mac).",
      "Press Copy result and paste the JSON into your code or API client.",
    ],
    about: ["Each data row becomes one object, and each header becomes a key. It is a quick way to turn a spreadsheet export into test fixtures, seed data or an API request body. Fields wrapped in double quotes may contain commas, line breaks or doubled quotes."],
    example: {
      input: 'name,city,score\nAyesha,"Karachi, PK",91\nOmar,Dubai,84',
      output: '[\n  {\n    "name": "Ayesha",\n    "city": "Karachi, PK",\n    "score": "91"\n  },\n  {\n    "name": "Omar",\n    "city": "Dubai",\n    "score": "84"\n  }\n]',
    },
    tips: [
      "Give every column a different name. If two headers match, only the last value is kept.",
      "The separator must be a comma, so change semicolon-separated exports first.",
    ],
    faq: [
      { q: "Why are my numbers in quotes?", a: "CSV has no data types, so every value is kept as a string. This protects things like leading zeros in phone numbers or postcodes. Convert types in your own code if you need them." },
      { q: "What happens if a row has fewer values than the header?", a: "The missing keys are still included, with an empty string as the value. Extra values beyond the last header are ignored." },
    ],
    related: ["json-to-csv-converter", "csv-to-xml-converter", "csv-to-tsv-converter", "xml-to-json-converter"],
  },
  "json-to-csv-converter": {
    seoDescription: conversionDescriptions["json-to-csv-converter"],
    shortName: "JSON to CSV Converter",
    steps: [
      "Paste a JSON array of objects into the Input box.",
      "Press Convert to build the header row and data rows.",
      "Press Copy result, then save the text as a .csv file or import it into your spreadsheet.",
    ],
    about: ["Use this to hand API responses or database exports to someone who works in Excel or Google Sheets. The columns are every key found in any object, in the order first seen, so records with different fields still line up."],
    example: {
      input: '[\n  {"id": 1, "item": "Desk, oak", "tags": ["new"]},\n  {"id": 2, "item": "Lamp", "price": 30}\n]',
      output: 'id,item,tags,price\n1,"Desk, oak","[""new""]",\n2,Lamp,,30',
    },
    tips: [
      "If your response looks like {\"data\": [...]}, paste only the array inside it.",
      "Flatten nested objects first if you want each nested field in its own column.",
    ],
    faq: [
      { q: "How are nested objects and arrays handled?", a: "They are written into a single cell as JSON text, so no information is lost." },
      { q: "Why do I see “Enter a JSON array of objects”?", a: "The top level must be an array, and every item in it must be an object. Wrap a single object in square brackets." },
      { q: "What do null or missing values become?", a: "Both become empty cells." },
    ],
    related: ["csv-to-json-converter", "json-to-tsv-converter", "json-to-html-converter", "json-to-xml-converter"],
  },
  "xml-to-json-converter": {
    seoDescription: conversionDescriptions["xml-to-json-converter"],
    shortName: "XML to JSON Converter",
    steps: [
      "Paste a complete XML document with one root element.",
      "Press Convert to read the records under the root.",
      "Check the array, then press Copy result.",
    ],
    about: ["This tool is built for record-style XML, such as product feeds or exports, where the root contains repeated elements. Each repeated element becomes an object in a JSON array, and its child elements become keys."],
    example: {
      input: "<books>\n  <book><title>Dune</title><year>1965</year></book>\n  <book><title>Emma</title><year>1815</year></book>\n</books>",
      output: '[\n  {\n    "title": "Dune",\n    "year": "1965"\n  },\n  {\n    "title": "Emma",\n    "year": "1815"\n  }\n]',
    },
    tips: [
      "Move any data held in attributes into child elements first, because attributes are not converted.",
      "If your records are wrapped in an extra container, paste from that container down.",
    ],
    faq: [
      { q: "Does it keep deeply nested structure?", a: "No. It reads one level of fields per record. Deeper elements are merged into their parent's text, and if a record repeats a child tag, only the last one is kept." },
      { q: "Why are values strings?", a: "XML text has no number or boolean type, so values are kept exactly as text." },
      { q: "What makes XML invalid here?", a: "Unclosed tags, more than one root element or an unescaped & will stop the conversion. The root also needs at least one child element." },
    ],
    related: ["json-to-xml-converter", "xml-to-csv-converter", "xml-to-html-converter", "xml-entities-escape"],
  },
  "binary-to-decimal-converter": {
    seoDescription: conversionDescriptions["binary-to-decimal-converter"],
    shortName: "Binary to Decimal Converter",
    steps: [
      "Type a binary integer using only 0 and 1.",
      "Press Convert, or Ctrl+Enter (Cmd+Enter on a Mac).",
      "Read the decimal value and press Copy result if you need it.",
    ],
    about: ["Binary is base 2: each position is worth twice the one to its right. To get the decimal value, add up the powers of two wherever there is a 1. The converter uses big integers, so long bit strings stay exact."],
    example: {
      input: "101101",
      output: "45",
      note: "Working: 32 + 0 + 8 + 4 + 0 + 1 = 45.",
    },
    tips: [
      "Use underscores to group long values, such as 1111_0000. Spaces and a 0b prefix are not accepted.",
      "Eight 1s (11111111) equal 255, the largest value of an unsigned byte.",
    ],
    faq: [
      { q: "Can I convert negative numbers?", a: "Yes, put a minus sign in front, such as -101 for -5. The tool does not interpret two's complement, so a leading 1 is read as an ordinary bit." },
      { q: "Are fractions supported?", a: "No, only whole numbers. A value containing a decimal point shows an error." },
    ],
    related: ["decimal-to-binary-converter", "binary-to-hex-converter", "binary-to-octal-converter", "binary-to-string-converter"],
  },
  "word-counter": {
    seoDescription: conversionDescriptions["word-counter"],
    shortName: "Word Counter",
    steps: [
      "Type or paste your text into the Input box.",
      "Watch the live word and character count below the box.",
      "Press Convert for the full breakdown, including characters without spaces and lines.",
    ],
    about: ["Check the length of an essay, cover letter, social post or page description against a limit. A word is any run of characters separated by spaces or line breaks."],
    example: {
      input: "The quick brown fox jumps.\nIt runs away.",
      output: "Words: 8\nCharacters: 40\nCharacters (without spaces): 33\nLines: 2",
    },
    tips: [
      "Remove headings or references first if your limit excludes them.",
      "Use Strip and Remove HTML Tags before counting text copied from page source.",
    ],
    faq: [
      { q: "Does a hyphenated term count as one word?", a: "Yes. “Well-known” has no space, so it counts once. A dash with spaces around it is counted as a word of its own." },
      { q: "Why might my count differ from another app?", a: "Apps treat punctuation, symbols and emoji differently. Here some emoji count as two or more characters, and text without spaces, such as Chinese, is not split into words." },
    ],
    related: ["strip-and-remove-html-tags", "strip-and-remove-xml-tags", "html-entities-unescape", "string-to-binary-converter"],
  },
};
