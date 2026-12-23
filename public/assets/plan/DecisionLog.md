# Decision Log

Append-only. Never edit or delete a past entry. A correction is a new entry that points back with `Revises:`.

An entry records a real decision: a vote, a resolution, or something the founders clearly settled, with a real alternative on the table. Proposals are not decisions; they live in `plan/` and `financials/` until decided.

Template:

```
## D-YYYYMMDD-NN: <short title>
**Date:** YYYY-MM-DD
**Decided by:** <board / general assembly / founders>
**Decision:** <the decision, stated plainly>
**Reasoning:** <why>
**Alternatives rejected:** <what else was considered, and why not>
**Dissent:** <optional: who disagreed, and why>
**Source:** <minutes, Slack thread, document>
**Answers:** <optional, Q-YYYYMMDD-NN>
**Revises:** <optional, D-YYYYMMDD-NN>
```

The entries below were reconstructed on 2026-12-14 from the statutes, publicai.ch news posts and planning notes. Their reasoning is as recorded in those sources; where a source is thin, the entry says so.

---

## D-20260828-01: Found Public AI Switzerland as a cooperative
**Date:** 2026-08-28
**Decided by:** Founding members, before a notary in Bern
**Decision:** Found Genossenschaft Public AI Switzerland under Art. 828 ff. of the Swiss Code of Obligations, seated in Köniz (canton of Bern), with statutes adopted the same day.
**Reasoning:** The co-op form puts the service in the hands of its users: one member, one vote, surpluses back to the purpose. The founders cite Migros, Coop, Raiffeisen and Mobility as the model.
**Alternatives rejected:** A company (AG or GmbH) was not pursued at founding. The project had planned a co-op from the start, first under the name SPIU (Swiss Public Inference Utility, see `status/history.md`). Alternatives the founders weighed are not recorded here yet.
**Source:** publicai.ch statutes page; news post of 28 August 2026.

## D-20260828-02: Membership costs two shares of CHF 50, with no repayment on leaving
**Date:** 2026-08-28
**Decided by:** Founding members (statutes)
**Decision:** Members commit to at least two share certificates of CHF 50 each. The board admits members. Leaving takes three months' notice to the end of a financial year, and shares are not repaid. Only the co-op's assets are liable.
**Reasoning:** Not recorded beyond the statutes.
**Source:** Statutes, chapters II and III.

## D-20260828-03: Members pay into a research and development fund from year two
**Date:** 2026-08-28
**Decided by:** Founding members (statutes)
**Decision:** From the second year, each member pays at least CHF 50 a year into a research and development fund. The general assembly decides how it is spent. One twentieth of profit goes to the reserve fund; the rest is mainly reinvested in the service and the purpose.
**Reasoning:** Every member contributes equally regardless of use; the assembly allocates the money (publicai.ch R&D fund page).
**Source:** Statutes, chapter V; publicai.ch/research-and-development-fund.

## D-20260828-04: Six-member board with joint signature by two
**Date:** 2026-08-28
**Decided by:** Founding members
**Decision:** The first board is Daria Höhener, Oleg Lavrovsky, Cornelia Wolfenstädter, Jürg Stuker, Prashanth Kanduri and Friedemann Bürgel. Any two board members sign jointly (Kollektivunterschrift zu zweien).
**Reasoning:** Not recorded.
**Source:** Notarized founding deed and commercial register filing (Drive, 26 August draft).
**Note:** The founding members sheet listed Jennifer Victoria Scurrell instead of Friedemann Bürgel. The deed and filing name Friedemann. See TODO.

## D-20260828-05: Hold the founding announcement for two weeks
**Date:** 2026-08-28
**Decided by:** Founding members, after the founding meeting
**Decision:** Do not announce the founding for about two weeks, until the co-op would appear in the commercial register anyway. Use the time to open a bank account, set up share purchases on the website, and tell OpenCollective supporters they can become members.
**Reasoning:** Announce once people can act on it: join, pay and see who is behind the co-op.
**Alternatives rejected:** Announcing on the day. Not recorded as discussed at length.
**Source:** #swiss-founders, 2026-08-28. Backfilled 2026-12-23.

