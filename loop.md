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

Chapters 1–13 are complete. Juni has now Commanded multiple restless at once under real combat pressure for the first time, at real physical cost, and San Francisco is visible across the water. The next loop run will produce Chapter 14 (Sable — mid-chaos, Juni instinctively Binds a restless into a semi-aware thrall instead of just commanding it; the group must decide whether to destroy it or let it travel with them).

Reminder: Oda has agreed to "no more secrets" but still hasn't told them everything the Choir knows/wants — keep that tension alive under the surface. Ch. 14 is a major magic-system escalation (Bind ability, first appearance of Sable) — reread magic_system.md and characters.md's Sable entry before writing.

Note: `writing_style.md` now has a "Metaphor & Word Count Discipline" section — vary sensory/descriptive language between chapters (don't reuse the same signature phrase for a sensation twice) and treat 2,800–3,200 words as a floor, checking word count before finishing.
