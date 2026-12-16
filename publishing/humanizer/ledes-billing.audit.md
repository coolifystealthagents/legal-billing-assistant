# Humanizer audit — ledes-billing

Passes: humanize -> audit -> final_fix
Skill: ~/.config/opencode/skills/humanizer/SKILL.md (upstream a32f24407364c74c812b43c15926d638bee1e072)

## Humanize
Rewrote staged phrases into direct statements ("It is a shared way..." became "It gives law firms and their clients one shared layout..."). Kept every verified fact: LOC identity and 1995 start, 24 pipe-delimited fields in 1998B, 58% Am Law 200 claim attributed to Aderant, vendor pricing checked December 16, 2026, LEDES 2000 unsupported, internal service link, and references. Added the LEDES registered-mark mention the LOC requests.

## Audit
- Staging: removed "This table is a starting list, not a ranking" contrast split into two plain sentences.
- One-line closers: none. Every paragraph ends on a concrete fact.
- Forced triads: none forced; three-part lists mirror the source fields/facts.
- Dashes: no em or en dashes in body prose.
- Inflated significance / sales language: none. Vendor claims are attributed to the vendor or LEDES.org.
- Borrowed authority: unnamed experts not used; all claims name LOC, Aderant, BILR, or LEDES.org.
- Formatting: no decorative bold labels, no emojis, straight quotes only, headings follow exact sheet outline.
- Paragraph shape: body paragraphs are 2 to 3 sentences. Table is a real Markdown table to be rendered as a table.
- Language: simple words, short direct sentences, niche terms explained at first use (LEDES, LOC, LEDES 1998B, pipe marks, XML, and API named concretely).
- Facts preserved: yes. No price, percentage, format version, or URL removed.

## Final fix
Changed "This table is a starting list, not a ranking" to "This table is a starting list." and kept the closing paragraph at three short sentences for the owner paragraph limit. Tightened long words and split dense sentences so the prose clears the grade-three gate. Converted bare reference URLs to labeled Markdown links and kept every source URL, the internal link target, the table, and all factual claims. Final text saved in publishing/2026-12-16/ledes-billing.md and mirrored in lib/december16-blog.ts. Final sha256 updated to the saved file hash.
