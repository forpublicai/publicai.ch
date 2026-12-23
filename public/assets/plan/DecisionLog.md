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
