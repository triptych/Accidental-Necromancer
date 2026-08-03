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

THE BOOK IS COMPLETE. All 25 chapters of "Ash and Marrow" are written, saved, and checked off in chapter_checklist.md, with full summaries in chapter_summaries.md.

Final state: Juniper "Juni" Ash has survived her mother's fate, learned Marguerite's full story, permanently gained Sable and Oda as chosen family alongside Rube, and left San Francisco with the Choir unsettled but not defeated and the Rot un-cured — an open, hopeful, sequel-friendly ending rather than a "war-won" one.

If the user wants to continue this story, options include: a sequel arc (visiting new settlements, further Choir developments, deeper exploration of "making it safe" per Marguerite's notes), a prequel (Marguerite's own story), or spin-off material (e.g., a novel-website or novel-publish pass using the existing anthropic-skills). No further loop chapters are scheduled — do not invoke create-novel again unless the user adds new chapters to chapter_checklist.md first.

Note: `writing_style.md` now has a "Metaphor & Word Count Discipline" section — vary sensory/descriptive language between chapters (don't reuse the same signature phrase for a sensation twice) and treat 2,800–3,200 words as a floor, checking word count before finishing.
