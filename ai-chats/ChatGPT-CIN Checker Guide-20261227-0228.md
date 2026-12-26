# CIN Checker Guide

**User:** Anonymous  
**Created:** 12/27/2026 0:16:40  
**Updated:** 12/27/2026 0:29:55  
**Exported:** 12/27/2026 2:28:55  
**Link:** [https://chatgpt.com/c/6b300b8e-b8c8-83ee-9677-5401ae3920c2](https://chatgpt.com/c/6b300b8e-b8c8-83ee-9677-5401ae3920c2)  

## Prompt:
27/12/2026, 00:17:13

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

explain me in simple and best prompts i could use

## Response:
27/12/2026, 00:17:21 · gpt-6

> **Searched 13 websites**
>
> 
>
> Worked for 27s

This task is basically asking you to build a **professional Indian Company &amp; LLP Identification Number Checker** for FileSure.

Think of it as a small product that a CA, lawyer, business owner, or company employee can use to verify multiple Indian business registration numbers within seconds.

You don't just have to write code. You have to build, design, test, deploy, and present a complete mini-project.

I'll break it down into simple steps and give you copy-paste AI prompts that you can use with ChatGPT, Claude, Cursor, or Antigravity. 🚀

# 1\. First, understand what you have to build

**FileSure &#124; CIN &amp; LLPIN Checker** (Product concept)

A preview of the expected user experience

**Verify Indian business registration numbers**

Paste CINs and LLPINs below, one per line. Get instant validation and decoded company details.

ENTER CIN / LLPIN NUMBERS

L17110MH1973PLC019786
AAA-1234
U74999DL2020PTC123456

3 entries detected (Ready to validate)

**L17110MH1973PLC019786** (Valid format)

Company · Public · Maharashtra · 1973

---

**AAA-1234** (Valid format)

LLP · LLP Identification Number

Illustrative interface only, not actual validation results.

### What should happen when someone uses it?

1. A user opens your website.
2. Pastes 1 or 100 CINs/LLPINs, each on a separate line.
3. Clicks **Validate All**\.
4. Your application checks each number.
5. It displays the result in a clean table.
6. The user can understand errors and copy or export the results.

### Information you need to display

| Field | Meaning |
|--------|--------|
| Status | Valid / Invalid |
| Identifier type | CIN / LLPIN |
| Company type | Public / Private / OPC / Government, etc. |
| Listing status | Listed / Unlisted |
| State | Registered state code |
| Incorporation year | Year of registration |
| Error | Exact reason for invalidity |

**Important\:** A structurally valid CIN does not automatically mean the company is currently active or that the number is officially registered. Your checker should distinguish format validation from MCA database verification.

# 2\. Understand the CIN format before coding

A CIN contains 21 characters.

Example\:

# L17110MH1973PLC019786

# L

Listing status

# 17110

Industry code

# MH

State

# 1973

Year

# PLC

Company type

# 019786

ROC number

Each part has a specific meaning. The colours are just for explanation.

| Characters | Meaning | Example |
|--------|--------|--------|
| 1 | Listing status | L = Listed, U = Unlisted |
| 2-6 | Industry code | 17110 |
| 7-8 | State code | MH = Maharashtra |
| 9-12 | Incorporation year | 1973 |
| 13-15 | Company type | PLC = Public |
| 16-21 | Registration number | 019786 |

Source: Government's CIN structure documentation. \[[ASI Schedule](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf?utm_source=chatgpt.com#page=23); [ASI Schedule](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24)\]

For the LLPIN, research the exact MCA-issued format and examples before implementing validation. Do not assume every LLPIN must have a hyphen just because the task's example uses one. The MCA Find LLPIN portal is a useful official reference.

# 3\. Recommended technology stack

I would suggest keeping this project simple, modern, and easy to deploy.

| Part | Technology |
|--------|--------|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Validation logic | JavaScript |
| Backend | Not required initially |
| Hosting | Vercel |
| Repository | GitHub |

**Why no backend?**

CIN and LLPIN format checking can happen entirely in the browser. This makes the application fast, free to host, and avoids sending users' input to a server.

You can add MCA database verification later if you have an authorized data source.

# 4\. The best AI prompts to build this project

My recommendation: don't give AI one giant prompt saying "build everything."

Work in phases. First make AI understand the requirements, then research, then design, then code, then test.

These are the prompts I'd personally use.

## Phase 1 - Research and planning

(Start here)

**Prompt 1: Research the CIN and LLPIN formats**

**standard: **

I am building a professional web application for FileSure.in.

The project is called "CIN & LLPIN Checker".

Before writing any code, research the official Indian Corporate Identity Number (CIN) and Limited Liability Partnership Identification Number (LLPIN) formats.

Requirements:
1. Explain the exact character structure of a CIN.
2. Explain every character position and its meaning.
3. Identify all relevant Indian state and union territory codes.
4. Identify company classification codes, including public, private, government, foreign, OPC and Section 8 companies wherever applicable.
5. Research the exact LLPIN structure and its validation rules.
6. Identify which fields can be decoded directly from the identifier and which require MCA database verification.
7. Find reliable official sources, preferably MCA and government documentation.
8. List all possible validation errors and edge cases.

Create a structured technical research document with examples.

IMPORTANT:
- Do not invent classification codes.
- Do not assume that a correctly formatted identifier is officially registered.
- Clearly distinguish format validation from MCA record verification.
- Do not write application code yet.

**Prompt 2: Plan the application architecture**

**standard: **

Based on the CIN and LLPIN research, design the complete technical architecture for my FileSure CIN Checker.

Technology:
- React
- Vite
- Tailwind CSS
- JavaScript
- Lucide React

The application must:
1. Accept multiple CINs and LLPINs, one per line.
2. Automatically identify the identifier type.
3. Validate each identifier independently.
4. Decode all available information.
5. Explain exactly why an identifier is invalid.
6. Display results in a responsive table.
7. Support empty input, duplicate identifiers, whitespace, lowercase characters, mixed input and very large lists.
8. Allow users to copy individual results and export all results to CSV.
9. Work entirely on the client side for format validation.

Give me:
- Folder structure.
- Component architecture.
- Validation logic architecture.
- Data structures.
- Error-handling strategy.
- Testing strategy.

Do not start coding yet. First explain the architecture and wait for my approval.

## Phase 2 - Design the website

This is extremely important because the task specifically says design counts as much as code.

Don't create a basic student project with a plain textarea and a button. Make it look like a real SaaS tool.

**standard: **

Act as a senior SaaS product designer with experience designing fintech, legal-tech and enterprise compliance applications.

Design a premium, modern interface for FileSure.in called "CIN & LLPIN Checker".

Target users:
- Chartered Accountants
- Company Secretaries
- Lawyers
- Business owners
- Compliance professionals

Design direction:
- Minimal, elegant, trustworthy and professional.
- Premium legal-tech SaaS aesthetic.
- White or soft off-white background.
- Deep navy typography.
- Subtle blue accent colour.
- Very light borders and soft shadows.
- Excellent typography and consistent spacing.
- Avoid excessive gradients, glassmorphism and unnecessary animations.

Required sections:

1. Professional navigation bar with FileSure branding.
2. Hero section explaining the tool in one clear sentence.
3. Large multiline input area with an example placeholder.
4. Clearly visible Validate All button.
5. Live character and identifier counter.
6. Results dashboard showing total, valid, invalid and LLP entries.
7. Detailed results table with:
   - Identifier
   - Validation status
   - Entity type
   - Listing status
   - State
   - Incorporation year
   - Company classification
   - Error details
8. Individual result expansion for more details.
9. Copy results and Download CSV actions.
10. Helpful empty, loading, invalid and success states.
11. Clear disclaimer explaining format validation versus official MCA verification.
12. Professional footer.

Responsive requirements:
- Excellent desktop layout.
- Mobile-first responsive design.
- Horizontally scrollable or appropriately stacked result cards on mobile.
- Comfortable touch targets.
- No overlapping content.

First give me a visual design system:
- Colours and HEX values.
- Font recommendations.
- Typography scale.
- Spacing system.
- Component styles.
- Desktop and mobile layout.

Then implement the design in React and Tailwind CSS.

Make it look like a real product that could launch on FileSure.in tomorrow, not a generic AI-generated dashboard.

## Phase 3 - Start building the actual application

**Prompt 4: Build the project**

**standard: **

Now build the complete FileSure CIN & LLPIN Checker using the approved architecture and design system.

Technical requirements:

1. Create a React + Vite application.
2. Use Tailwind CSS for styling.
3. Use reusable components.
4. Keep all validation logic in separate utility files.
5. Implement CIN validation using the researched official format.
6. Implement LLPIN validation using the researched official format.
7. Decode CIN listing status, industry code, state, incorporation year, company type and ROC registration number.
8. Decode only the information that is genuinely available in LLPIN.
9. Give specific error messages for incorrect length, invalid characters, unknown state codes, unsupported classification codes, invalid year and incorrect structure.
10. Handle mixed CIN and LLPIN inputs.
11. Remove accidental whitespace and handle lowercase input consistently.
12. Identify duplicate entries without silently deleting them.
13. Provide copy-to-clipboard functionality.
14. Provide CSV export.
15. Add a clear distinction between format-valid and MCA-verified.

Important:
- Never mark a company as officially registered based only on regex validation.
- Never invent missing company details.
- Do not use fake company records.
- Keep the code clean, modular and maintainable.
- Make all buttons functional.
- Ensure mobile responsiveness.

Build the complete working application, not just a UI mockup.

After implementation, explain the folder structure and how to run the project locally.

## Phase 4 - Test it like a professional developer

This is where you can make your project stand out.

**Prompt 5: Thorough testing and bug fixing**

**standard: **

Act as a senior QA engineer reviewing my FileSure CIN & LLPIN Checker.

Perform a complete functional and UI testing audit.

Test the following cases:

1. Correctly structured CIN.
2. Correctly structured LLPIN.
3. Empty input.
4. Single identifier.
5. 100+ identifiers.
6. Duplicate identifiers.
7. Lowercase identifiers.
8. Identifiers with leading and trailing spaces.
9. Incorrect CIN length.
10. Incorrect LLPIN length.
11. Invalid state codes.
12. Invalid listing characters.
13. Invalid company classification codes.
14. Alphabetic characters in numeric positions.
15. Numeric characters in alphabetic positions.
16. Random garbage input.
17. Blank lines between identifiers.
18. Mixed CIN and LLPIN entries.
19. CSV download.
20. Copy-to-clipboard functionality.

Also check:
- Mobile responsiveness.
- Desktop layout.
- Accessibility.
- Keyboard navigation.
- Loading and error states.
- Browser console errors.
- Performance with large input lists.

Create a test-case table with expected and actual results.

Fix every issue you discover. Do not simply tell me what is wrong; modify the actual code and verify the fixes.

**My suggestion\:** Don't skip this phase. A website that looks beautiful but incorrectly identifies a CIN will not impress a CA or lawyer.

## Phase 5 - Make it deployment-ready

**Prompt 6: Prepare for production**

**standard: **

Prepare my FileSure CIN & LLPIN Checker for production deployment.

I want to deploy it on Vercel using a public GitHub repository.

Tasks:

1. Review the entire codebase.
2. Remove unused dependencies and unnecessary code.
3. Check for hardcoded secrets.
4. Verify production build.
5. Fix all build warnings and errors.
6. Verify all routes and assets work after deployment.
7. Ensure the website works on mobile and desktop.
8. Add appropriate page title, meta description and favicon.
9. Add a professional README.md.
10. Add setup and installation instructions.
11. Add a description of the CIN and LLPIN validation logic.
12. Document limitations and the difference between format validation and MCA verification.

Give me the exact terminal commands to:
- Initialize Git.
- Create a GitHub repository.
- Commit and push the project.
- Deploy on Vercel.

Do not claim deployment is complete until the public URL has actually been tested.

## Phase 6 - Make your results more useful

**Prompt 7: Improve the results dashboard**

**standard: **

Improve the results experience of my CIN Checker.

I want the results to be useful for CA professionals and legal teams.

Add:
- Summary cards for total identifiers, valid formats, invalid formats and duplicates.
- Search and filter results.
- Separate CIN and LLPIN labels.
- Expandable detailed breakdown of each identifier.
- Clear error explanations instead of generic "Invalid CIN".
- Copy individual identifiers and decoded results.
- Export results to CSV.
- Select all and copy all.
- Clear all input and results functionality.

For invalid identifiers, explain the exact character position and expected format.

For LLPINs, show only the information that can actually be determined from the identifier. Do not fabricate state, incorporation year or company classification.

Maintain the existing design system and ensure all features work on mobile.

# 5\. Important: LLPIN research detail

There is one thing I want you to be careful about.

The task gives this example\:

`AAA-1234`

However, don't blindly build your validator around an assumed pattern. MCA documentation confirms LLPIN as an identifier used in official forms, but the publicly accessible MCA material doesn't clearly provide a complete character-by-character specification. Some secondary sources describe different patterns.

Use the supplied example as a test case, research real MCA-issued examples, and document your chosen accepted format. \[[\# Instruction Kit for LLP Form No. 4](https://www.mca.gov.in/bin/dms/getdocument?mds=KaZcHlzhcrAIgaB91TCv3w%253D%253D&type=download&utm_source=chatgpt.com#page=7); [Revised filing steps &amp; FAQs of Form 3 LLP](https://mca.gov.in/content/mca/global/en/help-faq/faqs/e-filing2/revised-filing-steps-faqs-of-form-3-llp.html?utm_source=chatgpt.com); [LLPIN format: read and check an Indian LLP number](https://datagalactica.com/blog/llpin-number-format-check-india?utm_source=chatgpt.com); [How to Check Company Registration Status on MCA Portal (CIN Lookup)](https://protax.co.in/blog/check-company-registration-status-mca-portal?utm_source=chatgpt.com)\]

Also, LLPIN itself does not encode state, incorporation year or listing status. Those require an MCA record lookup. \[[LLPIN Explained: Meaning, Importance, CIN Difference &amp; How to Find It](https://www.ujjivansfb.bank.in/banking-blogs/personal-finance/llpin-meaning-how-to-find?utm_source=chatgpt.com); [Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html?utm_source=chatgpt.com)\]

# 6\. Your GitHub repository

Your final repository should look something like this\:

```text
filesure-cin-checker/
│
├── ai-chats/
│   ├── chatgpt-research.md
│   ├── claude-design.md
│   └── coding-session.md
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── InputSection.jsx
│   │   ├── ResultsTable.jsx
│   │   ├── ResultCard.jsx
│   │   └── SummaryCards.jsx
│   │
│   ├── utils/
│   │   ├── cinValidator.js
│   │   ├── llpinValidator.js
│   │   ├── stateCodes.js
│   │   └── companyTypes.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── tests/
│   ├── cin.test.js
│   └── llpin.test.js
│
├── README.md
├── package.json
└── .gitignore
```

# 7\. The AI chats requirement - don't miss this\!

This is a separate submission requirement, not an optional extra.

They want your actual AI conversations, not AI-generated summaries of those conversations.

Do this\:

1. Use ChatGPT, Claude or your coding AI while developing.
2. Export the complete conversations using a chat-export browser extension.
3. Save the original Markdown exports inside `ai-chats/`\.
4. Open every `.md` file and verify that your own prompts and the AI's full responses are present.
5. Include accessible share links wherever possible.
6. Push the folder to GitHub.

**Important\:** Don't ask ChatGPT to recreate your previous conversation. That won't satisfy their requirement.

# 8\. Your 5-minute project demonstration

Your video should feel like you're explaining your work in a technical interview.

Use this prompt to prepare your presentation\:

**standard: **

Act as a technical interview coach.

I have developed a CIN & LLPIN Checker for FileSure.in using React and JavaScript.

Prepare a natural 5-minute project demonstration script.

Cover:

1. Introduction and the real-world problem.
2. Why CAs, lawyers and business owners need this tool.
3. CIN and LLPIN formats and their differences.
4. Live demonstration of entering multiple identifiers.
5. Demonstration of valid and invalid results.
6. Explain how the validation logic works internally.
7. Explain how I handle edge cases and large input lists.
8. Explain the technology stack and architecture.
9. Explain limitations, especially format validation versus official MCA verification.
10. Conclude with future improvements.

Use simple, confident language suitable for a B.Tech CSE student explaining their own project.

Do not make it sound like a memorised speech. Include possible technical questions an interviewer might ask after the demonstration.

# 9\. Where to deploy and submit

[![Vercel Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/LEj1ZGdFD05-zks2kxt6p7s8B1biu5giG86Z-C9TeAnzf9Cj0bK2B3u7gibTsE-JMO0RD_XlI9Msn1tZQZyofx1pmt1lRVXlxjAq0fBpEJOb28E3wpQUCyZozripJRHrULewINGjcACa7Tmu9PNaywyJ3c84EDh6Gn5DWWkPSu7xsIX8BqdKHJQJhzssc4Fm?purpose=fullsize)](https://seeklogo.com/vector-logo/480587/vercel)

**[Vercel](https://vercel.com/?utm_source=chatgpt.com)**

Free hosting for your React application

---

[![Microsoft to acquire GitHub - AfterDawn](https://images.openai.com/static-rsc-4/MQxBAceGnrUEa4aVYtruFN9023LDri6zwP0riUdkhozgQlDZr5pSjhV80Bw7bGSRJbX3q8HIL-_DEnJVkQp0R8Uc_BE_R-LJUvdgSIVU0wUUviW6N-SykoKlMvY_cSkwsPRwaeCKImnN-Rn-5r80G6ZcC9MFlmuAI2dkxWTMrpjpoOccSANo_rLDTpqgRwGH?purpose=fullsize)](https://www.afterdawn.com/news/article.cfm/2018/06/04/microsoft-to-acquire-github)

**[GitHub](https://github.com/?utm_source=chatgpt.com)**

Public repository containing your source code

---

[![Ministry of Corporate Affairs (@MCA21India) on X](https://images.openai.com/static-rsc-4/RevXxVVp4oDKhuxOMHoKLulABaSfNU3B3IYZfxE32YdNKW5BMBrwB-LyABZ0E-XdNe7YAs--ATvK6JYZrVa681UxsfKSm2E43GCXnM8B7NLS3l2seFQZ664EZTYg6ZvkU84u4AK6gW78D_aQrvHPMKbilAWp5kcO9zV3obXCIaaCUkwo9uUdXUCTHHvM47Jw?purpose=fullsize)](https://x.com/MCA21India/status/2038587486843404747)

**[Ministry of Corporate Affairs](https://www.mca.gov.in/?utm_source=chatgpt.com)**

Official reference for company and LLP information

Your final submission checklist\:

- [ ] Public live website link.
- [ ] Public GitHub repository.
- [ ] Complete `ai-chats` folder with original Markdown exports.
- [ ] Accessible AI conversation share links.
- [ ] Project demonstration video (5-10 minutes).
- [ ] README with setup and technical documentation.

# 10\. My recommended workflow

Don't try to complete everything in one sitting.

1. **Day 1 - Research and planning**
   
   Understand CIN, LLPIN, state codes, company classification and validation rules.
2. **Day 2 - UI/UX design**
   
   Create the FileSure interface, responsive layouts and component design.
3. **Day 3 - Development**
   
   Implement validation, decoding, errors, results and CSV export.
4. **Day 4 - Testing and polishing**
   
   Test edge cases, mobile responsiveness and large inputs.
5. **Day 5 - Deployment and presentation**
   
   Push to GitHub, deploy on Vercel, export AI chats and record your video.

## One final recommendation

Since you're already familiar with Python, JavaScript, GitHub and deploying projects using Vercel, I would use **React + Vite + Tailwind CSS with pure JavaScript validation** rather than unnecessarily introducing a backend.

And one thing: don't let AI do all the work without understanding it. You should be able to explain\:

- How your CIN regex works.
- How you decode individual CIN characters.
- How your application distinguishes CIN from LLPIN.
- How you handle invalid inputs.
- Why format validation isn't the same as official verification.

**Start with Prompt 1, get the research document, and then move to Prompt 2.** That's the best way to build something you can confidently demonstrate in an interview. 💙



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)