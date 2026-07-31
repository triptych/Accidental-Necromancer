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

Chapters 1–12 are complete. Oda's Choir membership is now known to Juni and Rube (though not the Choir's exact plans for Juni, or that they've been tracking her since infancy — that's Ch. 16-17 material). The next loop run will produce Chapter 13 (The Bay Wreck — entering the most dangerous stretch yet: dense restless plus first appearance of human raiders; Juni Commands a group at once for the first time, at real cost).

Reminder: Oda has agreed to "no more secrets" but still hasn't told them everything the Choir knows/wants — keep that tension alive under the surface through Ch. 13+.

Note: `writing_style.md` now has a "Metaphor & Word Count Discipline" section — vary sensory/descriptive language between chapters (don't reuse the same signature phrase for a sensation twice) and treat 2,800–3,200 words as a floor, checking word count before finishing.
