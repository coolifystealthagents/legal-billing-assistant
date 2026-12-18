# LEDES Billing Format

## What is the LEDES Billing Format?

LEDES stands for Legal Electronic Data Exchange Standard. It is a shared format for legal bills and billing data. Law firms and clients use it to send and read bills without retyping facts.

A LEDES file holds data in a set order. It is not a paper scan or a PDF.

Each field holds one fact. That fact can be a date, a name, a task, an hour, or a rate.

The LEDES Oversight Committee (LOC) runs the standard. It is a volunteer, not-for-profit group. Its members come from law firms, clients, and vendors.

The group formed in 1995. It wanted an open way to swap billing data.

The format rests on five simple rules. It should stay simple and mean one clear thing.

It should only ask for facts a firm can supply from its billing system. The rules should also meet each side's needs.

A LEDES file can hold more than invoice totals. A full file links each line to a timekeeper, a matter, and a task. It can also show expenses, taxes, and credits on the bill.

Some fields carry UTBMS codes. UTBMS stands for Uniform Task-Based Management System.

These codes sort legal work into tasks, activities, and expenses. That helps clients see where their money went.

The standard covers more than bills too. LOC also publishes formats for legal budgets and timekeeper data. Some firms use those files to share rates and budgets with bills.

A file still needs clean input. The format helps computers read the data.

But it does not write the bill. Your firm must enter the right time, rates, and codes first.

## History and Evolution of LEDES

LOC began as an informal group in 1995. Its first aim was a common way to share billing data. The group became the LEDES Oversight Committee and still keeps the standard.

The first LEDES standard came out in 1998. A cross-industry group led by PricewaterhouseCoopers built it for e-billing. The group updated it soon after and replaced it with LEDES 1998B.

LEDES 1998B uses plain text with a pipe mark between fields. It has 24 fields. It is still the most used e-billing standard in the US.

LOC says it does not plan to change this format again. The guide was last revised in August 2014 for timekeeper classes.

Firms with global clients needed more fields. A UK group called LITIG proposed a standard in 2004. LOC approved a test version in 2005 and made LEDES 1998BI official in 2006.

LEDES 1998BI also uses pipe marks. Its January 2020 version has 52 fields.

It adds room for tax, addresses, and timekeeper classes. LOC says future global changes will go through the XML family.

LEDES 2000 came next, and it is now retired. The LOC page says it is no longer supported. The XML work moved to XML 2.0, which LOC approved in 2006.

The XML family has grown in steps. XML 2.1 arrived in 2008.

XML 2.2 arrived in 2020. Updates in March 2023 and April 2026 added fields, a new rate method, and math fixes.

Error codes are a newer part of the standard. LOC approved version 1 in 2020.

Version 2 came in September 2024. It lists 65 unique errors for fields across the LEDES formats.

## Benefits of Using LEDES for Legal E-Billing

One shared format cuts retyping. A firm exports a file from its billing system.

The client system reads the same fields. No one has to rekey the bill.

Reviews get faster. A reviewer can sort lines by timekeeper, task, or matter.

A PDF hides that data from simple filters. So a team must read it by hand.

Clients gain a clear view of costs. Each line can tie to a task or phase.

Legal teams can then compare spend across firms. They can watch for repeat or missing work.

Billing problems are easier to spot. A system can flag a bad rate, a missing matter number, or a broken math rule. The firm can fix the line before the client rejects the whole invoice.

Payment can move faster too. A clean invoice needs fewer emails and fewer redo steps.

Thomson Reuters lists faster processing and lower error risk. It says the format helps both sides.

Reporting gets easier. Structured lines can feed reports on outside counsel spend.

Teams can look at trends across matters. They do not have to type numbers into a sheet by hand.

The format also fits audit work. Each charge can trace back to a time entry or cost. A reviewer can then test a sample without hunting through paper.

The standard is open, so firms can pick their own tools. Firms and vendors can build to the same spec instead of one owner's format. LOC says its rules serve no one single group.

The benefits have limits. A file can use LEDES and still lack UTBMS codes.

The format does not require them. Brightflag notes that this gap can limit spend tracking for a client.

Not every firm sends LEDES files. Brightflag reported in November 2026 that 48% of invoices for US clients in its analysis were PDFs.

Firms should ask each client what format it accepts. Do this before a deadline.

## Types of LEDES Formats and Their Use Cases

LEDES comes in a few file types. The two main groups are the 1998 pipe text formats and the XML formats.