## D-20260910-01: The team's working files live in Infomaniak kDrive
**Date:** 2026-09-10
**Decided by:** Board (carried out by Daria Höhener)
**Decision:** Public AI Switzerland's working files moved from Google Drive to kDrive at Infomaniak. Board members reach it with their Infomaniak address. Minutes, cluster folders and finance records live there.
**Reasoning:** Not recorded in Slack. Infomaniak is a Swiss host, which fits the co-op's purpose; that link is our reading, not a recorded reason.
**Alternatives rejected:** Staying on Google Drive. Links to Google Drive documents in older minutes no longer work.
**Source:** #swiss-founders, 2026-09-10. Backfilled 2026-12-23.

## D-20261013-01: The co-op banks with PostFinance
**Date:** 2026-10-13
**Decided by:** Board, finance cluster (Friedemann Bürgel, with Oleg Lavrovsky)
**Decision:** Open the co-op's account at PostFinance. The account opened on 2026-11-10; founders then paid in their two shares each. Paying in shares is checked by the co-op itself: there is no outside deadline.
**Reasoning:** Two board members compared several regional and national banks, including their AI policies and investments, before choosing.
**Alternatives rejected:** Raiffeisen and other banks were looked at; the reasons for choosing PostFinance over them are not recorded.
**Source:** #swiss-founders, 2026-10-12, 2026-10-13, 2026-11-10, 2026-11-14. Backfilled 2026-12-23.

## D-20261018-01: Meetings are for discussion and decisions; updates are written beforehand
**Date:** 2026-10-18, extended 2026-11-15
**Decided by:** Board (proposed by Daria Höhener, who coordinates the meetings)
**Decision:** The board meets every two weeks. Before each meeting, every cluster writes a short update (Done, Next, Blockers, Asks) and everyone reads the minutes, so the meeting itself is spent on discussion and decisions. From 2026-11-15 the updates are replies in one Slack thread; an AI assistant compiles them and the coordinator adds them to the minutes on kDrive.
**Reasoning:** Too much meeting time went on status. Collaboration rules agreed on 2026-09-28 already asked everyone to read and fill the minutes and to say when they cannot attend.
**Alternatives rejected:** Everyone editing the minutes document directly (the earlier format).
**Source:** #swiss-team, 2026-09-28; #swiss-founders, 2026-10-05 (meeting poll), 2026-10-18, 2026-11-03, 2026-11-15. Backfilled 2026-12-23.

## D-20261211-01: Hold a one-day governance workshop with an outside moderator
**Date:** 2026-12-11 (agreed at a board meeting before that date)
**Decided by:** Board (proposed by Cornelia Wolfenstädter and Jürg Stuker on 2026-11-14)
**Decision:** Spend one day on site, with some preparation, in a workshop moderated by Sven Grund to understand and define how the co-op is governed and organised. The moderation is offered at no cost.
**Reasoning:** The board's slow path from decision to execution, and open questions about roles and paid work, point to governance as well as funding.
**Alternatives rejected:** None recorded.
**Source:** #swiss-team, 2026-11-14; #swiss-founders, 2026-12-11. Backfilled 2026-12-23. The date is open (Q-20261211-01).

## D-20261214-01: Juan Fortun joins as design fellow
**Date:** 2026-12-14
**Decided by:** Cornelia Wolfenstädter, Jürg Stuker and Oleg Lavrovsky, after a case interview
**Decision:** Juan Fortun joins as a Public AI design fellow from January 2027, contracted by Public AI's nonprofit. His brief: refresh the co-op's communication materials, set up a corporate design, make templates (social posts, newsletter, presentations, banners, flyers, merchandise), design the website and the next round of the National AI Dialogue, and possibly study how other Swiss AI organisations present themselves, many of which use red.
**Reasoning:** The co-op's look was being handled by volunteers who are not designers. Josh Tan offered to fund a design fellow from Public AI's fellowship budget, and left the yes or no to the people Juan would report to.
**Alternatives rejected:** Waiting for a social media manager first. Cornelia had said in November that this was the more urgent need and that Juan is a designer, not a social media manager; a volunteer now covers PR and social media (D-20261215-01).
**Source:** #swiss-founders, 2026-09-17, 2026-10-11, 2026-11-04, 2026-12-08, 2026-12-13, 2026-12-14. Backfilled 2026-12-23.

