# Humanizer audit: ledes-billing-format (2026-12-18 revision)

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes: humanize, audit, final_fix

## What was reviewed

Read the complete pre-edit article at `publishing/humanizer/ledes-billing-format.before.md` (saved at commit cba2a0cbd488938dcc8c06301f51fbd06ed655ac, sha256 279ed1a47c663e3a2fc3fb4a592b3954fe2ead35d948aa303ae049d187e500eb), including the H1, all six body sections, the comparison table, every FAQ question and answer, the inline service link, and the References list. Then reviewed the final edited source at `publishing/2026-12-18/ledes-billing-format.md` section by section and mirrored every change into `lib/december18-blog.ts`.

## Edits made in humanize, audit, and final_fix

1. Fixed the reviewer's dense-paragraph finding in the FAQ answer for "Can a PDF bill be called LEDES?" Merged the one-word "No." into the first sentence so the rendered question-plus-answer paragraph now has three sentences instead of four: "No, a PDF is just a picture of a bill, while LEDES is structured data. A PDF can be converted, but a person or tool must check the fields." Kept every fact: a PDF is a picture, LEDES is structured data, conversion is possible, and a person or tool must check the fields.
2. Split long sentences and paragraphs at natural idea boundaries in the LEDES definition, 1995 group history, 1998 standard history, benefits error checking, Brightflag 48% PDF figure, implementation review step, and the failed-file resend advice. Every body paragraph and FAQ paragraph now stays at two or three short sentences.
3. Replaced stiff or stock wording with simpler words while keeping the same claims: "supply from" became "has in", "publishes" became "offers" or "has", "arrived" became "came", "approved" became "passed", "issued", or "put out", "retyping" became "retype", "accepts" became "takes", "Structured lines" became "The lines", "The benefits have limits" became "The format has limits", and "rejections" became "each reject" or "rejects".
4. Removed the document-narration opener "The table shows the main versions at a glance." and kept the source note and rule-book check. Replaced the clipped contrast "Fix the cause, not just the line." with "Fix the cause so the line stays fixed." Removed the repeated "help" in the internal billing reporting support handoff sentence while preserving its link target.
5. Kept the title, headings, comparison table, FAQ questions, reference labels and URLs, all source attributions, dates, field counts, percentages, sample error message, and internal link unchanged.

## Checks

- Word count: 2611 whitespace words including title, headings, table, FAQ, and references; inside the 2,000-2,950 target.
- Humanizer gate on the final Markdown: 2266 prose words, 261 sentences, average sentence length 8.68 words, estimated Flesch-Kincaid grade 3.85, 0 sentences over 25 words. `humanizer_gate.review_errors` returns no errors.
- Rendered paragraph check on the mirrored article data: no body or FAQ paragraph exceeds three sentences, including the bold FAQ question plus answer.
- No em dashes, en dashes, curly quotes, staged openers, or chatbot residue.
- Before SHA256: 279ed1a47c663e3a2fc3fb4a592b3954fe2ead35d948aa303ae049d187e500eb
- Final SHA256: 5479933fbd85f0a75e697d371f68a6480d5f617ca51255bd68d5c1ed42ab2e28
