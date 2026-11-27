# Text Counter

**Mini Project – B.Tech Computer Science and Engineering**

A simple, browser-based text analysis tool that helps users check the length and basic structure of written content. It updates the statistics while the user types, so there is no need to submit the text or wait for a separate result.

## Student Details

| Field | Details |
|---|---|
| Name | Aditya Kathait |
| Roll Number | 250970101007 |
| Class / Section | CSE-A |
| Semester | 3rd Semester |
| Project Title | Text Counter |
| Project Type | Mini Project |

## About the Project

Text Counter is a web application for analysing text. A user can type or paste content into the editor and view useful statistics such as the number of words, characters, sentences and paragraphs. The application also provides tools to search for words, highlight matching text, review frequently used words, estimate reading and speaking time, and import or export text files.

The project is designed with a clean interface so that the main tools are easy to find. It also supports light and dark themes. Text analysis and file handling are performed in the browser; the application does not need to send the text to a server to calculate the displayed statistics.

## Main Features

- **Live word count:** Updates the word total as the text changes.
- **Character count:** Shows the total number of characters, including spaces.
- **Characters without spaces:** Shows the character total after whitespace is removed.
- **Sentence and paragraph count:** Gives an estimate of the number of sentences and non-empty text lines/paragraph blocks.
- **Reading and speaking time:** Estimates reading time using an adjustable words-per-minute (WPM) setting and speaking time using the project's 130 WPM estimate.
- **Word frequency:** Lists up to ten frequently used words. Common English stop words can be excluded from this list.
- **Search and highlight:** Finds text in the editor, with options for case-sensitive and whole-word matching.
- **Text file support:** Uploads supported plain-text files and downloads the current text as a TXT file.
- **Copy, clear and undo:** Copies the text, clears the editor, and allows the most recently cleared text to be restored.
- **Sample text:** Loads sample content so the tool can be tried immediately.
- **Responsive interface:** Provides navigation and a layout intended for desktop and smaller screens.
- **Light and dark themes:** Lets the user switch the appearance; the selected theme is saved in the browser.
- **Privacy information:** Explains how text and theme preferences are handled.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Builds the user interface from reusable components |
| TypeScript | Adds types to the application code |
| Vite | Runs the development server and builds the project |
| Tailwind CSS | Styles the pages and supports responsive layouts |
| Lucide React | Supplies interface icons |
| Browser APIs | Support local file reading, downloads, clipboard actions and browser storage |

## Project Structure

```text
text-counter/
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── PrivacyModal.tsx
│   │   └── TextCounterWorkspace.tsx
│   ├── data/
│   │   └── content.ts
│   ├── utils/
│   │   └── textAnalytics.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Important Files

- `src/utils/textAnalytics.ts` contains the functions used to extract words, count sentences and paragraphs, calculate statistics, and find word frequencies.
- `src/components/TextCounterWorkspace.tsx` contains the main text editor and its controls.
- `src/components/` contains the page sections, navigation, theme control, FAQ, contact area and privacy modal.
- `src/App.tsx` brings the main components together.
- `index.html` contains the page title, description and search/social metadata.

## Requirements

Install the following before running the project:

- Node.js (a current LTS release is recommended)
- npm (included with Node.js)
- A modern web browser
- A code editor such as Visual Studio Code

## Installation and Setup

1. Download or extract the project folder.
2. Open the folder in Visual Studio Code.
3. Open the integrated terminal in the project directory.
4. Install the dependencies and start the development server.

**Dependency note:** The supplied `package.json` lists Vite 8 and `esbuild` 0.25. These versions have a peer-dependency mismatch. Update `esbuild` to a compatible version before installing the remaining dependencies:

```bash
npm install -D esbuild@^0.28.0
npm install
```

If the project has already been installed with an old lockfile and the conflict remains, remove the generated dependency folder and lockfile, then install again.

PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

5. Start the project:

```bash
npm run dev
```

6. Open the local address printed in the terminal. In the supplied project configuration, Vite uses port **3000**, so the address is normally:

```text
http://localhost:3000/
```

## Other Available Commands

```bash
npm run build
```
Creates the production build in the `dist` folder.

```bash
npm run preview
```
Runs a local preview of the production build.

```bash
npm run lint
```
Runs the TypeScript check configured by the project.

## How to Use the Application

1. Open Text Counter in your browser.
2. Type or paste text into the main editor, or load the sample text.
3. Read the live statistics displayed by the application.
4. Change the reading-speed setting if you want a different reading-time estimate.
5. Enter a word or phrase in the search field to find and highlight matches. Use **Match Case** or **Whole Word** when needed.
6. Use the word-frequency list to inspect repeated terms. Selecting a listed word can add it to the search.
7. Upload a supported text file, copy the text, or download the current content as a TXT file.
8. Use **Clear All** to empty the editor. The undo option can restore the most recently cleared text.
9. Switch between light and dark themes using the theme control in the header.

## How the Text Analysis Works

The analysis functions are implemented in `src/utils/textAnalytics.ts`.

- **Words:** The application extracts words using a regular expression. It supports Unicode letters and numbers, internal apostrophes and hyphens, and formatted numbers such as decimals.
- **Characters:** The total uses the JavaScript string length, so spaces and line breaks are included.
- **Characters without spaces:** Whitespace characters are removed before the length is calculated.
- **Sentences:** The text is divided using sentence-ending punctuation. The function also handles some common abbreviations, decimal numbers and multi-period acronyms.
- **Paragraphs:** Non-empty lines are counted after splitting the text at line breaks.
- **Reading time:** Word count is divided by the selected reading speed. The default is 200 words per minute.
- **Speaking time:** The estimate uses 130 words per minute.
- **Word frequency:** Words are converted to lowercase and counted. By default, a list of common English stop words is excluded, and up to ten results are shown.

These are practical estimates based on the project's implemented rules. They may not match every writing style or every language perfectly.

## Privacy

The project's text analysis and text-file processing take place in the browser. The privacy information in the application states that entered or uploaded text is not sent to an external server for analysis. The selected light/dark theme is stored in the browser's local storage.

The contact form validates the entered details and prepares an email link; it does not include a server-side message-submission service in the supplied code.

## Possible Future Improvements

- Add support for more document formats, such as DOCX and PDF.
- Add language selection for word and sentence analysis.
- Allow users to export statistics as a report.
- Add custom word and character limits.
- Improve sentence detection for abbreviations and different writing styles.
- Add automated tests for the text-analysis functions.

## Conclusion

Text Counter brings several everyday writing checks into one small web application. It gives users quick feedback on text length and structure, along with search, word-frequency and file tools. Building this project provided practical experience with React components, TypeScript, browser APIs, responsive styling and basic text-processing logic.

---

**Submitted by:** Aditya Kathait  
**Roll Number:** 250970101007  
**CSE-A | 3rd Semester**
