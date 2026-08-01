# Loop Instructions — Ash and Marrow

This project uses the `create-novel` skill to write one chapter at a time.

To write the next chapter, invoke the `create-novel` skill (or say "write the next chapter"). It will:

1. Read all background docs in this folder: `background.md`, `characters.md`, `worldbuilding.md`, `magic_system.md`, `plot_outline.md`, `writing_style.md`.
2. Find the first unchecked chapter in `chapter_checklist.md`.
3. Read the most recently completed chapter file (if any) for continuity.
4. Write the new chapter as `chapter_NN.md` (two-digit, zero-padded), meeting the word count and beats specified.
5. Check off the chapter in `chapter_checklist.md` and append a summary to `chapter_summaries.md`.
6. Queue the next loop via `/newtask` with: "Read loop.md and follow the instructions to write the next chapter."

## Project Facts (quick reference)
- **Working title:** Ash and Marrow
- **Protagonist:** Juniper "Juni" Ash, 16
- **POV/Tense:** First person, past tense
- **Length:** ~25 chapters, ~2,800–3,200 words each (~70–80k words total)
- **Genre/Tone:** YA post-apocalyptic adventure, hopeful undercurrent, real stakes

Chapters 1–18 are complete. Act Two is done. Juni knows her mother's name (Marguerite), the real reason she fled (fear of reckless late-stage program proposals, while pregnant), and that her fate afterward is genuinely unknown (two competing unverified rumors: died near the coast, or stayed hidden in San Francisco itself). Oda has fully confessed her own history on the Choir's northern watch, including nearly finding Juni eleven years ago. The group is now moving fast and directly toward San Francisco. The next loop run will produce Chapter 19 (The Fog City — arrival in ruined San Francisco, eerily intact compared to everywhere else, fog-choked, unnervingly quiet; opens Act Three).

Reminder: this begins Act Three — reread plot_outline.md's Act Three section (Ch. 19-25) before writing. San Francisco should read as different in kind from every ruin so far: better-preserved, stranger, quieter, per worldbuilding.md's note that the peninsula held out roughly eight extra months after the mainland collapse.

Note: `writing_style.md` now has a "Metaphor & Word Count Discipline" section — vary sensory/descriptive language between chapters (don't reuse the same signature phrase for a sensation twice) and treat 2,800–3,200 words as a floor, checking word count before finishing.