## D-20261215-01: Cosima Lang joins as a volunteer for PR and social media
**Date:** 2026-12-15
**Decided by:** Cornelia Wolfenstädter, with Katka Letzing, Jürg Stuker and Daria Höhener; no objection raised in the week given
**Decision:** Cosima Lang supports marketing, PR and social media as a volunteer, up to three hours a week, from December 2026.
**Reasoning:** Marketing needed hands, especially for social media, before the membership campaign.
**Alternatives rejected:** None recorded.
**Source:** #swiss-founders, 2026-12-08; #swiss-team, 2026-12-15. Backfilled 2026-12-23.

## D-20261215-02: Two-factor sign-in is required on the co-op's Infomaniak accounts
**Date:** 2026-12-15
**Decided by:** Oleg Lavrovsky, as administrator
**Decision:** Every Infomaniak account (mail, kDrive) must use an authenticator app from the next sign-in.
**Reasoning:** The accounts hold member data and finance records.
**Alternatives rejected:** None recorded.
**Source:** #swiss-team, 2026-12-15; #swiss-founders, 2026-12-21. Backfilled 2026-12-23.

## D-20261221-01: Invite OpenCollective supporters into the co-op, free for those who already gave
**Date:** 2026-12-21
**Decided by:** Board meeting of 2026-12-21
**Decision:** Write to everyone who supported Public AI Switzerland on OpenCollective and invite them to join the co-op. Those who already contributed to the crowdfunding join without paying again. Oleg Lavrovsky sends the invitations over the holidays if nobody has by then.
**Reasoning:** The founders planned this on founding day (D-20260828-05) and it had not happened. Supporters had paid in good faith before the co-op could take members.
**Alternatives rejected:** Asking earlier supporters to pay the CHF 100 again.
**Source:** #swiss-founders, 2026-08-28, 2026-10-28, 2026-12-22. Backfilled 2026-12-23.

## D-20261222-01: Accounting runs on Bexio for now, and costs are reviewed before new commitments
**Date:** 2026-12-22
**Decided by:** Oleg Lavrovsky (approving), Friedemann Bürgel (finance)
**Decision:** Pay the two Bexio bills (about CHF 600) and keep Bexio for accounting for now. Review Bexio, and discuss the cost of any service, before the co-op commits to it. Infomaniak's invoices are approved automatically up to CHF 50 a month.
**Reasoning:** The bills were already incurred. The co-op has about CHF 14k and no revenue, so recurring costs need a look first.
**Alternatives rejected:** A cheaper accounting service (yesbusiness, about CHF 13 a month), which Oleg would have preferred to evaluate.
**Dissent:** Oleg Lavrovsky approved the bills but would have preferred to compare systems first.
**Source:** #swiss-founders, 2026-12-22. Backfilled 2026-12-23. Who may commit to a recurring cost is open (Q-20261222-01).

## D-20261223-01: Calls, email and Slack digests go in a Drive CRM, outside this repository
**Date:** 2026-12-23
**Decided by:** Josh Tan, who set up this repository, following MOCSI's practice (MOCSI D-20261222-05 and -07)
**Decision:** The co-op's records of conversations (call transcripts and notes, email threads, digests of the board's Slack channels) and a contacts sheet live in a `CRM` folder inside the "Public AI Switzerland" Google Drive folder, in MOCSI's CRM format (version 0.1.2): a README with the privacy policy, `instructions.md` and `AGENTS.md` copied unchanged from MOCSI, `meetings/`, `emails/`, `slack/` and `old-versions/`. The folder does not inherit the parent folder's sharing; Josh Tan shares it by name with the board and core team. Nothing from it is committed here; decision entries cite its files by name.
**Reasoning:** This repository is published in trimmed form, so other people's words should not pass through it. Agents work better with the full record, and the team can add to a Drive folder without GitHub. The parent Drive folder is shared with the wider Public AI core contributors group and with people who have left, so the CRM switches inheritance off.
**Alternatives rejected:** `private/` in this repository (anyone with repository access would see transcripts, and a slip in the export would publish them). kDrive, where the team's other files live (D-20260910-01): agents cannot reach it yet (Q-20261223-01).
**Source:** Josh Tan's request of 2026-12-23 ("build out the CRM ... following the same format as MOCSI").