Each client platform picks the format it can accept. So the client's rule comes first.

| Format | Shape | Current details | Good fit | Watch before use |
| --- | --- | --- | --- | --- |
| LEDES 1998B | Plain text with pipe marks | 24 fields; revised August 2014 | US hourly bills that the client asks for in LEDES | Brightflag says it lacks tax and AFA detail; confirm client rules |
| LEDES 1998BI | Plain text with pipe marks | 52 fields in version 5 (January 2020) | Bills sent outside the US or with one tax line | LOC says it will not change again; global changes move to XML |
| LEDES XML 2.0 | XML file | 172 data elements in 15 segments (2.0.4, 2023) | Clients that want a basic XML bill with tax and AFA detail | Confirm the client has installed the newer schema |
| LEDES XML 2.1 | XML file | 205 data elements in 16 segments (2.1.5, April 2026) | More complex tax and reporting needs | The 2026 update fixed a Clients Funds math error; check vendor support |
| LEDES XML 2.2 | XML file | 216 data elements in 18 segments (2.2.2, April 2026) | Tiered taxes and multi-currency rate needs | New rate and math rules need client system support |

The table shows the main versions at a glance. Each detail comes from a LEDES Oversight Committee page. Always check the file version in the client's own rule book.

LEDES 1998B is the simplest place to start. It is a plain text file with a pipe mark between each field.

Its low field count makes it quick to check. But it cannot carry tax or complex fee deals.

LEDES 1998BI serves many global bills. It came from a UK group and adds fields for tax and addresses.

Brightflag calls single tax support its main upgrade. Use it only when the client asks for it.

XML files suit complex matters. They use tags, so a system can nest line items and tax records. XML 2.0 covers many needs after its 2023 update.

XML 2.1 adds tax and rule fields for some places. XML 2.2 adds support for tiered taxes.

New rate rules came in 2023. Versions 2.0.4, 2.1.4, and 2.2.1 let a firm send rates in a timekeeper's home currency.

That cuts repeat rate approvals when exchange rates change. Ask the client's vendor if it has added that version first.

LOC also has other tools. It publishes a budgeting format and a timekeeper attributes format.

A firm may need those for budgets or rate files. But they do not replace a billing format.

The 2026 updates matter for checks. LOC approved XML 2.1.5 and 2.2.2 in April 2026.

Both fix a math error that counted client funds twice in the invoice total. Do not use the new version until the client platform confirms it supports it.

## How to Implement LEDES in Your Law Firm

Start with the client's rule book. Ask which format and version it requires. Ask for its sample file, field rules, and error guide.

Follow the client's instruction page. Do not pick a format from a blog post.

Check your billing system's export list. Confirm that it can produce that exact format and version.

List the fields your system fills now. Note any field it leaves blank or fills with a default.

Clean your master data first. Remove closed clients, old matters, and unused timekeepers.

Fix wrong rates and missing titles. A bad export only passes on bad data in a neat file.

Map each client field to your source record. Write the match on one sheet that staff can read.

Include matter number, timekeeper ID, task code, activity code, and expense code. Your export will follow this map.

Build a small test file from one real matter. Use a matter with hourly time, a cost, and a tax line if it has one.

Send the test to the client's platform before a live bill. Check the import log and fix every error it reports.

Check the math by hand. Add the time lines and costs before export.

Compare each total with the file and the invoice. Do this on the first few files even after the client accepts them.

Set one owner for the handoff. That person checks the export, sends it, and tracks the result.

Keep a log of rejections, the reason, and the fix. One queue keeps fixes from getting lost.

Train staff on the fields they touch. Show them why a task code or a matter ID must be exact.

Short sessions beat a long manual. Let staff flag codes that never fit the real work.

Use a second set of eyes for the first month. The reviewer checks rates, units, and task codes before send. Then track the error rate and cut the review where it stays clean.

