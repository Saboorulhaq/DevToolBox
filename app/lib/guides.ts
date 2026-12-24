import type { ToolId } from "./types";

export type Guide = {
  /** <meta name="description">, ~150 characters. */
  seoDescription: string;
  /** Short name used in "How to use the ___" headings. */
  shortName: string;
  /** Numbered how-to steps. */
  steps: string[];
  /** Explanatory paragraphs shown under the steps. */
  about: string[];
  /** Quick tips. */
  tips: string[];
  /** Frequently asked questions (visible on the page). */
  faq: { q: string; a: string }[];
  /** Replaces the default privacy note (for tools that are not fully local). */
  privacyNote?: string;
};

export const PRIVACY_NOTE =
  "Your data never leaves your browser: everything on this page runs locally and nothing is uploaded.";

export const guides: Record<ToolId, Guide> = {
  playground: {
    seoDescription:
      "Write HTML, CSS and JavaScript and see the result instantly in a sandboxed live preview. Free online code playground, no sign-up needed.",
    shortName: "HTML/JS/CSS Playground",
    steps: [
      "Type or paste your markup into the HTML box, your styles into the CSS box and your script into the JavaScript box.",
      "Press Run to refresh the Preview with your latest changes.",
      "Check the result in the sandboxed preview and tweak the code until it looks right.",
      "Press Copy full HTML to copy the combined document and paste it into your own project or an .html file.",
    ],
    about: [
      "The playground combines your three code boxes into one complete HTML document and renders it inside a sandboxed frame. It is a quick way to test a snippet, prototype a layout, try a CSS idea or debug a small script without creating files or starting a dev server.",
      "The preview is isolated from this page, so your code cannot touch the rest of the site. Scripts run normally inside the preview, which means console.log output appears in your browser's developer tools.",
    ],
    tips: [
      "Put only the body contents in the HTML box; the playground adds the surrounding <html>, <head> and <body> tags for you.",
      "Use Copy full HTML to get a ready-to-save .html file containing your HTML, CSS and JavaScript together.",
      "Reload the page to start from the default example again.",
    ],
    faq: [
      {
        q: "Is my code saved anywhere?",
        a: "No. Your code lives only in this browser tab. Copy it before you close or reload the page if you want to keep it.",
      },
      {
        q: "Can I use external libraries?",
        a: "Yes. Add a <script src> or <link> tag in the HTML box and the preview will load it, as long as the file is available over the internet.",
      },
      {
        q: "Why does my preview look different from my real site?",
        a: "The playground renders your code on a blank page, so your site's global styles, fonts and scripts are not applied. Include them in the code boxes to match.",
      },
    ],
  },

  "html-colors": {
    seoDescription:
      "Browse popular HTML color names with their HEX and RGB codes. Click any color to preview it and copy its value in one click.",
    shortName: "HTML Color Codes chart",
    steps: [
      "Scroll the HTML color palette and find a color you like by its swatch or name.",
      "Click the swatch to select it; the SELECTED COLOR panel shows its name, HEX code and RGB value.",
      "Press Copy to copy the color value to your clipboard.",
      "Paste the value into your CSS, for example color: #ff6347; or background-color: rgb(255, 99, 71);",
    ],
    about: [
      "HTML color codes describe a color in a form browsers understand. The most common form is the HEX code, a # followed by six hexadecimal digits for red, green and blue. The same color can also be written as an rgb() value or, for the 140 standard names, as a keyword such as tomato or steelblue.",
      "This chart lists the popular named colors so you can see them side by side, compare shades and grab the exact code without guessing.",
    ],
    tips: [
      "HEX codes are not case sensitive: #FF6347 and #ff6347 are the same color.",
      "Use the HEX to RGB or RGB to HEX converters when you need the same color in another format.",
      "Check contrast between your text and background colors so the page stays readable.",
    ],
    faq: [
      {
        q: "What is the difference between HEX and RGB?",
        a: "They describe the same color in two ways. HEX uses base-16 pairs (#RRGGBB) while RGB uses three decimal numbers from 0 to 255.",
      },
      {
        q: "Can I use color names in CSS?",
        a: "Yes. All the named colors in this chart work in CSS, for example color: tomato;. Codes are more precise if you need a custom shade.",
      },
    ],
  },

  "css-fonts": {
    seoDescription:
      "Preview common web-safe CSS font stacks with your own sample text and copy the font-family rule. Serif, sans-serif and monospace options.",
    shortName: "CSS Fonts previewer",
    steps: [
      "Type your own sample text into the preview box.",
      "Pick a category (such as sans-serif, serif or monospace) and choose a font stack from the list.",
      "Adjust the size slider to see how the text looks at different sizes.",
      "Press Copy to copy the font-family rule and paste it into your stylesheet.",
    ],
    about: [
      "A font stack is an ordered list of fonts. The browser uses the first font it has installed and falls back to the next one if it is missing, ending with a generic family like sans-serif. Web-safe stacks are built from fonts that ship with common operating systems, so they load instantly and need no download.",
      "Using a good fallback stack improves page speed and avoids a flash of unstyled text while a custom web font loads.",
    ],
    tips: [
      "Always finish a font stack with a generic family such as serif, sans-serif or monospace.",
      "Test with real headings and paragraphs from your site, not just placeholder text.",
      "System font stacks are a fast, modern choice for body text.",
    ],
    faq: [
      {
        q: "What does web-safe mean?",
        a: "A web-safe font is one that is installed by default on most computers and phones, so visitors see it as you intended without downloading anything.",
      },
      {
        q: "Where do I paste the copied rule?",
        a: "Paste it inside a CSS selector, for example body { font-family: Georgia, serif; }.",
      },
    ],
  },

  diff: {
    seoDescription:
      "Compare two blocks of text, highlight added and removed lines and copy a merged result. Free online diff checker that runs in your browser.",
    shortName: "Online Diff Tool",
    steps: [
      "Paste the original version into ORIGINAL TEXT and the edited version into CHANGED TEXT.",
      "Read the Comparison area: added lines are highlighted in green and removed lines in red.",
      "Edit either box and the comparison updates automatically.",
      "Press Copy changed text to copy the final version to your clipboard.",
    ],
    about: [
      "A diff compares two versions of a text line by line and shows exactly what changed. It is useful for reviewing edits to code, configuration files, contracts, articles or any document where small differences matter.",
      "Because the comparison runs in your browser, you can safely paste private text such as config files or drafts.",
    ],
    tips: [
      "Trailing spaces and different line endings can show up as changes; tidy them first if you only care about the content.",
      "Compare short sections at a time if you are working with a very large file.",
      "Use it before committing config changes to spot accidental edits.",
    ],
    faq: [
      {
        q: "Does it compare by line or by word?",
        a: "It compares line by line, so a single changed word marks the whole line as changed.",
      },
      {
        q: "Is there a size limit?",
        a: "There is no fixed limit, but very large files can be slow because the comparison runs on your device.",
      },
    ],
  },

  favicon: {
    seoDescription:
      "Turn one image into favicon.ico plus PNG app icons in all common sizes, with the HTML to use them. Free, private, runs in your browser.",
    shortName: "Favicon & App Icon Generator",
    steps: [
      "Press Choose image and pick a square PNG, JPG, WEBP or SVG; 512×512 pixels or larger works best.",
      "Optionally choose whether to fit the whole image or crop to fill, and set a background color. The icons are generated at every common size.",
      "Press Download favicon.ico and Download PNG for the icons you need.",
      "Upload the files to your site root, then copy the HTML for your <head> and paste it into your pages.",
    ],
    about: [
      "A favicon is the small icon shown in browser tabs, bookmarks and search results. Modern sites also need larger app icons for phones and tablets, for example the 180×180 Apple touch icon and 192×192 and 512×512 icons for Android.",
      "This tool makes all of them from a single source image and gives you the matching <link> tags, so you do not have to resize anything by hand.",
    ],
    tips: [
      "Start from a simple, bold design with a transparent or solid background; fine detail disappears at 16×16 pixels.",
      "Keep important artwork away from the edges so it survives rounded-corner masks on phones.",
      "After uploading, hard-refresh your page because browsers cache favicons aggressively.",
    ],
    faq: [
      {
        q: "What size should my source image be?",
        a: "Use a square image of at least 512×512 pixels. Larger is fine; smaller images look blurry when scaled up.",
      },
      {
        q: "Where should favicon.ico go?",
        a: "Place it in the root folder of your website so it is reachable at /favicon.ico, and reference the PNG icons with the HTML snippet provided.",
      },
    ],
  },

  "hex-rgb": {
    seoDescription:
      "Convert a HEX color code to RGB and HSL values with a live color preview. Supports 3 and 6 digit HEX codes. Free and instant.",
    shortName: "HEX to RGB Converter",
    steps: [
      "Type or paste a HEX color such as #663399 into the input box (the # is optional).",
      "Watch the preview swatch update as you type.",
      "Read the RGB and HSL values shown below the input.",
      "Press Copy RGB or Copy HEX and paste the value into your CSS or design tool.",
    ],
    about: [
      "A HEX color code is a six-digit hexadecimal number, two digits each for red, green and blue. To convert it to RGB, each pair is read as a number from 0 to 255. For example #663399 becomes rgb(102, 51, 153).",
      "The tool also shows the HSL (hue, saturation, lightness) form, which is handy when you want to make a color lighter, darker or more muted.",
    ],
    tips: [
      "Three-digit shorthand like #36c expands to #3366cc.",
      "Use HSL when you want to build matching shades by changing only the lightness.",
      "Need the other direction? Use the RGB to HEX Color Converter.",
    ],
    faq: [
      {
        q: "How do I convert HEX to RGB manually?",
        a: "Split the code into three pairs, then convert each pair from base 16 to decimal. For #ff8000: ff = 255, 80 = 128, 00 = 0, so rgb(255, 128, 0).",
      },
      {
        q: "Does it support transparency?",
        a: "This converter handles opaque colors. For transparency, use an rgba() value in CSS and set the alpha channel yourself.",
      },
    ],
  },

  htaccess: {
    seoDescription:
      "Build an Apache .htaccess file: 301 redirects, force HTTPS, www rules, caching, compression and access control. Free online generator.",
    shortName: ".htaccess Generator",
    steps: [
      "Choose your options: HTTPS & domain rules, pages (custom error pages and redirects), performance and security.",
      "Fill in the fields you need, for example your domain, the old and new URL of a redirect, or IP addresses to block.",
      "Review the generated file in the Your .htaccess panel; it updates as you change options.",
      "Press Copy, save the text as a file named .htaccess and upload it to your site's root folder.",
    ],
    about: [
      ".htaccess is a configuration file used by the Apache web server. It lets you control redirects, force HTTPS, choose between www and non-www, enable compression and browser caching, set custom error pages and restrict access, all without editing the main server configuration.",
      "Back up your existing .htaccess before replacing it. A single typo can cause a 500 error, and the Reset button here restores the default options if you want to start over.",
    ],
    tips: [
      "Use a 301 redirect for permanent moves and a 302 redirect for temporary ones; 301 passes search ranking to the new URL.",
      "Test redirects in a private window to avoid cached results.",
      "Only enable rules your host supports; .htaccess works on Apache and compatible servers, not on Nginx.",
    ],
    faq: [
      {
        q: "Where does the .htaccess file go?",
        a: "Upload it to the root folder of your website (often public_html or www). Rules apply to that folder and everything inside it.",
      },
      {
        q: "Will this work on Nginx?",
        a: "No. .htaccess is specific to Apache. Nginx uses its own configuration syntax in server blocks.",
      },
      {
        q: "My site shows a 500 error after uploading. What now?",
        a: "Remove or rename the file to restore access, then re-add rules one at a time to find the one your host does not support.",
      },
    ],
  },

  "image-editor": {
    seoDescription:
      "Upload an image, adjust brightness and contrast, rotate it and download the result. Free online image editor; files never leave your device.",
    shortName: "Online Image Editor",
    steps: [
      "Press Choose image and select a PNG, JPG, WEBP or other browser-supported image.",
      "Use the Brightness and Contrast sliders to adjust the picture; the preview updates live.",
      "Press Rotate 90° until the image is the right way up. Reset puts everything back to the original.",
      "Press Download edited image to save the result to your device.",
    ],
    about: [
      "This editor handles the most common quick fixes: lightening or darkening a photo, adding punch with contrast and rotating an image that was taken sideways. There is no account, upload or watermark.",
      "All processing uses your browser's canvas, so large images are handled on your own device and are never sent to a server.",
    ],
    tips: [
      "Make small adjustments; extreme brightness or contrast loses detail in the lightest and darkest areas.",
      "Keep your original file: the download is a new image, so you can always start again.",
      "For website use, resize and compress the image afterwards to keep pages fast.",
    ],
    faq: [
      {
        q: "Which image formats are supported?",
        a: "Any format your browser can open, including PNG, JPG and WEBP.",
      },
      {
        q: "Is the image uploaded to a server?",
        a: "No. The image is edited locally in your browser and never leaves your device.",
      },
    ],
  },

  regex: {
    seoDescription:
      "Test JavaScript regular expressions with live match highlighting, capture groups and replace. Free online regex tester and debugger.",
    shortName: "RegEx Tester",
    steps: [
      "Type your regular expression into the REGULAR EXPRESSION box.",
      "Toggle the flags you need, such as g (global), i (ignore case) or m (multiline).",
      "Paste or type your text into TEST STRING; matches are highlighted instantly.",
      "Optionally type a REPLACE WITH string to preview the result, then copy the expression as /pattern/flags, as JavaScript, or copy the replaced text.",
    ],
    about: [
      "A regular expression (regex) is a compact pattern for searching, validating and transforming text. Typical uses include checking email formats, extracting numbers from a log, or renaming parts of a string.",
      "This tester uses the JavaScript regex engine, the same one that runs in your browser and Node.js, so results match what your code will do. Use $1, $2 and so on in the replacement to insert capture groups.",
    ],
    tips: [
      "Build the pattern in small pieces and test each part before combining them.",
      "Anchor patterns with ^ and $ when validating a whole value, otherwise partial matches will pass.",
      "Use Copy /pattern/flags or Copy as JavaScript to move the expression into your code.",
    ],
    faq: [
      {
        q: "Which regex flavor does this use?",
        a: "JavaScript (ECMAScript). Other languages such as PCRE or Python have small differences, for example in lookbehind and named group syntax.",
      },
      {
        q: "Why do I only see one match?",
        a: "Turn on the g (global) flag to find every match instead of stopping at the first.",
      },
    ],
  },

  "color-explorer": {
    seoDescription:
      "Explore a color by changing its RGB channels or HEX value and previewing the result instantly. Free online color picker and mixer.",
    shortName: "RGB & HEX Color Explorer",
    steps: [
      "Enter a HEX value such as #663399, or move the red, green and blue sliders.",
      "Watch the large preview change as you adjust each channel.",
      "Fine-tune the color until it matches what you want.",
      "Press the copy button to copy the HEX and RGB values for your project.",
    ],
    about: [
      "Screens create color by mixing red, green and blue light. Each channel runs from 0 (none) to 255 (full), giving over 16 million combinations. The explorer lets you feel how each channel changes the result, which is a good way to learn how digital color works.",
      "The HEX field and the RGB sliders stay in sync, so you can start from either and always see the matching code.",
    ],
    tips: [
      "Equal red, green and blue values give shades of gray.",
      "Raise one channel at a time to see its effect on its own.",
      "Compare your color against your text color to check readability.",
    ],
    faq: [
      {
        q: "How many colors can RGB show?",
        a: "256 × 256 × 256 = 16,777,216 colors.",
      },
      {
        q: "Can I convert the result to another format?",
        a: "Yes. Copy the HEX code and use the HEX to RGB converter, or copy the RGB values and use the RGB to HEX converter.",
      },
    ],
  },

  "rgb-hex": {
    seoDescription:
      "Convert RGB values (0–255) into a HEX color code with a live preview. Copy the HEX in uppercase or lowercase. Free online tool.",
    shortName: "RGB to HEX Converter",
    steps: [
      "Enter the Red, Green and Blue values, each between 0 and 255.",
      "Check the live preview to confirm it is the color you expect.",
      "Read the HEX code shown below the preview.",
      "Press Copy HEX (or Copy lowercase, or Copy rgb()) and use the value in your CSS or design tool.",
    ],
    about: [
      "To convert RGB to HEX, each of the three numbers is converted to a two-digit hexadecimal value and the results are joined after a #. For example rgb(102, 51, 153) becomes #663399.",
      "HEX codes are shorter than rgb() values and are the most common way to write colors in CSS, design tools and brand guidelines.",
    ],
    tips: [
      "Values must be whole numbers from 0 to 255.",
      "Lowercase and uppercase HEX codes work the same in CSS.",
      "Going the other way? Use the HEX to RGB Color Converter.",
    ],
    faq: [
      {
        q: "How do I convert RGB to HEX manually?",
        a: "Convert each number to base 16 and pad to two digits. 255 = ff, 128 = 80, 0 = 00, so rgb(255, 128, 0) is #ff8000.",
      },
      {
        q: "What if I need transparency?",
        a: "HEX has an 8-digit form (#RRGGBBAA), or you can use rgba() in CSS. This tool converts the opaque color part.",
      },
    ],
  },

  sprite: {
    seoDescription:
      "Combine several images into one sprite sheet and get the matching CSS for every image. Free online CSS sprite generator, no upload needed.",
    shortName: "CSS Sprite Generator",
    steps: [
      "Press Choose images and select several PNG, GIF, WEBP or SVG files; icons work best.",
      "Pick a LAYOUT (Vertical, Horizontal or Grid) and set the PADDING between images.",
      "Reorder images with the up and down arrows or remove any you do not need; Clear all starts over.",
      "Press Download sprite PNG to save the sheet, then Copy CSS to copy the rules that position each image.",
    ],
    about: [
      "A CSS sprite combines many small images into one file. The browser downloads one image instead of many, which reduces HTTP requests and can speed up pages that use lots of small icons.",
      "Each image is displayed by setting the sprite as a background and shifting its position with background-position. The generated CSS gives you the exact width, height and offset for every image.",
    ],
    tips: [
      "Use images of similar size to keep the sprite compact.",
      "Avoid sprites larger than 8192px on one side; some browsers may refuse to display them.",
      "With HTTP/2 or HTTP/3, sprites matter less than before, but they are still useful for icon sets.",
    ],
    faq: [
      {
        q: "Do I still need sprites in 2026?",
        a: "Less than before, because modern protocols handle many small requests well. Sprites remain handy for large icon sets, game graphics and legacy sites.",
      },
      {
        q: "How do I use the generated CSS?",
        a: "Add the CSS to your stylesheet, then give an element the class for the image you want, for example <span class=\"icon-home\"></span>.",
      },
    ],
  },

  epoch: {
    seoDescription:
      "Convert Unix timestamps to human-readable dates and dates to epoch time, in any time zone or UTC. See the current Unix timestamp live.",
    shortName: "Epoch & Unix Timestamp Converter",
    steps: [
      "To convert a timestamp to a date, paste a Unix timestamp into Enter a timestamp. Seconds, milliseconds, microseconds and nanoseconds are detected automatically.",
      "Press Convert to see the date in UTC, your local time zone and standard formats such as ISO 8601 and RFC 2822.",
      "To convert a date to a timestamp, enter the year, month, day, hour, minute and second, choose a time zone, and press Convert.",
      "Click any result to copy it. The live panel at the top shows the current epoch time and can be paused or copied.",
    ],
    about: [
      "Unix time (also called epoch time or POSIX time) counts the seconds that have passed since 00:00:00 UTC on 1 January 1970, not counting leap seconds. Because it is a single number, it is the standard way for programs, databases and APIs to store and compare moments in time.",
      "A 10-digit number is normally seconds, 13 digits is milliseconds, 16 digits is microseconds and 19 digits is nanoseconds. JavaScript and Java use milliseconds, while Unix tools, PHP and many APIs use seconds.",
    ],
    tips: [
      "If a converted date lands in January 1970, you probably pasted seconds where milliseconds were expected (or the reverse).",
      "Negative timestamps are valid and represent dates before 1970.",
      "Use the time zone selector to see the exact wall-clock time for a given place.",
    ],
    faq: [
      {
        q: "What is the Unix epoch?",
        a: "It is the starting point of Unix time: 1 January 1970 at 00:00:00 UTC. A timestamp is the number of seconds since that moment.",
      },
      {
        q: "How do I get the current Unix timestamp in code?",
        a: "In JavaScript use Math.floor(Date.now() / 1000), in Python int(time.time()), in PHP time() and in a Linux shell date +%s.",
      },
      {
        q: "What is the Year 2038 problem?",
        a: "Systems that store Unix time in a signed 32-bit integer overflow on 19 January 2038. Modern 64-bit systems are not affected.",
      },
    ],
  },

  "speed-test": {
    seoDescription:
      "Measure a page's response time, size, compression, caching and redirects. Free online website speed test with timing breakdown and findings.",
    privacyNote:
      "The URL you enter is sent to our server so it can fetch the page. We do not save it ourselves, but it may appear in our hosting provider's logs. Please don't test URLs that contain passwords, private tokens or personal information.",
    shortName: "Website Speed Test",
    steps: [
      "Enter the full address of the page you want to test, for example https://example.com.",
      "Press Test speed and wait a few seconds while the page is fetched.",
      "Read the headline numbers: status, total time, time to first byte, HTML size and amount transferred.",
      "Review the Timing breakdown, Page contents, Redirect chain and Findings for suggestions, then press Copy summary if you want to share it.",
    ],
    about: [
      "The test requests your page from our server and measures how long each stage takes: DNS lookup, TCP connect, TLS handshake, waiting for the first byte and downloading the response. It also checks whether the page is compressed, how it is cached, which HTTP version it uses and how many redirects it follows.",
      "Time to first byte (TTFB) shows how quickly your server starts to respond. A high TTFB usually points to slow hosting, heavy server-side work or missing caching.",
    ],
    tips: [
      "Test several times; a single result can vary with network conditions.",
      "Look at the redirect chain: each extra redirect adds waiting time before the page even starts to load.",
      "Enable compression (gzip or Brotli) and caching to cut transferred size and repeat-visit time.",
    ],
    faq: [
      {
        q: "Does this test full page rendering?",
        a: "No. It measures the HTML request and summarizes the page's contents. For rendering metrics such as Core Web Vitals, use a browser-based tool like Lighthouse as well.",
      },
      {
        q: "Why is the result different from my browser?",
        a: "The request is made from our server, not from your device, so location, caching and network conditions differ.",
      },
    ],
  },

  permissions: {
    seoDescription:
      "Calculate Unix chmod permissions: tick read, write and execute boxes or enter an octal value. Get the numeric, symbolic and command forms.",
    shortName: "Permissions Calculator",
    steps: [
      "Tick the read, write and execute boxes for Owner, Group and Others, or type an OCTAL value such as 755.",
      "Optionally enter the FILE OR FOLDER name and tick Recursive (-R) to include everything inside a directory.",
      "Read the OCTAL value, SYMBOLIC form and chmod command shown for your selection.",
      "Press Copy command, Copy octal or Copy symbolic and use it in your terminal, for example chmod 755 file.sh.",
    ],
    about: [
      "Unix and Linux file permissions are set for three classes of user: the owner, the group and everyone else. Each class can have read (4), write (2) and execute (1) permission, and the numbers are added together to make one digit. 7 = read + write + execute, 6 = read + write, 5 = read + execute, 4 = read only.",
      "So chmod 755 gives the owner full access and everyone else read and execute, which is the usual setting for scripts and web directories. chmod 644 is the usual setting for regular files such as web pages.",
    ],
    tips: [
      "Avoid chmod 777 on a server; it lets anyone modify the file.",
      "Directories need the execute bit so users can enter them.",
      "A fourth leading digit sets special bits such as setuid, setgid and sticky.",
    ],
    faq: [
      {
        q: "What does chmod 755 mean?",
        a: "The owner can read, write and execute (7); the group and others can read and execute (5).",
      },
      {
        q: "What permissions should web files have?",
        a: "Commonly 644 for files and 755 for directories, but check your host's recommendations.",
      },
    ],
  },
};