## D-20261223-02: This repository uses MOCSI's record-keeping skill and commit hook
**Date:** 2026-12-23
**Decided by:** Josh Tan, following MOCSI's practice
**Decision:** Add, as in MOCSI's repository: `skills/publicai-ch-public-log/SKILL.md` (turn what the CRM and Slack show into log entries, then build the public export); `hooks/pre-commit` (a content commit must stage `DecisionLog.md`, a staged decision log needs `CurrentState.md`, and every commit must pass `scripts/export-public.sh --check`); `ConversationLog.md` (one event per decision or opened question) and `WhoIsWho.md`. The export also refuses any word in `scripts/blocklist.txt`, the equivalent of MOCSI's redaction blocklist. The decks follow MOCSI's deck format: words in `DeckText.md`, figures with sources in `decks/figures.json`, and a build that checks one against the other.
**Reasoning:** The same people keep both plans, and the same checks catch the same mistakes. The hook makes the "same commit" rule in `CLAUDE.md` enforceable rather than remembered.
**Alternatives rejected:** A publishing script like MOCSI's `publish.py`: there is no public destination yet (Q-20261214-05), so the skill stops at the checked export.
**Source:** Josh Tan's request of 2026-12-23 ("follow the plan and skills as in MOCSI").

## D-20260717-01: Postpone the founding assembly
**Date:** 2026-07-17
**Decided by:** Founding team, weekly meeting
**Decision:** Move the founding assembly off its planned date of 11 August 2026. Daria Höhener found a new date with the notary; the co-op was founded on 28 August 2026 (D-20260828-01).
**Reasoning:** Not enough of the people needed for the board could attend on 11 August, and the board's make-up was not yet settled. The team set itself 22 July to define it.
**Alternatives rejected:** Founding on 11 August with whoever could attend.
**Source:** kDrive, `Administration/01_Meeting Minutes/Board_Updates/old_structure`, minutes of 2026-07-17. Backfilled 2026-12-23.

## D-20260817-01: Co-op email addresses after three months, unless the work needs one sooner
**Date:** 2026-08-17
**Decided by:** Founding team, weekly meeting
**Decision:** New team members get a publicai.ch address after three months of work with the co-op, or earlier if their work needs one. On 2026-08-31 the board opened addresses for people already working on co-op tasks, at about CHF 10 per address a month.
**Reasoning:** Each Infomaniak address costs money, and not everyone who joins stays.
**Alternatives rejected:** An address for everyone on joining.
**Source:** kDrive minutes of 2026-08-17 and 2026-08-31. Backfilled 2026-12-23.

## D-20260828-06: OpenCollective is for fundraising, not membership fees
**Date:** 2026-08-28
**Decided by:** Board, first meeting after founding
**Decision:** The co-op does not collect membership fees through OpenCollective. Fundraising (money for specific projects) and membership (shares) are kept separate from now on, and supporters are told clearly which one they are giving to. A separate payment provider handles shares (RaiseNow was later chosen with Bexio, see D-20261222-01).
**Reasoning:** OpenCollective does not collect the name, address and phone number the co-op legally needs for its member register. Its sign-up called a donation a first step "to become a member", which was misleading. Stripe's cut also meant CHF 96 arrived for every CHF 100. The board valued OpenCollective's transparency (everyone can see who gave) and kept the option to convert past contributions into shares (D-20261221-01).
**Alternatives rejected:** Collecting shares through OpenCollective.
**Source:** kDrive minutes of 2026-08-28 ("after founding"). Backfilled 2026-12-23.

## D-20260828-07: Start with shared documents for decision-making; choose a tool later
**Date:** 2026-08-28
**Decided by:** Board, first meeting after founding
**Decision:** Record roles and decisions in shared documents for now, and move to a dedicated tool later.
**Reasoning:** Keep it simple while the team is small.
**Alternatives rejected:** Circles or Peerdom (tools for role-based organisations), proposed by Friedemann Bürgel.
**Source:** kDrive minutes of 2026-08-28. Backfilled 2026-12-23.