Get help for the handoff when volume grows. Our [billing reporting support](https://legalbillingassistant.com/services/billing-reporting-support) team can help check files and prepare a clean handoff. Your firm keeps the final say on every bill and its legal choices.

Keep a dated checklist for each client. Add new rules when the client changes its platform.

Review the list each month. A short check beats a late invoice.

## Common Issues and Best Practices

Missing fields cause many rejects. A blank matter ID or a missing rate will stop a file. Check those fields yourself before you send.

Math errors can spoil a whole file. A wrong total or a bad tax sum can lead to full rejection.

LOC's 2026 XML updates fixed client funds that were counted twice. Check totals on each new version and keep a hand check.

Bad codes are hard to fix later. A task code that does not match the work may raise a client query. Train staff on the code list.

Keep a short guide for common tasks. UTBMS codes are optional in LEDES, so confirm each client's rule.

Tax and exchange rate rules cause trouble. A basic 1998B file cannot carry tax lines. A global bill may need 1998BI or an XML format.

Use the version the client asks for. Test one tax case.

Duplicate bills still happen. A bill may get sent twice after a failed import.

Keep a log of file names, dates, and totals. Check that log before a resend.

Errors need a clear owner. Set a fixed path for rejections to reach the billing lead.

Use the LEDES error codes where the client supplies them. The code points to the field, so the fix is faster.

Error codes are now standard. LOC version 2 lists 65 unique errors.

It was approved in September 2024. An example message is "Bulk billing not allowed [1012-0053]." The code names the field and the error.

Keep the rule book current. Clients change formats, rates, and codes over time.

Date each rule update and tell staff before the next bill run. Old notes can cause new rejects.

Watch your format version. New XML versions in 2023 and 2026 added fee and rate features.

A client system may not accept them yet. Confirm support before you switch.

Review one sample of lines each month. Pick a few time entries and trace them to the bill.

Look for odd units, vague text, or wrong codes. Fix the cause, not just the line.

Save a short file log. It should name the file, client, date, totals, and status. When a client asks about a charge, the log cuts search time.

Stop sending once a file fails twice. Check the error message and call the client's vendor. A third blind send can annoy the client and waste the billing team's time.

## Frequently Asked Questions About LEDES Format

**What does LEDES stand for?** LEDES stands for Legal Electronic Data Exchange Standard. The LEDES Oversight Committee maintains it.

**Is LEDES a file format or a software tool?** It is a file format for billing data. Your billing or invoice software makes and reads the file.

**Which LEDES format is most common?** LEDES 1998B is the most used e-billing standard in the US. LOC says it has 24 fields and should not be changed again.

**What is the difference between 1998B and 1998BI?** 1998B is the US text format with 24 fields. 1998BI adds fields for global bills and has 52 fields in its 2020 version.

**Do LEDES files need UTBMS codes?** The format does not require them. Many clients still ask for task, activity, and expense codes to sort spend.

**Is LEDES 2000 still in use?** LOC no longer supports LEDES 2000. Use XML 2.0, 2.1, or 2.2 when a client asks for an XML bill.

**What are LEDES error codes?** They are standard codes that point to a bad field and the type of error. LOC approved version 2 in September 2024 with 65 unique errors.

**Can a PDF bill be called LEDES?** No. A PDF is a picture of a bill, while LEDES is structured data. A PDF can be converted, but a person or tool must check the fields.

**Why does a client reject my LEDES file?** Common causes include a missing field, a math error, or a bad code. Read the import error and check the exact field it names.

**How do I choose the right LEDES format?** Use the format and version in the client's billing rules. Send a test file first and confirm the client system accepts it.

**Does LEDES handle tax?** LEDES 1998B has no tax fields, while 1998BI and the XML formats add tax support. XML 2.2 adds support for tiered taxes.

## References

- [LEDES Oversight Committee](https://ledes.org/).
- [LOC, LEDES 98B Format](https://ledes.org/ledes-98b-format/).
- [LOC, LEDES 98BI Format](https://ledes.org/ledes-98bi-format/).
- [LOC, LEDES 2000 Format](https://ledes.org/ledes-2000-format/).
- [LOC, LEDES XML Ebilling 2.0 Format](https://ledes.org/ledes-xml-ebilling-ver-2-0-format/).
- [LOC, LEDES XML Ebilling 2.1 Format](https://ledes.org/ledes-xml-ebilling-ver-2-1-format/).
- [LOC, LEDES XML Ebilling 2.2 Format](https://ledes.org/ledes-xml-ebilling-ver-2-2/).
- [LOC, LEDES Error Codes](https://ledes.org/ledes-error-codes/).
- [LOC, Which Format Should I Use?](https://ledes.org/xml-format-differences/).
- [Thomson Reuters, Guide to the LEDES billing format](https://legal.thomsonreuters.com/blog/what-is-ledes-format-and-what-are-its-benefits-for-legal-e-billing/).
- [Brightflag, What is LEDES?](https://brightflag.com/resources/what-are-ledes-files-an-introduction/).
- [Legal Billing Assistant, Billing Reporting Support](https://legalbillingassistant.com/services/billing-reporting-support).
