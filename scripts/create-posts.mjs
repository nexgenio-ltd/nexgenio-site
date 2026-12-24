#!/usr/bin/env node
/**
 * Creates blog posts in Strapi and publishes them.
 * Idempotent: posts that already exist (matched on slug) are skipped.
 * Run via .github/workflows/create-strapi-posts.yml
 */

const STRAPI_URL = process.env.STRAPI_URL || "https://nexgenio.com/cms";
const TOKEN = process.env.STRAPI_WRITE_TOKEN;
if (!TOKEN) { console.error("STRAPI_WRITE_TOKEN not set"); process.exit(1); }

const ASSETS = "https://assets.nexgenio.com/blog/headers";

const posts = [
  {
    title: "\u20ac300,000 for 200 pages. Still sitting on a shelf. What was actually missing?",
    slug: "300k-shelf-what-was-missing",
    publishedDate: "2026-08-28",
    excerpt: "An organisation spent \u20ac300,000 on external consultants for ISO 27001 certification. Twelve months later, nobody inside knows how to operate the management system. The gap between documents and culture is where governance fails.",
    metaTitle: "\u20ac300,000 for 200 pages. Still sitting on a shelf. What was actually missing?",
    metaDescription: "Why expensive ISO 27001 certification projects fail when the organisation cannot operate the management system the consultants built.",
    featuredImageUrl: `${ASSETS}/post-2-300k-shelf-article-og.png`,

    body: `A mid-sized organisation spends \u20ac300,000 on external consultants to achieve ISO 27001 certification. Six months later, the auditors sign off. The deliverable is impressive: 200 pages of policies, procedures, risk registers, and statements of applicability. The certificate goes on the wall. The documents go into a SharePoint folder. And there they stay.

Twelve months on, the information security manager leaves. The risk register has not been updated since the audit. Incident response procedures exist on paper, but nobody has rehearsed them. Internal audits are overdue. When a client asks for evidence of continuous improvement, the team scrambles to reconstruct what the consultants built, because nobody inside the organisation truly understands how to operate it.

This is the default outcome when certification is treated as a project with a finish line rather than an operating system with a daily rhythm.

## The gap between documents and culture

The consultants delivered exactly what they were paid to deliver: documentation that satisfies the standard. The problem is that documentation is only one layer. Beneath it sits something harder to purchase. The knowledge to interpret the policies. The habits that turn procedures into reflexes. The ownership that makes a risk register a living tool rather than a static spreadsheet.

This is the culture and adoption gap. It sits between what an organisation possesses on paper and what it can actually execute on a Tuesday morning when something goes wrong. Closing that gap requires people inside the organisation who understand the management system deeply enough to run it, challenge it, and improve it. It requires competence, and competence is built through structured development like the [ISO 27001 Lead Implementer](/training/iso-27001-lead-implementer.html) pathway, where practitioners learn to design, build, and sustain an ISMS from the inside.

## Documentation is a starting point

A policy document answers the question "what should we do?" Operating rhythm answers the harder questions: who reviews this, how often, what triggers an update, and how do we know it is working? Without that rhythm, the management system decays quietly. Compliance becomes a point-in-time snapshot rather than a continuous state.

The organisations that get lasting value from certification are the ones that invest in internal capability alongside external expertise. They build teams who own the system, who can adapt it when the business changes, and who treat governance as something they live inside rather than something they reference occasionally.

## What NexGenio delivers

NexGenio builds governance architecture that organisations can operate themselves. That means designing management systems with clear ownership, embedded review cycles, and practical operating rhythms that fit the way the business actually works. It means developing the internal competence to sustain, challenge, and evolve the system long after the consultants have left.

The result is compliance as a living discipline. A daily operating reality where policies, risk decisions, and continuous improvement are woven into how the organisation functions. The certificate on the wall reflects something real: a culture that owns its governance and knows how to keep it running.

That is what \u20ac300,000 should buy. The question is whether it did.`
  },
  {
    title: "Third redesign. Same deadline, six months gone. What actually needed fixing was the translation.",
    slug: "third-redesign-translation-gap",
    publishedDate: "2026-08-29",
    excerpt: "An organisation redesigns its ISMS for the third time as new regulations arrive. Each redesign takes months. The problem is the translation layer between regulatory text and technical implementation.",
    metaTitle: "Third redesign. Same deadline, six months gone. What actually needed fixing was the translation.",
    metaDescription: "Why governance architectures break with every new regulation and how building the translation layer once eliminates the cycle of perpetual redesign.",
    featuredImageUrl: `${ASSETS}/post-3-third-redesign-article-og.png`,

    body: `An organisation builds its ISMS around ISO 27001. It works. Controls map to assets, audits pass, the board signs off. Then NIS2 arrives. The security team retrofits the existing architecture, bolting on incident reporting timelines, supply chain obligations, and sector-specific requirements. It takes four months. The structure holds, barely.

Then DORA lands. Financial services oversight, ICT risk management frameworks, third-party concentration risk. The architecture bends again. Another redesign, another five months. Controls overlap in some places and contradict in others. Mapping documents multiply. The team spends more time maintaining cross-references than managing actual risk.

Now the AI Act is on the horizon. The organisation looks at its governance architecture and sees the same pattern about to repeat. A third redesign. The same deadline pressure. Six months already gone across the first two iterations, and the fundamental problem remains untouched.

The architecture keeps breaking because it was built for one framework and extended sideways for each new one.

This is where most organisations focus on the wrong layer. They treat each new regulation as a structural problem, something that requires rebuilding the management system. They reorganise control libraries, rewrite policy hierarchies, and redraw process maps. Each time, the work feels productive. Each time, it produces a system that works for the current set of requirements and fractures the moment a new one appears.

The actual problem sits one level deeper: the translation layer between regulatory obligations and technical implementation.

Every regulation, regardless of its sector or scope, requires the same fundamental translation. Legal language must become operational requirements. Operational requirements must become infrastructure specifications. Infrastructure specifications must become auditable evidence. This translation happens whether the source is NIS2, DORA, ISO 27001, or the AI Act. The steps are structurally identical. What changes is the vocabulary, the reporting cadence, and the scope boundaries.

When governance architecture is built around a single framework's vocabulary, every new framework forces a vocabulary migration. That migration is the redesign. It consumes months, introduces inconsistencies, and leaves the organisation perpetually one regulation behind.

NexGenio builds governance architecture around the translation layer itself. The structure is designed to accept any regulatory obligation as input and produce infrastructure specifications as output, regardless of which framework generated the requirement. New regulations become configuration. The mapping between legal text and technical control exists once, in a form that absorbs additional frameworks without architectural change.

This is what distinguishes a governance system that survives regulatory change from one that requires periodic demolition. The translation competence is the architecture.

Building that competence across frameworks requires specific, structured training. NexGenio's programmes in [NIS2 Lead Implementer](/training/nis2-lead-implementer.html), [DORA Lead Manager](/training/dora-lead-manager.html), [ISO 27001 Lead Implementer](/training/iso-27001-lead-implementer.html), and [ISO 42001 Lead Implementer](/training/iso-42001-lead-implementer.html) develop practitioners who can operate across regulatory boundaries, translating obligations into implementation regardless of the source framework.

The organisation that stops redesigning is the one that built the translation right the first time.`
  },
  {
    title: "DORA compliant? Four people, four different answers.",
    slug: "dora-compliant-four-different-answers",
    publishedDate: "2026-08-30",
    excerpt: "A CISO, a DPO, IT, and a board member each give a different answer to the same DORA compliance question. The problem is language, not knowledge.",
    metaTitle: "DORA compliant? Four people, four different answers.",
    metaDescription: "When four departments define DORA compliance differently, the organisation has a language barrier. Here is how governance architecture creates one shared answer.",
    featuredImageUrl: `${ASSETS}/post-4-four-answers-article-og.png`,

    body: `A CISO, a DPO, a head of IT, and a board member sit in the same room. Someone asks: "Are we DORA compliant?" Four answers come back. The CISO talks about incident reporting timelines. The DPO raises third-party processor contracts. IT points to the disaster recovery test they ran last quarter. The board member recalls a slide deck from an external auditor six months ago. Every answer is partially correct. None of them align.

This scene plays out across financial services firms every week. The assumption is that the organisation has a knowledge problem, that someone needs to read the regulation more carefully or attend one more workshop. But knowledge is already in the room. The real problem is language. Four competent professionals are describing the same obligations using four different vocabularies, shaped by four different operational contexts. DORA does not fail at the point of understanding. It fails at the point of translation.

The regulation itself is precise. It defines ICT risk management frameworks, incident classification taxonomies, third-party oversight requirements, and resilience testing protocols. The text is clear. What is missing is the connective tissue between regulatory text and the infrastructure, processes, and evidence that prove conformance. Each function interprets the requirements through its own lens, builds its own tracking mechanisms, and produces its own version of "proof." The result is fragmented compliance: multiple efforts, overlapping costs, and no single source of truth.

This is where the language barrier becomes expensive. Auditors arrive and ask for evidence. The organisation scrambles to assemble artefacts from five different systems, reconcile conflicting terminology, and construct a narrative that looks coherent. The preparation alone consumes weeks. Gaps appear that were invisible when each team assessed itself in isolation. Remediation becomes urgent rather than planned.

Closing this gap requires more than regulatory awareness. It requires the ability to architect governance structures that connect policy to operations to evidence in one continuous thread. Professionals who hold a [NIS2 Lead Implementer](/training/nis2-lead-implementer.html) credential bring exactly this competence: the ability to decompose regulatory frameworks into implementable specifications and map them to organisational infrastructure. That skill transfers directly to DORA, where the challenge is the same. Turn legal obligations into operational controls, and make compliance observable.

NexGenio builds governance architecture that does precisely this. Regulatory text becomes infrastructure specification. Controls produce evidence continuously, as a byproduct of normal operations. Every stakeholder, from the CISO to the board, works from the same structured language. Compliance status is visible in real time, across every domain DORA touches: ICT risk, incident management, third-party oversight, resilience testing.

When four people answer the same question four different ways, the organisation does not need more expertise. It needs a shared architecture. One language, one evidence base, one answer.`
  },
  {
    title: "DORA compliant since January 2025. Eighteen months later, maintaining it costs more than building it did.",
    slug: "dora-maintaining-costs-more-than-building",
    publishedDate: "2026-08-31",
    excerpt: "A financial services firm hit its DORA deadline on time. Eighteen months later, maintaining compliance consumes 35% of the risk team's capacity. The architecture was optimised for the deadline, not the decade after it.",
    metaTitle: "DORA compliant since January 2025. Eighteen months later, maintaining it costs more than building it did.",
    metaDescription: "Why DORA compliance maintenance costs more than initial implementation and how governance architecture designed for continuous operation changes the equation.",
    featuredImageUrl: `${ASSETS}/post-5-maintaining-costs-article-og.png`,

    body: `A mid-sized financial services firm hits its DORA compliance deadline in January 2025. The programme runs for fourteen months, costs six figures, and finishes on time. Six months later, the CISO reports that maintaining compliance is consuming 35% of the operational risk team's capacity. Evidence gathering alone takes eleven hours per week. Every ICT incident triggers a manual scramble to reconstruct audit trails, map third-party dependencies, and produce documentation that satisfies the regulator. The team built for BAU is now running a permanent compliance operation on the side.

This pattern is remarkably common. According to a 2025 Gartner survey, 62% of organisations that achieved regulatory compliance on schedule reported higher ongoing costs than their initial implementation. For DORA specifically, the numbers are worse. The regulation's five pillars demand continuous proof: live risk registers, tested resilience scenarios, up-to-date third-party oversight, and incident reporting within tight timeframes. Compliance is a present-tense obligation, and the evidence burden compounds quarter by quarter.

The instinct is to throw more people at it. Hire another GRC analyst. Add a reporting layer. Build more dashboards. But the real problem is architectural. Most DORA implementations treat compliance as a project with a delivery date. The governance structures, evidence pipelines, and escalation frameworks are designed to pass an assessment, then bolted onto existing operations afterwards. The result is a parallel workstream that duplicates effort, fragments accountability, and degrades over time as staff rotate and institutional memory fades.

The cost curve only bends when evidence generation becomes a byproduct of normal operations. When ICT risk management, incident classification, and third-party monitoring produce their own audit trails as part of daily workflow, the overhead collapses. A well-architected governance framework reduces evidence gathering from hours per week to minutes, because the evidence already exists in the format the regulator expects.

This is where competence becomes the critical variable. Tools and templates can automate collection, but someone has to design the operating rhythm, calibrate the thresholds, and maintain alignment as the regulatory landscape shifts. Organisations that invest in a [DORA Lead Manager](/training/dora-lead-manager.html) with the authority and skill to own the governance architecture see measurably different outcomes: 40% to 60% reduction in recurring compliance effort within the first operating cycle.

NexGenio builds governance architecture where compliance is an operating condition, sustained through a rhythm that teams can maintain indefinitely. Evidence pipelines are embedded into existing processes. Accountability structures map to real roles, with clear escalation paths that survive staff changes. Resilience testing follows a cadence that keeps the organisation perpetually audit-ready, with no surge effort required when the regulator calls.

The firms that struggle with post-compliance fatigue share one trait. They optimised for the deadline. The firms that operate smoothly share a different one. They optimised for the decade after it.`
  },
  {
    title: "NIS2. DORA. ISO 27001. ISO 42001. EU AI Act. All tracked in one person\u2019s spreadsheet.",
    slug: "five-regulations-one-spreadsheet",
    publishedDate: "2026-09-01",
    excerpt: "Five regulatory frameworks, three departments, one compliance manager holding it all together in a spreadsheet. The problem is architectural: each obligation was implemented independently with no shared control layer underneath.",
    metaTitle: "NIS2. DORA. ISO 27001. ISO 42001. EU AI Act. All tracked in one person\u2019s spreadsheet.",
    metaDescription: "How a unified governance architecture eliminates the spreadsheet that holds five regulatory frameworks together and replaces it with one coherent compliance structure.",
    featuredImageUrl: `${ASSETS}/post-6-one-spreadsheet-article-og.png`,

    body: `A compliance manager opens her laptop on Monday morning. She has fourteen tabs open. One for the NIS2 gap analysis. One for the DORA register of ICT third-party providers. One for the ISO 27001 Statement of Applicability. One for the AI risk assessment the board requested last quarter. One for the spreadsheet that tries to tie it all together.

That spreadsheet is the actual governance architecture. Everything depends on it. And it lives on one person's machine.

This is more common than any executive wants to admit.

Here is what the situation looks like in practice:

- Five regulatory and standards frameworks, each with its own control set, its own evidence requirements, its own audit cycle.
- Controls that overlap across frameworks but are documented separately, creating duplicate work and conflicting records.
- Evidence collected three or four times for the same underlying process, stored in different folders, described in different language.
- A single point of failure: one person who understands how the pieces connect, carrying the mapping in her head and her spreadsheet.
- Every new regulation added to the pile multiplies the workload instead of fitting into an existing structure.

Most organisations diagnose this as a resourcing problem. They hire another analyst, buy another GRC tool, add another tab to the spreadsheet. The backlog shrinks for a month, then grows again.

The real problem is architectural. These frameworks were never designed to be managed in isolation. NIS2 and DORA share incident reporting obligations. ISO 27001 and ISO 42001 share risk methodology and management system structure. The EU AI Act introduces requirements that sit on top of information security controls already mapped elsewhere. When each framework gets its own silo, the organisation does the same work repeatedly and still has gaps between the silos where obligations fall through.

The fix is a single governance architecture that treats all frameworks as parallel views of the same operational reality. Shared controls get mapped once. Evidence gets collected once and tagged to every framework it satisfies. Audit preparation draws from one source of truth, filtered by framework, instead of five separate binders assembled under pressure.

NexGenio builds exactly this. A unified compliance architecture where NIS2, DORA, ISO 27001, ISO 42001, and the EU AI Act sit inside one coherent structure. Obligations are cross-mapped at the control level. Evidence pipelines feed every framework simultaneously. The spreadsheet becomes unnecessary because the architecture itself holds the logic.

This requires people who understand each framework deeply enough to see where they converge. That cross-framework competence is the foundation: professionals trained as [NIS2 Lead Implementer](/training/nis2-lead-implementer.html), [DORA Lead Manager](/training/dora-lead-manager.html), [ISO 27001 Lead Implementer](/training/iso-27001-lead-implementer.html), and [ISO 42001 Lead Implementer](/training/iso-42001-lead-implementer.html), with the operational AI literacy a [Certified AI Manager](/training/caim.html) brings to the table. That combination is what turns five separate compliance projects into one governed system.

One structure. One evidence base. All frameworks. No spreadsheet required.`
  },
  {
    title: "The system was built correctly. The audit found the evidence wasn\u2019t there.",
    slug: "system-built-correctly-evidence-missing",
    publishedDate: "2026-09-02",
    excerpt: "An ISO 27001 surveillance audit finds a well-designed ISMS with a critical gap: controls exist but evidence of their operation does not. Building a system and operating it are different disciplines.",
    metaTitle: "The system was built correctly. The audit found the evidence wasn\u2019t there.",
    metaDescription: "Why well-designed management systems still fail surveillance audits and how evidence-producing infrastructure closes the gap between built and operating.",
    featuredImageUrl: `${ASSETS}/post-7-evidence-missing-article-og.png`,

    body: `A mid-sized services firm passes its ISO 27001 Stage 2 certification. The ISMS is well designed. Policies are thorough, risk treatments are mapped, and the Statement of Applicability covers every relevant control. Twelve months later, the surveillance auditor asks a simple question: "Show me evidence that access reviews were performed quarterly as your policy states." The room goes quiet. The reviews happened. The evidence was never captured.

The nonconformity lands. Leadership is frustrated. They invested heavily in building the system. They hired consultants, trained staff, purchased tooling. The system itself is sound. But the audit outcome tells a different story, because the question was never whether the system was designed correctly. The question was whether anyone could prove it was operating.

This is a pattern that repeats across organisations of every size. The energy goes into architecture. Policies get drafted, controls get selected, frameworks get mapped. That work matters. But it addresses only half the problem. The other half is operational: generating, collecting, and retaining the artefacts that demonstrate each control is functioning as specified, continuously, across every review cycle.

The gap between "built" and "operating" is a discipline gap. Building a management system requires design thinking, risk analysis, and standards expertise. Operating one requires process engineering, automation, and a relentless focus on evidence lifecycles. These are complementary skill sets, and most organisations staff for the first while assuming the second will take care of itself.

It rarely does. Evidence production depends on repeatable, instrumented processes. Access review logs need timestamps, approver identities, and scope records. Business continuity tests need structured outputs that map back to recovery objectives. Incident response exercises need documented timelines and decision trails. When these artefacts are produced manually, they drift. When they drift, surveillance audits surface the gap.

The cost of that gap compounds. A minor nonconformity triggers corrective action, follow-up evidence, and auditor re-review. A major nonconformity can suspend certification. Either way, the organisation spends more time remediating than it would have spent building the evidence infrastructure in the first place.

NexGenio closes this gap by translating compliance specifications into operational infrastructure that produces evidence continuously. Every control requirement becomes a process with defined inputs, outputs, and retention rules. Evidence generation is embedded into daily operations, so the artefacts exist as a byproduct of the work itself. When the auditor asks for proof, the proof is already there.

This approach draws on deep fluency in the standards themselves. NexGenio's [ISO 27001 Lead Implementer](/training/iso-27001-lead-implementer.html) expertise ensures that information security controls are mapped precisely to evidence requirements, while [ISO 22301 Lead Implementer](/training/iso-22301-lead-implementer.html) capability brings the same rigour to business continuity, where exercise records and recovery test outputs must demonstrate readiness across every planning cycle.

The system was built correctly. The next step is making sure the evidence proves it, every single time.`
  },
  {
    title: "Certified. Audited. Passed. Still no governance.",
    slug: "certified-audited-passed-no-governance",
    publishedDate: "2026-09-03",
    excerpt: "A fully ISO 27001 certified organisation passes every audit but has no governance. The CISO runs the ISMS and reports on its effectiveness. The board nods. There is no separation between operation and oversight.",
    metaTitle: "Certified. Audited. Passed. Still no governance.",
    metaDescription: "Why ISO 27001 certification and successful audits do not equal governance, and what real board-level oversight looks like.",
    featuredImageUrl: `${ASSETS}/post-8-no-governance-article-og.png`,

    body: `A mid-sized financial services firm. ISO 27001 certified for three years running. External audits passed every cycle. Surveillance visits completed on schedule. The ISMS is maintained, the risk register updated, the statement of applicability current.

The board receives a quarterly slide deck. Ten minutes. Green across the board. Nods. Next agenda item.

No one asks who prepared the slides. No one notices that the same team operating the ISMS is also reporting on its effectiveness. No one questions whether the controls are delivering value or simply existing.

Certified. Audited. Passed. And still, governance is absent.

This is the gap. Compliance confirms that controls exist. Governance asks whether those controls serve the business. Compliance is a system. Governance is a discipline. They overlap, but they are different things, and one does not produce the other automatically.

The pattern repeats across industries. The information security team builds the management system, runs internal audits, manages corrective actions, and then presents its own scorecard to leadership. There is no separation between operation and oversight. The people doing the work are the same people evaluating the work. The board has visibility, technically. It has independence, never.

Governance requires three structural commitments.

First, separation. The function that operates the ISMS cannot be the sole function that evaluates its performance. Oversight needs a distinct line of sight, free from the incentives of the operating team.

Second, board-level independent visibility. Leadership needs direct access to performance data, risk trends, and control effectiveness. Filtered through the operating team, that data arrives pre-interpreted. Governance means the board can see for itself.

Third, accountability for value delivery. Controls cost money. They consume time. They impose constraints on how teams work. Governance holds the organisation accountable for ensuring those costs produce outcomes: reduced exposure, faster incident response, measurable resilience. A certificate confirms the system exists. Governance confirms the system works toward something.

This is where structured capability matters. Professionals trained through an [ISO 27001 Lead Implementer](/training/iso-27001-lead-implementer.html) programme understand how to build a management system. They also understand where the management system ends and governance begins. That boundary is where most organisations stall.

They pass the audit. They renew the certificate. They never build the oversight layer that turns compliance activity into business steering.

NexGenio delivers governance as the discipline that connects compliance to business outcomes. Real separation between operation and oversight. Real board visibility, independent of the operating team. Real accountability for whether controls deliver value or simply persist.

The certificate says the system is in place. Governance makes sure it is going somewhere.`
  },
  {
    title: "Your board is now personally liable. Nobody gave them a way to see the risk.",
    slug: "board-personally-liable-risk-invisible",
    publishedDate: "2026-09-04",
    excerpt: "NIS2 Article 20(2) makes management bodies personally liable for cybersecurity oversight. Most boards approve risk reports they cannot meaningfully evaluate. Oversight becomes a signature.",
    metaTitle: "Your board is now personally liable. Nobody gave them a way to see the risk.",
    metaDescription: "How NIS2 Article 20(2) personal liability exposes the translation gap between technical cybersecurity risk and board-level governance.",
    featuredImageUrl: `${ASSETS}/post-9-board-liable-article-og.png`,

    body: `NIS2 Article 20(2) is unambiguous. Management bodies are personally liable for overseeing cybersecurity risk management. The directive does not assign this duty to the CISO, the IT department, or a compliance team. It assigns it to the board.

So the board asks to see the risk.

The CISO prepares a 47-slide deck. It covers threat vectors, vulnerability scan results, patching cadence, SIEM alert volumes, and a colour-coded heat map. The presentation is thorough, technically sound, and entirely opaque to anyone whose expertise sits outside information security. The board listens, asks a few clarifying questions, and approves the report. The item moves to the next agenda slot.

Oversight just became a signature on a page.

This pattern repeats in organisations across every sector now falling under NIS2 scope. The board carries personal liability for a domain it was never equipped to evaluate. Directors are expected to oversee risk they cannot interpret, challenge assumptions they lack the framework to test, and make informed decisions using material designed for a different audience entirely. The gap is structural. It sits between the technical reality of cybersecurity posture and the decision language a board uses to govern.

That gap is where liability accumulates.

When a regulator investigates after an incident, the question will be straightforward: did the management body exercise effective oversight? Approving a slide deck the board could not meaningfully interrogate does not meet that threshold. Personal liability under Article 20(2) demands demonstrable competence and genuine engagement with the risk landscape. A [NIS2 Lead Implementer](/training/nis2-lead-implementer.html) programme builds exactly this competence, equipping leaders to bridge the distance between technical controls and governance accountability.

The missing piece in most organisations is a translation layer. Technical teams understand the risk in granular detail. The board understands strategic consequence, financial exposure, and operational continuity. These two languages describe the same reality from different positions. Without architecture that connects them, the board governs blind, and the CISO presents into a vacuum.

NexGenio builds the governance architecture that closes this gap. Risk is restructured into board-level decision language: strategic exposure mapped to business objectives, quantified impact scenarios tied to financial thresholds, and clear escalation criteria the board can act on with confidence. Every reporting cycle gives directors the means to evaluate, challenge, and direct. Oversight becomes a functioning control, grounded in material the board is equipped to use.

The result is a leadership team that meets its Article 20(2) obligations with substance. Directors see cybersecurity risk in terms they can govern. CISOs present to an audience that engages with the content. And the organisation replaces ceremonial approval with informed decision-making at the highest level.

Personal liability demands personal understanding. NexGenio delivers the structure that makes both possible.`
  },
  {
    title: "The Cyberbeveiligingswet is live. We are opening the Netherlands.",
    slug: "opening-the-netherlands-cyberbeveiligingswet",
    publishedDate: "2026-09-16",
    excerpt: "The Dutch NIS2 implementation entered into force on 15 August 2026. More than 8,000 organisations are now in scope, each with a register entry to maintain and a management body that signs for it. NexGenio is now serving the Dutch market.",
    metaTitle: "The Cyberbeveiligingswet is live. We are opening the Netherlands.",
    metaDescription: "The Cyberbeveiligingswet entered into force on 15 August 2026, bringing 8,000+ Dutch organisations into NIS2 scope. NexGenio is now serving the Netherlands with governance architecture and a technical partner bench.",

    body: `On 15 August 2026 the Cyberbeveiligingswet entered into force, and the Netherlands moved NIS2 from a directive discussed in advisory notes to national law with a supervisor attached. More than 8,000 Dutch organisations are now in scope.

NexGenio is opening the Netherlands. This post sets out what the law asks for, how we work, and where an organisation can usefully start.

## What the Cyberbeveiligingswet puts in place

The Dutch implementation gives NIS2 a concrete operating shape:

- **A mandatory entity register.** In-scope organisations register through MijnNCSC. The entry is a living record: material changes are reportable within 14 days.
- **A named CSIRT.** NCSC-NL receives incident notifications and provides assistance.
- **A named supervisor.** RDI supervises the majority of sectors. Financial entities answer to DNB and AFM, and personal data obligations remain with the Autoriteit Persoonsgegevens.
- **Board accountability.** Management bodies approve the risk measures, keep themselves trained, and answer for the outcome.

The register entry is the visible part. The substance sits in Article 21, which names ten categories of risk-management measure, and Article 20, which puts the management body's signature on them.

## What we see in the Dutch market

Dutch organisations already run good security engineering. Amsterdam, Rotterdam and Eindhoven have deep benches in pentesting, threat intelligence, OT security and managed detection. The work is strong and the market knows it.

What the Cyberbeveiligingswet adds is a governance question on top of that engineering: who decided this was enough, on what basis, and can the board explain the reasoning to RDI. That is a translation exercise between technical reality and the language a supervisor and a management body use. It is the layer NexGenio builds.

## How we work here

We work as an orchestrator, not a single-vendor stack.

1. **NexGenio provides the governance read.** A structured intake against Article 21 and Article 20, producing a position the board can hold and defend.
2. **A specialist partner provides the technical read.** An independent external assessment from a firm that does that work every day.
3. **Both reads are delivered co-branded.** The client sees two named organisations and two lines of reasoning, which is exactly what makes the conclusion worth something.
4. **Scope is fixed before we start.** The organisation knows the boundary, the deliverable and the fee in advance.

Three independent reads carry more weight with a supervisor than one vendor assessing its own recommendations.

Our delivery model is built around this. Under the EU Services Directive and the Dutch Dienstenwet, advisory services are delivered across the internal market without a separate Netherlands establishment, so a Dutch client works with the same team and the same partner bench from day one. Our scope is governance, NIS2 and DORA: we advise on regulatory obligations and the management systems that satisfy them, which sits outside the licensed perimeter of the Wft.

## Where to start

The **NIS2 Baseline Check** is the entry point. It is a fixed-scope discovery engagement: a governance intake session, an independent technical read from the partner bench, and a written position covering scope determination, the Article 21 measures, the register obligation, and what the board needs to be able to say.

Full detail on scope, the ten measures and the Dutch specifics is on the [NIS2 page](/nis2.html).

To talk it through, [book a scoping call](https://calendly.com/toby-nexgenio/scope_check). Thirty minutes, and you leave it knowing which side of the scope line you sit on.

For teams building the competence in-house, the [NIS2 Lead Implementer](/training/nis2-lead-implementer.html) and [NIS2 Foundation](/training/nis2-foundation.html) pathways develop exactly this capability, and the [DORA Lead Manager](/training/dora-lead-manager.html) programme covers the financial-sector obligations that run alongside it.

The law is in force and the register is open. The organisations that move first get to set their own scope position rather than have one set for them.`
  },
  {
    title: "Your patch policy says 30 days. The turbine says no.",
    slug: "patch-policy-30-days-turbine-says-no",
    publishedDate: "2026-09-16",
    excerpt: "The IT security playbook assumes systems can be patched, rebooted, and restored. Industrial control systems run physical processes where none of those assumptions hold. ISA/IEC 62443 is the standards series built for that difference.",
    metaTitle: "Your patch policy says 30 days. The turbine says no.",
    metaDescription: "Why IT security controls do not transfer to industrial automation and control systems, and how ISA/IEC 62443 closes the gap between corporate policy and the plant floor.",
    featuredImageUrl: `${ASSETS}/post-10-patch-policy-turbine-article-og.png`,

    body: `A security team finishes a strong year. The ISMS is certified, the corporate estate is patched inside thirty days, MFA is everywhere, and the board is satisfied. Then the same policy is extended to the operational side of the business, and it meets a turbine.

The turbine runs a control system from 2011. The vendor will void the support contract if anything is patched outside their validated release. The maintenance window is one weekend in March. A reboot takes the line down, and taking the line down costs more per hour than the entire security budget for the quarter.

The security team is not wrong. The policy is not wrong. It was simply written for a world where systems can be restarted.

## Why the IT playbook does not transfer

Corporate IT optimises for confidentiality first. A compromised laptop gets isolated, wiped, and rebuilt, and the cost is one person's afternoon.

Industrial automation and control systems invert that order. Availability and safety come first, because the system is not processing records, it is holding pressure, moving current, or keeping something at temperature. An automated isolation response that would be prudent on a laptop can trip a process on a plant floor. The safety instrumented system exists precisely so that nothing else gets to make that call.

This produces a set of constraints that most security policies never anticipate:

- **Equipment lifecycles measured in decades.** A control system commissioned in 2011 has another fifteen years to run. "Upgrade to a supported version" is a capital project, not a change ticket.
- **Vendor validation.** Patching outside a vendor's tested release can void support on equipment the business cannot operate without.
- **Protocols without security primitives.** Much of the industrial estate speaks protocols designed when the network was assumed to be physically isolated. They carry no authentication to enable.
- **Change windows measured in hours per year.** Not per month.

None of this makes the estate unsecurable. It makes it unsecurable *by that method*.

## What ISA/IEC 62443 does differently

ISA/IEC 62443 is the international series of standards for the cybersecurity of industrial automation and control systems, developed jointly by the ISA99 committee and IEC Technical Committee 65. It was written from the plant outward rather than from the data centre inward, and three ideas do most of the work.

**Zones and conduits.** Rather than treating the industrial network as one flat thing to be hardened uniformly, the estate is divided into zones of assets with a shared security requirement, connected by defined conduits. The question stops being "is the plant secure" and becomes "what crosses this boundary, and what is allowed to."

**Security levels.** Each zone is assigned a target security level according to the capability of the adversary it needs to withstand, from casual misuse through to a well-resourced attacker with specific knowledge of industrial systems. That allows a safety zone to carry heavy protection while a zone with no safety consequence does not, instead of applying one standard everywhere and failing to fund it.

**Foundational requirements.** Seven of them, covering identification and authentication, use control, system integrity, data confidentiality, restricted data flow, timely response to events, and resource availability. Controls are derived from these rather than borrowed from an IT framework and reinterpreted.

The result is a defensible answer to the turbine. Not "patch it in thirty days," but "this asset sits in a zone at a defined security level, the compensating controls on its conduit are these, and here is the reasoning."

## Where this meets NIS2

The sectors NIS2 covers are not abstract. Energy, drinking water, waste water, transport and manufacturing all sit in scope, and all of them run physical processes. A scope determination that quietly covers only the corporate network has not covered the entity.

That matters for the management body specifically. Under Article 20 the board approves the risk-management measures and answers for them. If the industrial estate was assessed with a framework that assumes systems can be rebooted, the approval rests on an assessment that does not describe the asset. The gap does not show up until a supervisor or an incident asks the question.

This is the same translation problem NexGenio works on everywhere else, with a shorter fuse. Regulatory obligation has to become an operational specification, and on the industrial side the specification has to survive contact with equipment that was commissioned before the obligation existed.

## Where to start

We have added the [ISA/IEC 62443 Lead Implementer](/training/isa-iec-62443-lead-implementer.html) programme to the self-paced catalogue. It covers the series end to end: terminology and IACS networks, system security requirements, maturity models and security levels, risk assessment, supply chain, patching strategy, monitoring, security testing, and incident response for industrial environments.

One thing worth knowing before you enrol. PECB awards the credential tier your evidenced experience supports, so the Lead Implementer credential asks for five years of professional experience with two of them specifically in industrial automation and control management, plus 300 project hours. Coming from IT security with no plant time yet, you qualify for Provisional Implementer on passing and move up as the industrial experience accumulates. Same exam, same course, no retake.

For the regulatory side that sits above it, the [NIS2 Lead Implementer](/training/nis2-lead-implementer.html) pathway covers the directive itself, and the [NIS2 page](/nis2.html) sets out the scope question and the ten Article 21 measures.

If the question is which side of the scope line your industrial estate sits on, [book a scoping call](https://calendly.com/toby-nexgenio/scope_check). Thirty minutes.

The policy was written for machines that can be restarted. The next one needs to be written for the ones that cannot.`
  },

  {
    title: "Your DORA scope may include four obligations you do not have.",
    slug: "dora-article-16-four-obligations-you-may-not-have",
    publishedDate: "2026-09-16",
    excerpt: "DORA contains a simplified regime in Article 16 under which four of the framework obligations fall away entirely. Whether a firm sits inside it is decided by figures that appear on no public register, which is why almost every proposal quotes the full regime by default.",
    metaTitle: "Your DORA scope may include four obligations you do not have.",
    metaDescription: "DORA Article 16 removes four ICT risk management obligations for small and non-interconnected financial entities. The eligibility tests are internal figures, not public data, so the only way to establish the answer is to check.",
    featuredImageUrl: `${ASSETS}/post-11-dora-art16-article-og.png`,

    body: `A twelve-person investment firm receives a DORA proposal. It is a good proposal. It is thorough, it is well structured, and it prices out a full ICT risk management framework: governance, an internal audit cycle over the framework, business continuity testing that includes cyber-attack scenarios, a recurring risk analysis on legacy systems, and a named role monitoring ICT third-party arrangements.

Every line is a genuine DORA obligation. Four of them may not be this firm's obligations.

## Article 16 is a different regime, not a discount

DORA sets out its full ICT risk management framework in Articles 5 to 15. Article 16 then sets out a simplified framework, written into the regulation itself and confirmed in supervisory guidance, that applies to a defined set of smaller entities.

It is worth being precise about what it does. It is not a lighter interpretation of the same duties, and it is not a grace period. It is a narrower set of obligations, and four things drop out of scope entirely:

- **Internal audit of the ICT framework.** No requirement for a regular internal audit cycle over the ICT risk management framework.
- **Cyber-attack scenario testing.** No mandatory inclusion of cyber-attack scenarios in business continuity and recovery testing.
- **Legacy system risk analysis.** No requirement for regular risk analysis on legacy ICT systems.
- **A dedicated third-party role.** No requirement to staff a role specifically monitoring ICT third-party arrangements.

For a firm of twelve people, those four are not marginal. The internal audit requirement alone usually means bringing in a second party, because auditing your own framework does not produce the independence the obligation is asking for.

Everything else still applies. Article 16 entities still need a proportionate framework, still identify and document their ICT assets and dependencies, still run continuity and recovery arrangements, still report major ICT-related incidents on the regulatory timelines, and still manage third-party risk. The simplified regime shortens the list. It does not end the conversation.

## Six categories can fall inside it

The regulation names them: small and non-interconnected investment firms, exempted payment institutions, exempted electronic money institutions, institutions exempted under the Capital Requirements Directive, small institutions for occupational retirement provision, and microenterprises.

Reading that list, a lot of firms recognise themselves. Recognising yourself in the category is not the same as meeting the test.

## The reason nobody has told you either way

Here is the structural problem, and it is worth understanding because it explains almost everything about how this market behaves.

The tests that decide Article 16 eligibility are built from figures only the firm holds. Assets under management. Assets held and administered. Client money held. Daily trading flow. Balance sheet total. Annual revenue. None of it appears on a public register, and several of the tests are not asking whether a figure is small. They are asking whether it is **zero**. A single exercised permission, used once, can change the answer.

Group membership adds a second layer. Belonging to a group does not remove Article 16 on its own, but it changes the basis of calculation, because several tests are assessed on a combined basis across the group. A subsidiary can still qualify. It simply takes a closer look to establish.

So no list can tell you. No register can tell you. Your regulator will not proactively write to you and confirm it. And an adviser pricing a proposal without that information has one safe assumption available, which is the full regime.

That assumption is reasonable. It is also worth testing before it becomes the scope of a programme.

## What this is worth establishing before, not after

The pattern we see is that the question gets asked late. A firm scopes to the full framework, builds it, and only when a supervisor or an auditor asks a proportionality question does anyone go back to Article 16.

Asking first is cheaper and it produces a better artefact. A firm that has run the tests and documented the outcome holds a written, reasoned scope determination. If it qualifies, the programme is scoped correctly from the start. If it does not, it has a defensible record of why the full regime applies, which is exactly what a supervisor wants to see at the front of a framework anyway.

Either answer is useful. Only the unasked question costs anything.

## How to find out

We built a page setting out [the Article 16 simplified regime](/dora-article-16.html) in full, including what falls away, who it can cover, and why the tests are harder to apply than they look.

If you want the answer for your own firm, [book a scoping call](https://calendly.com/toby-nexgenio/scope_check). Thirty minutes, no preparation needed, and you leave with a clear view of which side of the line you are on and what the resulting obligations actually are.

For teams building the capability in-house, the [DORA Lead Manager](/training/dora-lead-manager.html) programme covers the regulation end to end, and the [DORA Foundation](/training/dora-foundation.html) course covers the structure and the terminology for people who need to follow the work rather than lead it.

Four obligations is a meaningful difference for a small firm. It takes one conversation to find out whether they are yours.`  },
  {
    title: "DORA gates 22 of its 41 articles on criticality. It never says how to measure it.",
    slug: "dora-criticality-the-measurement-nobody-defines",
    publishedDate: "2026-09-17",
    excerpt: "Twenty-two of the forty-one substantive articles of the DORA technical standard change depending on whether a function is critical or important. The regulation specifies no method for deciding that, and the same is true of the risk tolerance level two further articles are built on.",
    metaTitle: "DORA gates 22 of its 41 articles on criticality. It never says how to measure it.",
    metaDescription: "More than half the DORA ICT risk management technical standard is scoped by criticality, and the regulation gives no method for determining it. Nor for the risk tolerance level Articles 3 and 31 require. Both are business measurements, not technical ones.",
    featuredImageUrl: `${ASSETS}/post-12-dora-criticality-article-og.png`,

    body: `A DORA gap assessment lands on the desk. It is forty-one rows long, one per article of the regulatory technical standard, each with a status and an owner. Somewhere in the middle is a list headed *critical or important functions*.

Ask where that list came from and the answer is usually one of two things. Either the IT function drew it up from the systems it considers important, or someone took the activities the firm is authorised to carry out and assumed those were the answer.

Neither is a measurement. And the list is doing more work than almost anything else in the document.

## Twenty-two of forty-one articles change depending on that list

Commission Delegated Regulation (EU) 2024/1774 is the technical standard sitting under DORA's ICT risk management requirements. It has forty-two articles, forty-one of which impose substantive obligations.

We ran the regulation's own wording against itself. Twenty-two of those forty-one articles condition what they require on whether something is *critical or important*, or on its *criticality*. Not as background colour — as the thing that decides the obligation. The scope of your vulnerability scanning, how you segment your networks, which systems get tested and how often, what your recovery arrangements have to achieve, which third-party arrangements carry which contractual terms, what your logging retains, which changes need which approvals.

More than half the standard is configured by one input.

## The standard never says how to produce it

Here is the part that catches people. Having made criticality the hinge, the regulation declines to say how it is determined. There is no method, no test, no threshold, no worked example.

The phrase *business impact analysis* appears in four of the forty-one articles. It is present in the continuity articles, where you would expect it. It is absent from the twenty-two articles that depend on its output.

So the regulation asks for a measurement in half its provisions, names the instrument that produces it in a tenth of them, and never joins the two together. Firms fill that gap however they can, which is why the same twelve-person firm can be shown two gap assessments a fortnight apart with materially different scope.

## It is a different question from the one security teams are trained to ask

This is not a drafting oversight so much as a difference in discipline, and it is worth naming precisely.

An information security risk assessment reasons **from cause**. It starts with a threat, asks how likely it is and what it could do, and works forward to a control. It is a good instrument and DORA requires it — Article 3 sets out exactly that process, down to the indicators used to measure impact and likelihood.

A business impact analysis reasons **from consequence**. It asks what happens to this organisation if this activity stops, how that worsens over time, and at what point the damage becomes unacceptable. It is deliberately indifferent to cause. Whether the outage came from ransomware, a failed change, a provider going under or a digger through a duct does not alter the answer.

Criticality is a consequence question. It is not asking what might go wrong. It is asking what it costs when it does, and to whom.

ISO 22301:2019 puts that in clause 8.2. The analysis defines the impact types relevant to the organisation, assesses impact over time, identifies the point at which not resuming becomes unacceptable, sets recovery time objectives inside that point, and — clause 8.2.2(h) — determines the dependencies, *including partners and suppliers*, of the activities it has prioritised.

That last sub-clause is the reason procurement belongs in this conversation. The standard makes supplier dependency a mandated output of the analysis, and clause 8.3.4 then makes *partners and suppliers* a resource category the continuity strategy has to account for alongside people, premises and technology. Clause 8.1 carries its own sentence on the point: the organisation shall ensure that outsourced processes and the supply chain are controlled.

## There is a second measurement the standard also leaves open, and this one is the board's

Criticality is not the only undefined number. Article 3 builds an entire accountability loop on a second one, and it is worth reading in order, because very few DORA programmes have all of it.

The ICT risk management policy must record **an indication of the approval of the risk tolerance level** for ICT risk. Risk treatment must be determined so as to bring ICT risk **within that tolerance level**. Where risk remains above it, a named role must be assigned to **accept** it. Those accepted risks go into an inventory, each with a justification. The inventory is reviewed at least annually, and the review asks specifically whether the reasons that justified acceptance are **still valid at the date of the review**. And the policy must contain provisions on a process ensuring that any changes to the **business strategy** are taken into account.

Article 31, the simplified-framework counterpart, states the origin of the threshold plainly: a determination of risk tolerance levels **in accordance with the risk appetite of the financial entity**.

So the standard requires the number to be approved, to gate treatment decisions, to be exceeded only by a named person on the record, to be re-justified every year, and to move when the business strategy moves. It defines no method for setting it.

This is not a technical control. A risk appetite is a statement by the governing body about how much of what kind of risk the organisation will carry in pursuit of its objectives, and it is the board's to make — which is precisely why the regulation puts approval, acceptance and annual re-justification where it does. Treated as a security artefact it becomes a heat map nobody signed. Treated as a governance artefact it becomes the thing that makes every downstream treatment decision defensible, because the person who accepted the residual risk is named and the reasoning is written down.

There is a wrinkle worth knowing if you go looking for help with the number. ISO 31000:2018 is the principal risk management standard, and it does not define *risk appetite* either. Its terms and definitions clause carries eight entries — risk, risk management, stakeholder, risk source, event, consequence, likelihood and control — and risk appetite is not one of them. The standard uses **risk criteria** instead, and gives the subject its own clause, 6.3.4 *Defining risk criteria*, sitting inside clause 6.3 *Scope, context and criteria* — that is, criteria are set as part of establishing what you are doing and why, before any risk is identified in clause 6.4.

That placement is the answer to the question. Risk criteria come from objectives and context. They are not an output of the risk process; they are an input to it, settled first, by the people who own the objectives.

Two practical notes. ISO 31000 is written as guidance rather than as auditable requirements — it is *should* throughout, with no conformity assessment clause — so it informs the determination rather than certifying it. And the companion document for technique selection is **IEC 31010:2019**, *Risk management — Risk assessment techniques*, which is where the methods live once the criteria exist.

Whatever framework a firm uses, the point holds: risk tolerance is derived from what the business is trying to achieve. It cannot be read off the state of the estate, and it cannot be delegated to the people running it.

## The direction of travel is downward, and the regulation says so

Both measurements share a property. They are measurements of the business, not of the technology.

An asset inventory can tell you what you run. Only the business can tell you what it costs when it stops. So criticality is derived downward — from strategy and risk appetite, through a consequence analysis, into a criticality determination, out into recovery objectives, and from there into controls and contract terms. It is not read upward off a list of servers.

The regulation assumes this sequence in its own text. Article 28(2)(a) makes the management body responsible for ensuring the framework allows for the achievement of the firm's business strategy *in accordance with the risk appetite of that financial entity*. Four points later, the same body has to approve the business impact analysis and related policies. And DORA itself, at Article 5(2), places ultimate responsibility for ICT risk on the management body rather than on a technology function.

None of that is novel as governance goes. It has been the settled position for years that ICT risk is a category of enterprise risk rather than a technical domain beside it, and that it aggregates upward into business risk and board oversight. What is new is that DORA codifies it, which means a supervisor can now ask to see the aggregation and expect it to be demonstrable.

## Which is why this is an integration problem

A firm can hold an ISO 27001 certificate, run a competent security function, and still not be able to answer the question the regulation actually asks — because the answer does not live in the security function. It lives in the space between business strategy, continuity, risk and technology, and the work is joining them up.

The same logic reappears wherever consequence drives a security decision. In operational technology, ISA/IEC 62443-3-2 sets its target security levels from a consequence analysis whose definition of consequence explicitly includes business interruption cost — and then stops there, because it produces a security level and never a recovery time. The continuity discipline is what carries the answer the rest of the way, into a recovery objective and into a contract.

## Where to see the working

We publish the full article-by-article table free, with no signup. The [DORA framework mapping](/dora-mapping.html) sets all forty-one articles against ISO/IEC 27001, ISO 22301 and PCI DSS, shows both the full and the simplified regime side by side, and marks every article whose obligation is scoped by criticality so you can see which parts of your programme move when the list changes.

For NIS2 entities the equivalent is the [NIS2 framework mapping](/nis2-iso-27001-mapping.html), which adds a continuity column and an operational technology column that no regulator has published.

If you want the answer for your own firm rather than the general shape of it, [book a scoping call](https://calendly.com/toby-nexgenio/scope_check). Thirty minutes, no preparation needed.

For teams building the capability in-house, [ISO 22301 Lead Implementer](/training/iso-22301-lead-implementer.html) covers the continuity management system and the business impact analysis inside it, [ISO 31000 Risk Manager](/training/iso-31000-risk-manager.html) covers risk criteria and the wider risk management process, and [DORA Lead Manager](/training/dora-lead-manager.html) covers the regulation end to end.

Twenty-two articles are waiting on a number. It is worth knowing where yours came from.`
  },
  {
    title: "Post-quantum cryptography: who owns it, and who carries the risk?",
    slug: "post-quantum-cryptography-who-owns-it",
    publishedDate: "2026-12-13",
    excerpt: "Time is running out to prepare. A first weakness in elliptic curve cryptography has been reported and the window to act is closing: every organisation needs an owner, a crypto policy, a maintained register and a risk assessment that is kept current.",
    metaTitle: "Post-quantum cryptography: who owns it, and who carries the risk?",
    metaDescription: "Post-quantum migration needs one owner: a complete cryptographic register, one way to rank the risk, and a policy that checks every new connection against the target state.",

    body: `## Time is running out

The warnings are no longer coming from researchers alone. On 2 December 2026, the NSA urged owners, operators and vendors of US National Security Systems to accelerate their transition to post-quantum cryptography, warning that delays could expose sensitive information. On the same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle, with Meta named as a ninth signatory in one published copy, publicly backed the call to move to the NIST post-quantum standards as soon as possible.

The deadlines are written down. NIST deprecates every quantum-vulnerable public-key algorithm after 2030 and disallows them after 2035. The [EU roadmap](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography) asks for the transition to start by the end of 2026 and for critical infrastructure to finish by the end of 2030 at the latest.

Four years. For a migration that touches every application, every server, every network device, every connection and every partner.

## The first weakness is on the table

In December 2026, The New York Times reported that AI models from Anthropic and OpenAI found a serious mathematical weakness in elliptic curve cryptography, one of the methods that protects web connections, signatures and software updates today. How severe it is has not been made public. The reactions are clear: Google Chrome will stop trusting certificate authorities that use the P-256 elliptic curve from 15 March 2027, and the NSA calls for an accelerated transition.

Nobody needs to panic. But everybody needs to act.

The lead time is the problem. NIST points out that earlier cryptographic transitions took 10 to 20 years. Data recorded today can be decrypted later, once the capability exists. And the capability is moving faster than most plans assumed. AI and quantum computing are advancing side by side. The NSA advisory itself followed private disclosures from US companies developing advanced AI about discoveries affecting the security of some cryptographic systems currently in use.

That is the threat backdrop every organisation now has to watch. Acting now means: hybrid deployments wherever they are available, a roadmap, a plan, clear responsibility, a risk assessment for every use of cryptography, and continuous monitoring of a field that changes month by month.

## What post-quantum cryptography covers

Post-quantum cryptography has one specific job: it keeps encryption and digital signatures secure once quantum computers, helped by advances in AI, can break today's public-key algorithms. It is not a general defence against AI-driven attacks such as phishing or automated exploitation. Those are met by the rest of the security architecture. Post-quantum migration is one building block within it, with its own owner and its own roadmap.

## Nobody owns the whole

Application teams use cryptography, and so do the server, cloud, network, load balancer, container platform, connectivity and VPN teams, and every partner on the other end of a connection. Each team owns its piece. Nobody owns the whole. And where nobody owns it, nobody carries the risk. As long as responsibility stays spread across these teams, the migration has no driver and does not move.

[CISA](https://www.cisa.gov/quantum) and the G7 Cybersecurity Working Group recommend a phased, risk-based approach, and ENISA recommends a risk-based approach with crypto agility built in. A risk-based approach needs someone who owns the risk.

## Step one: establish one function, a Cryptography Officer

The first step is a management decision. We recommend establishing post-quantum migration as one dedicated function, a Cryptography Officer, comparable to the information security officer or the data protection officer. The Cryptography Officer runs a central hub that connects all teams that use cryptography and the partners behind them. The teams stay responsible for their systems. The Cryptography Officer owns the whole: the crypto policy, the cryptographic register, the risk assessment and the migration.

## Step two: set the crypto policy

The crypto policy sets the rules from day one. Its crypto concept defines the cryptographic target state: which algorithms and protocols are allowed, which are being phased out and by when, and where hybrid deployments are used as the first step. In an ISO 27001 management system this is the existing policy on the use of cryptography, extended with the roadmap of future cryptographic implementations. Organisations that run no ISO 27001 or other framework need such a policy just as much. Over the coming years it becomes one of the most important documents for steering how the organisation protects its data.

From the day it is in force, every new connection, product and partner agreement is checked against the target state before it goes live. Procurement follows the same rule: CISA's January 2026 guidance urges agencies and critical-infrastructure operators to buy only post-quantum-capable products in categories where such tools are already widely available.

## Step three: build and maintain the cryptographic register

The register is the centre of the work, and it is never finished. Each team contributes its part, and the Cryptography Officer keeps it complete and current. Each entry records where cryptography is used, which protocols, algorithms and key lengths it relies on, which assets it protects, which team is responsible, and which business process depends on it. The sources are well known: read-only access to the cloud key and certificate services, network scans that read certificates during the TLS handshake, scans of servers and code for libraries and key stores, and information from suppliers. Every new system, connection and partner is added as it arrives.

## Step four: assess, prioritise and monitor, like any risk

A risk assessment evaluates each register entry: the protocols in use, the value of the assets they protect, the exposure of the connection, and how long the protected data must stay confidential. Based on the policy, the urgency and the risk, each entry gets its priority for migration. Each cryptographic risk sits in the risk register, is reviewed on the same cycle as every other risk, and is re-evaluated whenever the register, the threat picture or the business changes. With AI and quantum developments moving this fast, the threat picture needs close and continuous monitoring.

## Step five: migrate to the target state

The migration follows the priorities, step by step, into the target state defined in the crypto concept, with hybrid deployments as the first move where they are available. The most exposed systems move first. Each completed migration updates the register, so progress is visible at any time.

## Own it now

Post-quantum migration is a multidisciplinary task, and cryptography is scattered across every department of an IT organisation. That is why it needs one central point of contact: one Cryptography Officer, where the policy is enforced, the register maintained, the risk assessments done and the mitigations prioritised.

The replacement standards are ready. The time to own it is now.

Read more about our approach to post-quantum migration:

[Post-quantum cryptography migration](/post-quantum.html)`
  },
  {
    title: "The supplier you choose today is the risk you report tomorrow",
    slug: "third-party-selection-is-third-party-risk",
    publishedDate: "2026-12-13",
    excerpt: "Most third-party risk is decided at the moment of selection. A vendor-neutral method that starts from the business process, checks the obligations before signing and builds audit and exit rights into the contract keeps the register of information simple to maintain.",
    metaTitle: "Third-party selection and risk: decide the risk before you sign",
    metaDescription: "How to select ICT suppliers so the DORA register of information, NIS2 supply chain measures and your ISO/IEC 27001 controls hold from day one: requirements, due diligence, tenders, contracts and exit plans.",

    body: `A financial firm needs a new cloud platform for its customer portal. Three providers make the shortlist. The choice is made on price, features and a good demonstration. The contract is signed in six weeks.

A year later the register of information asks its questions. Which functions does the service support? Is one of them critical or important? Who are the subcontractors behind the provider? Can the firm leave within a reasonable time, and where does the data go when it does? The answers exist somewhere, spread across the procurement file, the architecture team and the provider's own documents. Pulling them together takes a month.

The questions were the same a year earlier. Asked during selection, they would have shaped the choice.

## Selection decides most of the risk

Once a contract is signed, the room to move is small. Audit rights, data location, subcontracting rules, exit support and notice periods are all fixed in the agreement. Monitoring can report on the risk. It rarely changes it.

That is why third-party risk management works best when it starts before the first call with a vendor. The risk team sits at the table when the requirements are written, and the selection criteria include the questions the regulator and the auditor will ask later.

## What the obligations ask for

For financial entities, DORA sets the frame in Chapter V. Article 28 holds the general principles: the financial entity stays fully responsible for compliance when it uses an ICT third-party service provider, and it needs a strategy for ICT third-party risk. Article 28(3) requires a register of information covering every contractual arrangement on the use of ICT services. Article 28(8) asks for exit strategies for services that support critical or important functions, documented and tested.

Article 29 adds the preliminary assessment of concentration risk before a contract for a critical or important function is signed: how easily the provider could be replaced, and how much the firm already depends on the same or closely connected providers. Article 30 lists the key contractual provisions, with a baseline for every ICT contract and a stronger set for services that support critical or important functions, including audit and access rights and exit support.

For essential and important entities under NIS2, Article 21(2)(d) lists supply chain security among the minimum cybersecurity risk-management measures, covering the security aspects of the relationship with direct suppliers and service providers. Article 20 makes the management body responsible for approving and overseeing those measures.

The two texts use different words. They ask for the same thing: know your suppliers, decide on evidence, put the rules in the contract, and keep a way out.

## Start from the business process

A vendor-neutral selection starts with the business process the service will support, never with the product.

1. **Name the process and its owner.** The customer portal, the payment run, the claims workflow.
2. **Set the requirements from the process.** Availability, recovery time, data sensitivity, transaction volume, regulatory classification. If the process supports a critical or important function, the requirements say so from the first page.
3. **Translate them into weighted criteria.** Functional fit, security and resilience, contractual terms, cost over the full lifetime, and exit feasibility each get a weight before the first vendor is invited.
4. **Write the business case.** It compares the options on the same criteria and shows the cost of leaving as well as the cost of arriving.

Weighting the criteria before the vendors present keeps the decision honest. The strongest demonstration still wins on features, and features become one line among several.

## Due diligence that holds up

Due diligence collects evidence, and evidence beats assurances. A good package for an ICT provider contains:

- Current certifications with their scope, for example ISO/IEC 27001 and ISO 22301, checked against the services you will actually use
- Recent independent assurance reports and the provider's own summary of findings
- The list of material subcontractors and where they process data
- Business continuity and incident response arrangements, with the results of the last tests
- Financial stability indicators for providers that would be hard to replace

Each answer is scored against the weighted criteria. Gaps become either a contract clause, a compensating control on your side or a reason to choose differently. All three are legitimate outcomes. The one to avoid is the gap nobody wrote down.

## Tenders: qualify bidders on your own risks

Public bodies and many regulated firms select through formal tenders. The tender documents are the strongest lever the buyer has, because they set the rules before anyone bids.

Qualification criteria drawn from your own risk assessment and obligations work far better than generic security checklists. A tender for a service that supports a critical function asks for evidence of tested exit support, named subcontractors and audit rights, and scores the answers. Bidders who can deliver them rise to the top, and the contract that follows already contains what the register of information will need.

Independence matters here. When the firm that writes the tender also sells the solution, the criteria drift toward its own product. Keeping advice and implementation in separate hands protects both the buyer and the fairness of the procedure.

## The contract is the control

The contract turns the selection decision into enforceable rules. For services that support critical or important functions, the clauses that matter most in practice are:

- A clear description of the service, its locations and its service levels
- Notification duties for incidents and for changes to subcontractors
- Audit, access and inspection rights for you, your auditors and the supervisor
- Participation in your resilience testing where the service is in scope
- Exit support, data return and a transition period long enough to move

Writing these into the template contract once saves negotiating them from scratch for every supplier.

## After signing: monitor, test the exit, watch concentration

Monitoring follows the same criteria the selection used. Service levels, incidents, audit results and subcontractor changes feed a periodic review, and the risk rating is updated when they change.

Exit plans earn their value only when tested. A desk-based walk-through once a year shows whether the alternative provider, the data export and the transition steps still work.

Concentration risk grows quietly. Three separate contracts can depend on the same hyperscaler underneath. Mapping the dependency chain, not just the direct suppliers, keeps that visible.

## Where it lives: one management system

Supplier risk belongs in the management system you already run. In an ISO/IEC 27001 management system, the supplier relationship controls, the risk assessment and the asset inventory already provide the structure. The register of information becomes a view on that data rather than a separate spreadsheet.

Linking each supplier to the business processes and the enterprise architecture closes the loop. When a process changes, the supplier risk changes with it, and the register stays current without a separate project.

Earlier posts show why this matters: [criticality decides which DORA rules apply](/blog/dora-criticality-the-measurement-nobody-defines.html), and [obligations tracked outside the management system end up in one person's spreadsheet](/blog/five-regulations-one-spreadsheet.html).

## Choose with the end in mind

Every supplier decision is a risk decision with a long tail. Starting from the business process, weighting the criteria before the vendors arrive, checking the evidence and writing audit and exit rights into the contract turns the register of information into a by-product of good selection.

Read more about our independent approach to [third-party selection and risk](/third-party.html) and the [DORA register of information](/dora-register-of-information.html), or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  },
  {
    title: "Business continuity that works on the worst day",
    slug: "iso-22301-business-continuity-that-works",
    publishedDate: "2026-12-13",
    excerpt: "A continuity plan proves its worth only when the people who need it can run it under pressure. ISO 22301 turns the plan into a management system: impact analysis, strategies, exercises and improvement, built around the business processes that matter most.",
    metaTitle: "ISO 22301 business continuity: a management system that works on the worst day",
    metaDescription: "How an ISO 22301 business continuity management system sets recovery targets from each business process, exercises the plans and meets DORA and NIS2 continuity obligations within one integrated system.",

    body: `A payment service goes down on a Friday evening. The continuity plan exists. It is forty pages long, approved last year, and stored on the same platform that just failed.

The duty manager calls the plan owner, who is travelling. The recovery team assembles on a video call and starts reading the plan for the first time. The steps are sound. The contact list is out of date, two of the named roles no longer exist, and the recovery order assumes a system that was replaced in the spring.

The service is back after nine hours. The plan said four.

## Continuity as a management system

A plan document describes what should happen. ISO 22301 adds what makes it happen: a management system that keeps the plan current, tested and owned.

The standard follows the same structure as ISO/IEC 27001. Leadership sets the policy and assigns roles. The organisation analyses its business, chooses strategies, writes plans, exercises them, measures the results and improves. Internal audits and management reviews close the cycle. The plan stops being a document and becomes a routine.

## Business impact analysis: targets set by the process

Everything starts with the business impact analysis. For each business process it answers three questions:

1. **How long can the process be down** before the impact becomes unacceptable? That sets the recovery time objective.
2. **How much data can be lost** without serious harm? That sets the recovery point objective.
3. **What does the process need** to run? People, sites, applications, data, suppliers and the other processes it depends on.

The targets come from the business, owned by the process owner, and the technology follows. When IT sets recovery targets on its own, they tend to match what the infrastructure can do today. When the process owner sets them, they show what the business needs, and the gap becomes a visible investment decision.

## Strategies and plans for people, sites, technology and suppliers

With targets in place, the organisation chooses how to meet them. Typical strategy options cover four areas:

- **People:** deputies for key roles, cross-training, and arrangements for working from anywhere
- **Sites:** alternative locations or the ability to run without a physical office
- **Technology:** redundancy, backups held separately from production, and recovery environments sized for the critical processes
- **Suppliers:** continuity commitments in contracts, tested alternatives for services that are hard to replace

The plans that follow are short and practical. A good recovery plan fits the decision the team has to make in the first hour: who leads, who is called, which process comes back first, and where the team meets when the usual tools are gone. Detailed technical runbooks sit underneath, linked from the plan.

## Exercising: from tabletop to full failover

Exercises turn plans into capability. ISO 22301 asks for an exercise programme, and a sensible programme builds up step by step:

1. **Walk-through:** the team reads the plan together and checks names, numbers and assumptions.
2. **Tabletop:** a facilitator plays a scenario and the team talks through its decisions in real time.
3. **Technical recovery test:** a system is restored from backup in a separate environment and the time is measured.
4. **Full failover:** a critical service moves to its recovery setup and runs there.

Each exercise ends with lessons learned, owners and dates. The value lies in that list. A plan that passed every exercise without a single finding was probably exercised too gently.

## What the obligations ask for

For financial entities, DORA Article 11 requires an ICT business continuity policy as part of the overall business continuity policy, supported by ICT business continuity plans and ICT response and recovery plans. The plans are based on a business impact analysis and are tested at least yearly, as well as after substantive changes to ICT systems that support critical or important functions. Firms other than microenterprises also need a crisis management function. Articles 24 to 26 add the wider digital operational resilience testing programme.

For essential and important entities under NIS2, Article 21(2)(c) lists business continuity, such as backup management and disaster recovery, and crisis management among the minimum cybersecurity risk-management measures.

These are obligations. ISO 22301 is the management system that holds them: the impact analysis, the plans, the tests and the reviews it requires produce exactly the evidence the obligations ask for, in one place.

## One system, shared with ISO/IEC 27001

Most organisations that implement ISO 22301 already run ISO/IEC 27001. The two standards share their structure, and they work best as one integrated management system:

- One risk method covering security and disruption risks
- One asset and process inventory feeding both the risk assessment and the business impact analysis
- One document set with shared policies and clearly marked continuity sections
- One internal audit programme and one management review

The overlap is large. Information security continuity controls in ISO/IEC 27001 point straight at the continuity arrangements, and the business impact analysis gives the security risk assessment its sense of priority. Running them together saves effort and gives management one view of resilience.

As earlier posts showed, a system that is [built correctly still needs evidence that it runs](/blog/system-built-correctly-evidence-missing.html), and [maintenance is where the cost sits](/blog/dora-maintaining-costs-more-than-building.html). Continuity is the clearest example of both.

## Ready on the worst day

Continuity is judged on one day only: the day something fails. An ISO 22301 management system prepares for that day every other day of the year, with targets set by the business, plans the team knows and exercises that find the gaps first.

Read more about [ISO 22301 business continuity management](/iso-22301.html), build the skills in-house with the [ISO 22301 Lead Implementer](/training/iso-22301-lead-implementer.html) course, or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  },
  {
    title: "Your teams already use AI. Here is how to govern it.",
    slug: "iso-42001-eu-ai-act-govern-ai",
    publishedDate: "2026-12-13",
    excerpt: "AI arrives through every department long before a policy does. An inventory, a clear reading of the EU AI Act obligations and an ISO/IEC 42001 management system to hold them turn scattered tools into governed systems.",
    metaTitle: "ISO/IEC 42001 and the EU AI Act: how to govern the AI you already use",
    metaDescription: "A practical route from AI inventory to an ISO/IEC 42001 AI management system that holds the EU AI Act obligations, with the current timeline after the Digital Omnibus and how it builds on ISO/IEC 27001.",

    body: `A mid-sized insurer decides to write its first AI policy. Before writing, it asks every department one question: which AI tools do you use?

The answers come back with forty entries. Writing assistants, meeting transcription, code completion, a chatbot on the website, document classification in claims, and three tools that help score customers for pricing and fraud. Some were bought centrally. Most came in through a credit card, a browser extension or a feature switched on in software the firm already used.

Nobody did anything wrong. AI simply arrived faster than governance.

## Start with the inventory

Governance starts with knowing what exists. A useful AI inventory records for each system:

- What it does and which business process it supports
- Who owns it on the business side and who runs it technically
- What data goes in, especially personal and confidential data
- What it decides or influences, and who is affected by the outcome
- Whether the organisation built it, bought it or uses it as a service

The inventory is never finished. New features appear in existing software every month, so the inventory needs an intake route: a short form, a procurement check and a clear owner who keeps it current.

## What the EU AI Act asks for

The EU AI Act, Regulation (EU) 2024/1689, sorts AI systems by risk. A small set of practices is prohibited outright. High-risk systems, such as those used in recruitment, credit scoring, education or access to essential services, carry the heaviest duties. Systems that interact with people or generate content carry transparency duties. Everything else is largely left to voluntary codes.

The duties depend on your role. **Providers** develop a system or place it on the market under their own name. **Deployers** use a system under their own authority. Most organisations are deployers for most of their AI, and the deployer duties for high-risk systems are concrete: use the system according to its instructions, assign human oversight to competent people, monitor its operation, keep logs, and inform affected people where required.

The timeline changed in 2026. The prohibitions have applied since 2 February 2025 and the rules for general-purpose AI models since 2 August 2025. The transparency obligations in Article 50 have applied since 2 August 2026. The Digital Omnibus on AI, Regulation (EU) 2026/1744, entered into force on 27 July 2026 and moved the high-risk obligations: stand-alone high-risk systems listed in Annex III now apply from 2 December 2027, and AI embedded in regulated products under Annex I from 2 August 2028.

The extra time is useful. A management system needs a year to settle, and the organisations that start now will be operating one by the time the high-risk duties apply.

## What ISO/IEC 42001 provides

ISO/IEC 42001 is the international standard for an AI management system. Like ISO/IEC 27001, it follows the common management system structure, so its logic feels familiar:

1. **Context and scope:** which AI systems and which roles, provider or deployer, the system covers
2. **Leadership and policy:** an AI policy approved by top management, with clear roles and responsibilities
3. **Risk and impact:** an AI risk assessment, plus an AI system impact assessment that looks at consequences for individuals, groups and society
4. **Controls:** a set of controls in Annex A covering data, the AI system lifecycle, transparency, use and third-party relationships
5. **Operation, evaluation and improvement:** monitoring, internal audit, management review and corrective action

The impact assessment is the part most organisations have never done before. It asks a different question from the security risk assessment: who could be harmed by what the system decides, and how would we know?

## Holding the obligations in the management system

The EU AI Act is an obligation. ISO/IEC 42001 is the management system that holds it and turns it into daily practice. The practical step is a mapping: each obligation that applies to your role is linked to the clause, control or process in the management system that fulfils it.

For a deployer of a high-risk system, the mapping might connect human oversight to defined roles and competence records, monitoring to the operational controls and logs, and information duties to the transparency procedure. Where the management system has no matching process yet, the mapping shows the gap and the owner who closes it.

This is the same approach that works for NIS2 and DORA. Obligations change; the management system that holds them stays stable. When the Digital Omnibus moved the dates, organisations with a mapping only had to change a column of dates.

## Building on ISO/IEC 27001

Organisations that already run ISO/IEC 27001 have most of the foundation in place. The two systems share:

- The management system structure, so policies, audits and reviews can be combined
- The risk method, extended with AI-specific risk criteria
- Asset and supplier management, which the AI inventory and AI supplier controls build on
- Document control, competence records and incident management

An integrated system avoids running two parallel programmes. The AI management system becomes a set of additional controls and processes inside the one management system the organisation already knows.

Earlier posts explain why integration matters: each new regulation otherwise brings [another redesign of the same system](/blog/third-redesign-translation-gap.html), and [the board carries the accountability](/blog/board-personally-liable-risk-invisible.html) whether or not it can see the risk.

## People: competence and the implementer role

A management system needs someone who knows how to build and run it. The ISO/IEC 42001 Lead Implementer role combines three skills: understanding the standard, understanding the AI systems in use, and understanding the obligations that apply. Many organisations develop that role from within their security or compliance team, because the management system skills transfer directly.

## Govern what you already have

AI governance starts with what is already running. An inventory shows the systems, a clear reading of the EU AI Act shows the duties for each role, and an ISO/IEC 42001 management system holds them in one place. The deferred high-risk deadline gives a year to get there calmly.

Read more about the [EU AI Act](/eu-ai-act.html) and [ISO/IEC 42001](/iso-42001.html), build the skills with the [ISO/IEC 42001 Lead Implementer](/training/iso-42001-lead-implementer.html) course, or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  },
  {
    title: "Security leadership on demand: when a virtual CISO is the right call",
    slug: "virtual-ciso-security-leadership-on-demand",
    publishedDate: "2026-12-13",
    excerpt: "Many organisations need security leadership before they can justify a full-time CISO. A virtual CISO leads the strategy, the risk process, the management system and the board reporting, while senior management stays accountable.",
    metaTitle: "Virtual CISO: security leadership on demand for regulated organisations",
    metaDescription: "What a virtual CISO leads, when the model fits, how it runs week to week, how it meets NIS2 and DORA management obligations, and how it keeps an ISO/IEC 27001 management system alive between audits.",

    body: `A company with 120 employees learns that it falls within the scope of NIS2. The board is accountable for cybersecurity. It wants a named person to lead it, a risk picture it can understand and a plan it can approve.

The IT manager runs infrastructure and support and has no time for governance. A full-time CISO would take months to hire, and the salary is hard to justify for the size of the firm. The board needs leadership now, at a scale that fits.

That is the gap a virtual CISO fills.

## What a virtual CISO leads

A virtual CISO is an experienced security leader who works for the organisation part-time or on a defined cadence, usually through an advisory firm. Accountability stays with senior management and cannot be delegated. The virtual CISO leads the work behind it:

- **Strategy:** a security strategy derived from the business strategy, with priorities and a budget the board approves
- **Risk:** the risk assessment, the risk register and the treatment proposals, decided by clear risk owners in the business
- **The management system:** policies, controls, internal audits and management reviews, kept current
- **Board reporting:** a regular report the board can read, with the few numbers that show whether risk is going up or down
- **Incidents and crises:** a defined role in incident response and in the crisis team

The virtual CISO leads and decides within an agreed mandate. Operational work stays with the IT team and the service providers, and the virtual CISO steers it.

## Signs the model fits

The virtual model works best when several of these are true:

1. The organisation has roughly 50 to 500 employees, or a small security function inside a larger group.
2. A regulation or a customer demand has created a need for security leadership.
3. The security programme needs structure more than daily hands-on effort.
4. The board wants experience across many organisations and audits.
5. The firm plans to build its own security function and wants it set up well first.

For large organisations with complex security operations, a full-time CISO remains the natural choice, and a virtual CISO can still help during a vacancy or a transformation.

## How it runs

A good engagement has a rhythm everyone can plan around:

- **Weekly:** a short check with the IT lead on open risks, incidents and actions
- **Monthly:** a security steering meeting with the management sponsor and the process owners
- **Quarterly:** a board report and a review of the risk register and the roadmap
- **Yearly:** internal audit, management review and the strategy update

Between the fixed points, the virtual CISO is reachable for decisions and escalations, with an agreed response time for incidents. Decisions are recorded, so the organisation keeps its own memory of why things were decided.

The best engagements also plan their own handover. Over time the virtual CISO develops an internal security officer, documents the routines and reduces the cadence as the internal team grows.

## What the obligations ask for

For essential and important entities under NIS2, Article 20 requires the management body to approve the cybersecurity risk-management measures, to oversee their implementation, and to follow training. The members of the management body can be held liable for infringements. A virtual CISO gives the board what it needs to carry that responsibility: clear proposals to approve, regular reports to oversee, and training that fits.

For financial entities, DORA places the ultimate responsibility for ICT risk with the management body and requires a control function for ICT risk with appropriate independence. In smaller entities, a virtual CISO can support that function or hold it within the limits the supervisor accepts, while the management body keeps its accountability.

## Keeping the management system alive between audits

Certification is a starting point. The real test comes in the months between audits, when daily business pulls attention away. An ISO/IEC 27001 management system stays alive when someone leads its routines:

- Risk reviews on a fixed cycle and whenever the business changes
- Control owners who know their controls and produce evidence as they work
- Internal audits that look for weaknesses before the certification body does
- A management review that leads to decisions and budget

A virtual CISO leads those routines. The result shows in the surveillance audit: findings shrink, and the system improves year on year.

Earlier posts describe what happens without that leadership: a system can be [certified, audited and passed with no governance behind it](/blog/certified-audited-passed-no-governance.html), and [a €300,000 project can end on a shelf](/blog/300k-shelf-what-was-missing.html).

## Choosing a virtual CISO

The choice deserves the same care as a senior hire. Useful questions include:

- Which management systems and regulations has the candidate implemented, and in which industries?
- How will the board report look? Ask for an anonymised example.
- How does the candidate stay independent from technology vendors and implementation partners?
- What is the plan for building internal capability and for the eventual handover?

Independence deserves special attention. A virtual CISO who also sells products or implementation services faces a conflict every time a solution is chosen. Keeping security leadership separate from implementation lets the organisation buy what it needs, from whom it chooses.

## Leadership sized to the organisation

Regulated organisations need security leadership from day one, with senior management accountable for the result. A virtual CISO provides it at the scale the organisation needs today, builds the management system that carries it, and prepares the ground for the internal team that follows.

Read more about our [virtual CISO and ISMS leadership services](/vciso.html) and [ISO/IEC 27001](/iso-27001.html), or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  },
  {
    title: "Four eyes, one rule, most of the risk covered",
    slug: "segregation-of-duties-iso-27001-nis2-dora",
    publishedDate: "2026-12-23",
    excerpt: "Marco requested the firewall change, approved it, deployed it and signed it off in the quarterly review. Every step was documented. Nobody else ever looked. Segregation of duties is the oldest control in security, and the one small teams quietly drop first.",
    metaTitle: "Four eyes, one rule: segregation of duties in ISO 27001, NIS2 and DORA",
    metaDescription: "A practical look at segregation of duties: why one person holding request, approval, execution and review is a risk, how small teams solve it, and where ISO/IEC 27001, DORA and the NIS2 rules require it.",

    body: `It is 23:40 on a Thursday. Marco, the senior network engineer, gets a call from the sales team. A partner cannot reach the new customer portal, and the launch is at nine.

Marco opens a change ticket. He approves it, because he is the change owner for the network. He adds a rule to the firewall that opens the port, tests it, closes the ticket and goes to bed. The portal launches on time. Everyone is happy.

Three months later Marco runs the quarterly firewall review. He sees his own rule, remembers why it was there, and ticks it as justified.

Every step is documented. Every step was done by the same person. And the rule is broader than it needed to be: it opens the port to the whole internet, not just the partner.

Nobody did anything wrong. Nobody ever looked either.

## Two keys for the vault

Banks solved this problem centuries ago. The vault needs two keys, held by two people. One person can make a mistake, or be tempted, or be tricked. Two people rarely make the same mistake at the same moment.

That is all segregation of duties is. The person who runs a control does not also decide whether it works. Requesting, approving, doing and checking sit with different people, so that an error or a misuse needs at least two people to go unnoticed.

It is one of the oldest controls in information security. It is also the first one to disappear when a team is small, the deadline is tomorrow and the one person who knows the system is already logged in.

## Where it hides

Conflicts rarely show up on an organisation chart. They live in day-to-day work:

- **The admin who reviews their own access.** The quarterly access review is signed by the person whose rights are being reviewed.
- **The developer with production access.** The code is written, approved and deployed by the same hands, often in the same hour.
- **The key custodian who also rotates the keys.** Nobody else knows which keys exist, so nobody else can notice one missing.
- **The security team that grades its own homework.** It runs the controls, measures them and reports the results to the board.

None of these people are the problem. The design is.

## Small teams, real answers

"We are eight people, we cannot split every role." Fair. The rules agree: DORA scales by proportionality, and the NIS2 implementing rules say "where applicable". You do not need a bigger team. You need a second pair of eyes in the right places.

- **Four eyes on high-risk changes.** Firewall rules, privileged accounts, production deployments. A second approver for these alone covers most of the exposure.
- **An independent look at privileged activity.** A monthly review of admin logs by someone outside the admin team, internal or external.
- **Automatic alarms on self-approval.** Most ticket and identity systems can flag when requester and approver are the same person.
- **An outside reviewer once a quarter.** Someone with no stake in the result walks through the access reviews and the change records.

Back to Marco. With a second approver, someone would have asked the obvious question at 23:40: "Does the whole internet need this, or just the partner?" One question, five minutes, one less open door.

## One principle, many rulebooks

Segregation of duties is not a quirk of one regulation. The same idea appears wherever someone has thought seriously about control, whether in a standard you choose to follow or an obligation you have to meet. Build it once into your processes, and the evidence serves all of them.

It also scales up. Separate people within a process, and you have segregation of duties. Separate whole functions across the organisation, and you have the lines of defence. That is the next article in this series.

## The rules behind it

- **ISO/IEC 27001:2022**, Annex A 5.3: conflicting duties and conflicting areas of responsibility are segregated. Clause 9.2: internal audits are objective and impartial. [iso.org/standard/27001](https://www.iso.org/standard/27001)
- **DORA**, Regulation (EU) 2022/2554, Article 6(4): segregation and independence of ICT risk management, control and internal audit functions. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2022/2554/oj)
- **DORA technical standard**, Delegated Regulation (EU) 2024/1774, Article 2: ICT security policies set out segregation of duties within the three lines of defence. [EUR-Lex](https://eur-lex.europa.eu/eli/reg_del/2024/1774/oj)
- **NIS2 Implementing Regulation (EU) 2024/2690**, Annex point 1.2.5: conflicting duties and areas of responsibility are segregated, where applicable. It applies directly to digital infrastructure and digital service providers, and shows good practice for every other entity. [EUR-Lex](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj)

Build segregation of duties into one management system with [ISO 27001 implementation](/iso-27001.html), or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  },
  {
    title: "The three lines every management system stands on",
    slug: "three-lines-of-defence-every-management-system",
    publishedDate: "2026-12-23",
    excerpt: "The quarterly board slide was green for two years. Then a ransomware attack showed that backups had not been tested since the migration. The team that ran the backups had also reported on them. The three lines model exists for exactly this, and it is far more than a DORA requirement.",
    metaTitle: "The three lines every management system stands on: ISO 27001, NIS2 and DORA",
    metaDescription: "Why the three lines model is a foundation for ISO/IEC 27001, ISO 22301, ISO/IEC 42001, NIS2 and DORA, told through a ransomware story, and how an external risk function fills the second line when there is no risk department.",

    body: `For two years the board of a mid-sized logistics company saw the same slide every quarter. Backup and recovery: green.

The slide was prepared by the IT operations team. The same team ran the backups, defined what "successful" meant and checked the results. Nobody was lying. A backup job that finished without errors was counted as a success.

Then ransomware hit on a Monday morning. The restore failed. After a storage migration the year before, the backup jobs had been pointing at the wrong volumes. They had finished without errors every night, backing up almost nothing.

The board asked the question every board asks at that moment: "How did we not know?"

## Three lines, one simple idea

The answer has a name. The Institute of Internal Auditors calls it the Three Lines Model, and most people know it as the three lines of defence.

- **First line:** the people who run the business and its processes. They own the risk and operate the controls. In our story, IT operations.
- **Second line:** risk management and compliance. They set the framework, watch the first line and challenge it. They would have asked, "When did we last restore something?"
- **Third line:** internal audit. It tells the board, independently, whether the first two lines work.

The board sits above all three. It sets the direction and the risk appetite, and holds each line to account.

The model rests on distance. The first line is close to the work, which is its strength and its blind spot. The second line has enough distance to question. The third line has enough independence to tell the board the truth.

## More than a banking rule

Most people meet the model through DORA, which names it outright. That makes it look like a financial services requirement. It is far broader.

Look at any ISO management system standard: ISO/IEC 27001 for information security, ISO 22301 for business continuity, ISO/IEC 42001 for AI. They share the same skeleton. Roles and authorities are assigned. Internal audits are objective and impartial. Top management reviews the system. That skeleton is the three lines, written in standards language.

NIS2 asks the same of every entity in scope. The management body approves the cybersecurity measures and oversees them. The implementing rules add segregation of conflicting duties and an independent review of security.

Different texts, one structure. Build it once, and it carries every management system and every obligation you have.

## "We do not have a second line"

This is the honest answer in most organisations under NIS2. There is an IT team, maybe a security officer, and no risk department. Smaller financial entities often have a control function of exactly one person.

The model still works. It scales. What matters is the role, not the headcount.

**An external risk function can take the second-line role:**

- It keeps the risk framework and the risk register alive
- It watches threats, regulation and suppliers, and flags what changes for you
- It challenges first-line decisions with real independence
- It reports to the board in language the board can act on

Your teams keep ownership of the risk. The external function brings the distance.

Back to the logistics company. A second line would not have run a single backup. It would have asked for one restore test a quarter, and looked at the result itself. The wrong volumes would have shown up in the first test, a year before the attack.

## The rules behind it

- **The IIA**, Three Lines Model. [theiia.org/ThreeLines](https://www.theiia.org/ThreeLines)
- **DORA**, Regulation (EU) 2022/2554, Article 6(4): segregation and independence of ICT risk management, control and internal audit functions, according to the three lines of defence model. Article 5: the management body is responsible for the ICT risk management framework. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2022/2554/oj)
- **NIS2 Directive (EU) 2022/2555**, Article 20: management bodies approve and oversee the cybersecurity risk-management measures. [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2022/2555/oj)
- **NIS2 Implementing Regulation (EU) 2024/2690**, Annex points 1.2.5 (segregation of conflicting duties) and 2.3 (independent review of network and information security). [EUR-Lex](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj)
- **ISO/IEC 27001:2022, ISO 22301:2019, ISO/IEC 42001:2023**, clauses 5.3 (roles), 9.2 (internal audit) and 9.3 (management review). [ISO 27001](https://www.iso.org/standard/27001), [ISO 22301](https://www.iso.org/standard/75106.html), [ISO 42001](https://www.iso.org/standard/42001)

See how an external second line works in practice on our [vCISO page](/vciso.html), or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  },
  {
    title: "Buy what protects you",
    slug: "independent-advice-separate-from-implementation",
    publishedDate: "2026-12-23",
    excerpt: "The municipal utility asked its IT provider how to meet NIS2. Two weeks later it had a 400,000 euro proposal, built almost entirely from the provider's own products. Maybe it was the right answer. The utility had no way to tell.",
    metaTitle: "Buy what protects you: independent security advice, separate from implementation",
    metaDescription: "Why security advice and implementation work best in separate hands: a story from a municipal utility, the hidden sales interest in bundled advice, and what independent requirements, evaluation and acceptance give you.",

    body: `The head of IT at a municipal utility had a simple question. The utility now falls under NIS2. What do we need to do?

He asked the company that had run the utility's IT for ten years. They knew the systems, they knew the people, and they answered fast. Two weeks later a proposal arrived: a security operations service, a new firewall platform, an identity management suite and two years of implementation support. Just over 400,000 euros, almost all of it products and services the provider sells.

Maybe it was exactly what the utility needed. Maybe half of it was. The head of IT had no way to tell, and the supervisory board was about to approve the budget.

## The salesperson in the room

Nobody in this story is dishonest. The provider believed in its products. But when the same company advises and implements, every recommendation passes through a sales filter, whether anyone intends it or not.

The scope drifts toward what the adviser can deliver. Cheaper options that earn the adviser nothing rarely make it onto the slide. Questions such as "Do we need this at all?" have no natural owner.

You would not ask the car dealer to tell you whether you need a new car. Security works the same way.

## What changes with independent advice

Picture the same utility with an independent adviser at its side, one who sells no products and will never bid for the implementation.

**The requirements come first.** The adviser starts with the utility's processes: water treatment, billing, the control room. What has to keep running, and what are the obligations? The requirements describe outcomes, not products.

**The offers become comparable.** The award criteria are set before any vendor presents, and they measure the security level each offer delivers. A polished pitch no longer beats a solid solution.

**Someone checks the delivery.** During implementation, every concept, change request and invoice from the integrator is reviewed in the utility's interest. Extra costs surface before they are paid.

**Acceptance means something.** Before the utility signs off, the result is tested against the requirements it asked for.

In real projects like this, the final scope often looks quite different from the first proposal. Sometimes smaller, sometimes differently weighted. Always chosen by the client.

## The legal angle in public tenders

For public bodies there is a second reason. Procurement law watches closely when an adviser later wants to bid. Under German procurement rules, for example, a company that helped prepare a tender counts as previously involved, and it can be excluded from bidding if that involvement distorts competition and cannot be remedied.

An adviser who never bids keeps the procedure clean and the field open.

## Why it matters under NIS2 and DORA

Both regimes make supplier risk a matter for the management body. NIS2 lists supply chain security among the required measures. DORA sets out in detail how financial entities manage their ICT providers, down to the contract terms.

Most of that risk is decided on the day you choose the supplier. Independent advice at that moment protects the decision you will be reporting on for years.

## How we work

NexGenio advises and steers on the client side. Implementation partners deliver. We sell no products, licences or operating services, and we never bid for the implementations we specify.

## The rules behind it

- **NIS2 Directive (EU) 2022/2555**, Article 21(2)(d): supply chain security. [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2022/2555/oj)
- **DORA**, Regulation (EU) 2022/2554, Articles 28 to 30: ICT third-party risk and contract terms. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2022/2554/oj)
- **Vergabeverordnung**, § 7: previous involvement in preparing a tender. [gesetze-im-internet.de](https://www.gesetze-im-internet.de/vgv_2016/__7.html)
- **Gesetz gegen Wettbewerbsbeschränkungen**, § 124(1) No. 6: exclusion where previous involvement distorts competition. [gesetze-im-internet.de](https://www.gesetze-im-internet.de/gwb/__124.html)

Read more about [independent third-party selection and risk](/third-party.html), or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  },
  {
    title: "The board that answered all three questions",
    slug: "external-governance-board-in-control",
    publishedDate: "2026-12-23",
    excerpt: "The supervisor asked three questions. Who decides on cyber risk? Who owns each major risk? How do you know it works? The CEO answered the first in a sentence. The second took a week. The third had no answer at all.",
    metaTitle: "The board that answered all three questions: external governance and board control",
    metaDescription: "A board meeting with a supervisor, three questions and one uncomfortable silence. What NIS2, DORA and the ISO standards expect from management, and how external governance gives a board decision rights, risk ownership and evidence of control.",

    body: `The meeting was scheduled for an hour. The supervisor opened with three questions.

"Who decides on cybersecurity risk in this company?"

The CEO answered without hesitation. The management board, on the recommendation of the CISO.

"Who owns each of your ten biggest risks?"

A pause. The CISO had a risk register. The owners in it were mostly "IT" and "Security". Two of the people named had left the company. The CFO promised a full list within a week.

"How do you know your arrangements work?"

The CISO pointed to the quarterly security report. The supervisor asked who wrote it. The CISO's team. Had anyone outside that team ever checked it?

Silence.

## The question behind the questions

Supervisors, auditors, insurers and large customers are all asking boards the same thing now, in different words: show us that you are in control.

That is different from being compliant. A company can hold every certificate and still have a board that cannot say who owns its risks. What they want to see is accountability that holds up when someone outside the room tests it.

The obligations make this personal. Under NIS2, management bodies approve the cybersecurity measures, oversee them and can be held liable. Under DORA, the management body carries full responsibility for ICT risk. The ISO management system standards ask top management to lead, assign roles and review the system. The direction is the same everywhere: to the top.

## Three things a board needs

**A map of who decides what.** Which decisions sit with the board, which with the CISO, which with the business. At what threshold a risk goes up a level. Written down, approved, and known to the people in it.

**Named owners for every major risk.** People, not departments. Each owner knows the risk is theirs, knows the appetite and signs the acceptance when a risk stays open.

**A view from outside.** The operating team is close to the work and reports on itself. Someone with no stake in the result checks whether committees decide what they should, whether owners act, and whether bad news reaches the board in time.

## What external governance looks like

External governance gives the board a partner for exactly these questions. It reviews the structure against the obligations and standards you follow. It turns technical risk into decisions the board can actually take. At agreed intervals it checks whether decisions were made and carried out, and reports to the board directly.

The board keeps the accountability. External governance gives it the means to use it, and the record to prove it.

## The same meeting, a year later

The supervisor returns with the same three questions.

The CEO shows a one-page map of decision rights. The CFO opens a register in which every major risk has a named owner, a date and a decision. The chair of the board hands over the last external governance review, with findings, actions and their status.

The meeting ends after forty minutes. That is what being in control looks like.

## The rules behind it

- **NIS2 Directive (EU) 2022/2555**, Article 20: management bodies approve and oversee the measures, can be held liable, and follow training. [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2022/2555/oj)
- **DORA**, Regulation (EU) 2022/2554, Article 5: the management body defines, approves, oversees and is responsible for the ICT risk management framework. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2022/2554/oj)
- **ISO/IEC 27001:2022, ISO 22301:2019, ISO/IEC 42001:2023**, clauses 5.1 (leadership), 5.3 (roles) and 9.3 (management review). [ISO 27001](https://www.iso.org/standard/27001), [ISO 22301](https://www.iso.org/standard/75106.html), [ISO 42001](https://www.iso.org/standard/42001)

See how we build [one management system for all your obligations](/integration.html), or [book a short scoping call](https://calendly.com/toby-nexgenio/scope_check).`
  }
];

async function createPost(post) {
  const url = `${STRAPI_URL}/api/articles`;
  const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${TOKEN}`
  };

  // Check if post already exists by slug
  const checkUrl = `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(post.slug)}&status=draft`;
  const checkRes = await fetch(checkUrl, { headers });
  if (checkRes.ok) {
    const checkJson = await checkRes.json();
    if (checkJson.data && checkJson.data.length > 0) {
      const existingId = checkJson.data[0].documentId || checkJson.data[0].id;
      if (process.env.UPDATE_SLUG && process.env.UPDATE_SLUG === post.slug) {
        const { featuredImageUrl, ...fields } = post;
        const upd = await fetch(`${STRAPI_URL}/api/articles/${existingId}`, { method: "PUT", headers, body: JSON.stringify({ data: fields }) });
        console.log(upd.ok ? `  UPDATED: ${post.slug}` : `  FAIL updating ${post.slug}: HTTP ${upd.status} ${(await upd.text()).substring(0, 300)}`);
        return existingId;
      }
      console.log(`  SKIP (exists): ${post.slug}`);
      return checkJson.data[0].documentId || checkJson.data[0].id;
    }
  }

  const body = JSON.stringify({ data: post });
  const res = await fetch(url, { method: "POST", headers, body });
  if (!res.ok) {
    const text = await res.text();
    console.error(`  FAIL creating ${post.slug}: HTTP ${res.status} ${text.substring(0, 300)}`);
    return null;
  }
  const json = await res.json();
  const id = json.data?.documentId || json.data?.id;
  console.log(`  CREATED: ${post.slug} (id=${id})`);
  return id;
}

async function publishPost(id) {
  if (!id) return;
  // Strapi v5 publish endpoint
  const url = `${STRAPI_URL}/api/articles/${id}`;
  const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${TOKEN}`
  };
  // Try Strapi v5 publish action first
  const pubUrl = `${STRAPI_URL}/api/articles/${id}/actions/publish`;
  let res = await fetch(pubUrl, { method: "POST", headers, body: "{}" });
  if (res.ok) {
    console.log(`  PUBLISHED: id=${id}`);
    return;
  }
  // Fallback: Strapi v4 style — set publishedAt via PUT
  res = await fetch(url, {
    method: "PUT",
    headers,
    body: JSON.stringify({ data: { publishedAt: new Date().toISOString() } })
  });
  if (res.ok) {
    console.log(`  PUBLISHED (v4): id=${id}`);
  } else {
    const text = await res.text();
    console.error(`  FAIL publishing id=${id}: HTTP ${res.status} ${text.substring(0, 200)}`);
  }
}

async function main() {
  console.log(`Creating ${posts.length} posts in Strapi at ${STRAPI_URL}...`);
  for (const post of posts) {
    const id = await createPost(post);
    await publishPost(id);
  }
  console.log("Done.");
}

main().catch(err => { console.error(err); process.exit(1); });