## D-20261005-01: Full-group meetings every two weeks, cluster meetings in between
**Date:** 2026-10-05
**Decided by:** Board (proposed by Daria Höhener)
**Decision:** Replace the weekly meeting with a full founding-group meeting every two weeks, where cluster leads report. Each cluster (Marketing, Data & Flywheel, Finance, Governance & Legal, Partnerships, Community, Product, HR) meets on its own as needed in between.
**Reasoning:** Monday afternoons no longer worked for several people, and the weekly meeting covered detail that belongs in the clusters.
**Alternatives rejected:** Keeping the weekly Monday meeting.
**Source:** kDrive minutes of 2026-10-05. Backfilled 2026-12-23. D-20261018-01 then set the written-update format for these meetings.


## D-20261116-01: Curate the 14 December Kosmopolitiks evening
**Date:** 2026-11-16
**Decided by:** Board, plenary
**Decision:** Accept the invitation to curate a 90 to 120 minute programme on the political economy of AI at Kraftwerk Zurich on 14 December 2026, and use it as a first gathering of co-op members. Prashanth Kanduri and Katka Letzing organise it.
**Reasoning:** A public stage, and a chance to bring members together for the first time.
**Alternatives rejected:** Declining.
**Source:** kDrive plenary minutes of 2026-11-16. Backfilled 2026-12-23. The event ran as "What if AI belonged to all of us?" (`status/history.md`).

## D-20261202-01: Hiring decisions wait until January 2027
**Date:** 2026-12-02
**Decided by:** Board, plenary
**Decision:** Tell open applicants the co-op will reply in January, and ask them to join the co-op in the meantime. HR decisions wait until an HR owner is in place. Juan Fortun was the exception (D-20261214-01).
**Reasoning:** No one owns HR, and the board has no rules yet for paid and unpaid work (Q-20261102-01).
**Alternatives rejected:** Deciding on each application as it comes in.
**Source:** kDrive plenary minutes of 2026-12-02. Backfilled 2026-12-23.

## D-20261207-01: Marketing decisions sit with the marketing circle
**Date:** 2026-12-07
**Decided by:** Marketing cluster (Cornelia Wolfenstädter, Daria Höhener, Jürg Stuker, Katka Letzing), reported to the plenary on 2026-12-21
**Decision:** Design and content decisions on the website, flyers, roll-ups, social media, newsletter, merchandise and presentations are made in the marketing circle. Two of its members can decide. The rest of the team is informed, and asked for feedback only when the circle wants it.
**Reasoning:** Fewer requests for feedback to everyone, and faster decisions.
**Alternatives rejected:** Asking the whole plenary for feedback on each item (the earlier practice).
**Source:** kDrive marketing minutes of 2026-12-07; plenary pre-read of 2026-12-21. Backfilled 2026-12-23.

## D-20261221-02: Annual accounts are a minimal statement in Bexio; no audit for now
**Date:** 2026-12-21
**Decided by:** Board, plenary, on the finance lead's advice (Friedemann Bürgel)
**Decision:** The financial year is the calendar year. The co-op prepares a minimal annual statement in Bexio. It does not appoint an auditor (Revision) for now. Friedemann Bürgel drafts a 2027 budget for a coming meeting.
**Reasoning:** The co-op is small enough not to need an audit at present.
**Alternatives rejected:** An audited statement.
**Source:** kDrive plenary minutes of 2026-12-21. Backfilled 2026-12-23.

## D-20261221-03: Approach Infomaniak about a partnership
**Date:** 2026-12-21
**Decided by:** Board, plenary (raised by Daria Höhener)
**Decision:** Friedemann Bürgel and Josh Tan talk to Infomaniak; Oleg Lavrovsky drafts the email. The pitch is integration and distribution, for example Infomaniak as a provider in a product bundle, or the co-op joining its reseller programme.
**Reasoning:** The co-op spends more on Infomaniak every month. The idea of an Infomaniak sponsorship had been on the list since 2026-08-28.
**Dissent:** Some at the plenary doubted Infomaniak would want to partner, since it runs its own AI assistant (Euria) and may see the co-op as a competitor.
**Alternatives rejected:** Daria Höhener approaching Infomaniak alone.
**Source:** kDrive minutes of 2026-08-28, 2026-10-26 and 2026-12-21. Backfilled 2026-12-23.

