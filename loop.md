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

Chapters 1–20 are complete. Juni now has a concrete destination: Marguerite left a message "for her own blood" at the bridge's south tower, the "last evacuation point." The group is committed to reaching it within a day. The next loop run will produce Chapter 21 (Cornered — the Choir catches up; Warden Castille makes his real offer/threat plain; Sable's role in the confrontation).

Reminder: this is where Castille's patience finally runs out per plot_outline.md — the group should be intercepted before or as they reach the south tower, not after. Sable has had two unexplained reactions now (Ch. 19 alley, Ch. 20 Presidio grounds) suggesting her buried past is stirring near this specific area of the city — consider whether this becomes relevant during the Ch. 21 confrontation (e.g., a protective escalation, or a memory surfacing under stress).

Note: `writing_style.md` now has a "Metaphor & Word Count Discipline" section — vary sensory/descriptive language between chapters (don't reuse the same signature phrase for a sensation twice) and treat 2,800–3,200 words as a floor, checking word count before finishing.
