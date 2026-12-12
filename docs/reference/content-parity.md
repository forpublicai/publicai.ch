# Checking content against the reference

Run `yarn check:reference` when reviewing the import from
`reference/Public AI Switzerland V2.html`. The check reads the export's bundled
HTML and compressed data assets without executing their JavaScript. It compares
the source articles and copy with the repository's MDX files and homepage text.

The source audit maps original reference IDs to the dated files in `content/news/`.

The current export contains four distinct news articles: Zurich Hackathon,
Businessclass Ost, the cooperative's founding, and its voice in the national AI
dialogue. The final article uses the filename `2026-08-25-unsere-stimme-im-ki-dialog.mdx`
because `ki-dialog` already names the dialogue landing page. Full articles open
on this site; outbound source links appear within the article. Where the export
provides German copy without a translation, the same source copy is retained.

The audit also checks main page copy in five languages, homepage copy, the
founding-team names, statutes, legal clauses, and News menu labels. Punctuation
and Markdown formatting do not cause differences. The agreed email/address,
FAQ, Joshua removal, and unfinished form flows are explicit exceptions.

The English flyer is embedded as an image; no English PDF is available. Five older news files absent from this export
remain as drafts for editorial review. The current published feed follows the
export's four articles.

This command is a separate maintenance check. It does not change the MDX
discovery, compilation, routing, or normal publishing workflow. After an
approved reference update or the launch of a deferred feature, update the audit
and the notes in the root `AI_NOTES.md` to reflect the new source and exceptions.

Release 1.0 also defers the fund page and author UI, removes premature share
purchase copy and the three-keyword tagline, and shortens the cooperative FAQ.
All four published news articles have DE/EN/FR/IT/RM sections. Businessclass
EN/FR/IT/RM and Hackathon FR/IT/RM were translated from the German source after
the reference export; their wording therefore differs from its German fallbacks.
The audit retains exact source checks where the export supplies translations.
The English flyer image replaces the absent-PDF placeholder.
Root AI_NOTES.md describes how to restore each deferred feature.