## D-20261221-04: The SNAD paper can be shared publicly
**Date:** 2026-12-21
**Decided by:** Board, plenary (asked by Cornelia Wolfenstädter of the SNAD leads)
**Decision:** The co-op may communicate the SNAD interim report and pre-print widely. In future the research leads give a clear go as soon as a result may be communicated.
**Reasoning:** Without an explicit go, news of the paper had been "dripping" out slowly.
**Source:** kDrive plenary minutes of 2026-12-21. Backfilled 2026-12-23.

## D-20261221-05: A small group drafts the business model by the end of January
**Date:** 2026-12-21
**Decided by:** Board, plenary (proposal from the business model group)
**Decision:** Josh Tan, Daria Höhener and Cornelia Wolfenstädter write the business model in a shared document, one after another, and present it by the end of January 2027 for everyone's feedback. They publish minutes of each working session.
**Reasoning:** A small group reaches a "90% version" faster than the full board.
**Alternatives rejected:** Drafting in the full plenary. An earlier business model summary was put to the board on 2026-10-05, to be adopted as the shared view for the first phase if no one added input; the minutes do not record whether it was.
**Source:** kDrive minutes of 2026-10-05 and plenary pre-read of 2026-12-21. Backfilled 2026-12-23.
Bears on Q-20261207-01, which stays open.

## D-20261223-03: The kDrive move was decided on 28 August
**Date:** 2026-12-23
**Decided by:** Correction from the kDrive minutes
**Decision:** The decision to keep working files at Infomaniak was taken at the first board meeting after founding, 2026-08-28, and carried out by 2026-09-10. Recorded reason: "we don't want to compete with inference providers, we want to complement them."
**Source:** kDrive minutes of 2026-08-28.
**Revises:** D-20260910-01

## D-20261223-04: The plan repository reads the team's kDrive
**Date:** 2026-12-23
**Decided by:** Josh Tan
**Decision:** The board's minutes and working documents on kDrive are a source for this repository, read through an Infomaniak API token tied to Josh Tan's co-op account. Nothing is written back to kDrive. Personal data from kDrive (applications, ID scans, member lists) is not copied here.
**Reasoning:** The board keeps its minutes on kDrive (D-20260910-01), and the Slack record alone missed decisions taken in meetings.
**Alternatives rejected:** Slack only, or downloading files by hand.
**Source:** This session.

## D-20261223-05: The CRM moves to kDrive; the movement gets an organization-level sheet
**Date:** 2026-12-23
**Decided by:** Josh Tan
**Decision:** The co-op's CRM lives on the team's kDrive at `Common documents/Public AI CH/Administration/CRM`, readable by everyone with access to the team folder. It holds the README, instructions, the contacts workbook, and the Slack and minutes digests. The team's existing contact sheets (members and prospects, PR contacts, ZHAW interviews, HR trackers) stay as their owners keep them and are linked from the CRM, not merged or changed. The Google Drive copy of 23 December is superseded. The wider Public AI movement, which can read the shared Google Drive folder, is to get a separate sheet of organization-level relationships with no personal notes.
**Reasoning:** The board keeps its minutes and working files on kDrive (D-20260910-01), and agents can now reach it (D-20261223-04). The shared Google Drive folder is open to all Public AI core contributors, so private notes do not belong there. The data matters more than the structure, which will change as the co-op does.
**Alternatives rejected:** Keeping the CRM in Google Drive. Merging the team's existing sheets into one CRM workbook, which would disrupt the people who keep them.
**Source:** This session.
**Answers:** Q-20261223-01
**Revises:** D-20261223-01

## D-20261223-06: Keep a Google Drive replica of the CRM for the wider movement
**Date:** 2026-12-23
**Decided by:** Josh Tan
**Decision:** The Google Drive copy of the CRM stays, as a maintained replica of the kDrive copy, in the `CRM` folder of the "Public AI Switzerland" Google Drive folder. kDrive remains the primary copy; new records go there first and are copied to the replica in the same session. Josh Tan decides who the replica is shared with.
**Reasoning:** Public AI wants more sharing and cross-access of CRMs across its chapters and projects, as part of movement-wide technology. Public AI Switzerland working in kDrive does not rule out a replica elsewhere.
**Alternatives rejected:** Retiring the Google Drive copy (D-20261223-05 as first written); a separate, thinner sheet of organization-level relationships only.
**Source:** This session.
**Revises:** D-20261223-05
